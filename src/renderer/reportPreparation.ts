import { existsSync, lstatSync, readFileSync, realpathSync } from 'node:fs';
import { resolve } from 'node:path';
import sharp from 'sharp';
import type { OpenAmxDocument } from '../ast/types';
import { AmxError } from '../diagnostics/errors';
import { formatAmx } from '../formatter/formatAmx';
import { parseAmxExpression } from '../parser/langiumAdapter';
import { evaluateExpression } from '../runtime/evaluateExpression';
import type { DiagramEmission, Environment, ViewEmission } from '../runtime/environment';
import { formatAmxValue } from '../runtime/valueSerialization';
import { parseNarrativeImageWidth, prepareNarratives, type NarrativeBlock, type NarrativeDiagnostic, type NarrativeImageWidth } from './narrativeModel';
import { canonicalDirectory, hasSymlink, isContained } from './reportPaths';
import type { DiagramSceneModel } from '../runtime/diagramModel';

const REPORT_FIELDS = new Set(['organization', 'logo', 'logoAlt', 'stylesheet', 'accent', 'author', 'status', 'classification', 'footer', 'sourceVisible', 'imageWidth']);
const TEXT_LIMITS: Record<string, number> = { organization: 120, logoAlt: 120, stylesheet: 240, author: 120, status: 80, classification: 80, footer: 300, imageWidth: 16 };
const STYLESHEET_BYTE_LIMIT = 256 * 1024;

export interface PreparedLogo {
  readonly bytes: Uint8Array;
  readonly alt: string;
  readonly dataUri: string;
}

export interface ResolvedReportIdentity {
  readonly organization?: string;
  readonly logo?: PreparedLogo;
  readonly stylesheetCss?: string;
  readonly accent: string;
  readonly author?: string;
  readonly status?: string;
  readonly classification?: string;
  readonly footer?: string;
  readonly imageWidth?: NarrativeImageWidth;
  readonly sourceVisible: boolean;
}

export type PreparedReportItem =
  | { readonly type: 'narrative'; readonly text: string; readonly markdown: readonly NarrativeBlock[]; readonly diagnostics: readonly NarrativeDiagnostic[] }
  | { readonly type: 'source'; readonly text: string }
  | { readonly type: 'view'; readonly emission: ViewEmission };

export interface PreparedDiagramEmission {
  readonly model: DiagramSceneModel;
  readonly beforeItemIndex: number;
  readonly order: number;
}

export interface PreparedReport {
  readonly title: string;
  readonly identity: ResolvedReportIdentity;
  readonly items: readonly PreparedReportItem[];
  readonly diagrams?: readonly PreparedDiagramEmission[];
}

export interface ReportPreparationOptions {
  readonly file?: string;
  readonly projectRoot?: string;
  readonly includeStylesheet?: boolean;
  readonly stylesheetOverlay?: ReadonlyMap<string, string>;
}

export async function prepareReport(doc: OpenAmxDocument, env: Environment, options: ReportPreparationOptions = {}): Promise<PreparedReport> {
  const projectReport = readProjectReport(options.projectRoot);
  const frontMatter = asRecord((doc.metadata ?? {}).report, 'Invalid report frontmatter', options.file);
  validateReport(projectReport, '.openamx/project.json', options.projectRoot);
  validateReport(frontMatter, 'frontmatter', options.file);
  const identity = await resolveIdentity(projectReport, frontMatter, options);
  const narrativeSources = doc.nodes.flatMap(node => node.type === 'narrative'
    ? [{ content: node.content, line: node.source?.line }]
    : []);
  const narratives = await prepareNarratives(narrativeSources, {
    file: options.file,
    projectRoot: options.projectRoot,
    interpolate: (expression, line) => {
      const value = evaluateExpression(parseAmxExpression(expression, line === undefined ? undefined : { line, column: 1 }), env, options.file);
      return formatAmxValue(value);
    }
  });
  const emissionsByNode = new Map<number, ViewEmission[]>();
  for (const emission of env.viewEmissions) {
    const emissions = emissionsByNode.get(emission.documentNodeIndex) ?? [];
    emissions.push(emission);
    emissionsByNode.set(emission.documentNodeIndex, emissions);
  }
  const diagramsByNode = new Map<number, DiagramSceneModel[]>();
  const importedDiagrams: DiagramSceneModel[] = [];
  const entryPath = options.file ? canonicalFilePath(options.file) : undefined;
  for (const emission of env.diagramEmissions as readonly DiagramEmission[]) {
    const model = emission.model;
    if (entryPath && model.file && canonicalFilePath(model.file) !== entryPath) {
      importedDiagrams.push(model);
      continue;
    }
    const diagrams = diagramsByNode.get(model.documentNodeIndex) ?? [];
    diagrams.push(model);
    diagramsByNode.set(model.documentNodeIndex, diagrams);
  }
  const firstExecutableNode = doc.nodes.findIndex(node => node.type === 'executableCodeBlock');

  const items: PreparedReportItem[] = [];
  const diagrams: PreparedDiagramEmission[] = [];
  let diagramOrder = 0;
  let narrativeIndex = 0;
  for (const [index, node] of doc.nodes.entries()) {
    if (node.type === 'narrative') {
      const narrative = narratives[narrativeIndex++];
      if (!narrative) throw new Error('Prepared narrative order does not match the source document');
      items.push(Object.freeze({
        type: 'narrative',
        text: narrative.text,
        markdown: narrative.blocks,
        diagnostics: narrative.diagnostics
      }));
      continue;
    }
    if (node.type !== 'executableCodeBlock') continue;
    if (identity.sourceVisible) items.push(Object.freeze({ type: 'source', text: formatAmx(node.content) }));
    if (index === firstExecutableNode) {
      for (const model of importedDiagrams) {
        diagrams.push(Object.freeze({ model, beforeItemIndex: items.length, order: diagramOrder++ }));
      }
    }
    const blockEmissions = [
      ...(emissionsByNode.get(index) ?? []).map(emission => ({ type: 'view' as const, emission, statementIndex: emission.statementIndex })),
      ...(diagramsByNode.get(index) ?? []).map(model => ({ type: 'diagram' as const, model, statementIndex: model.statementIndex }))
    ].sort((left, right) => left.statementIndex - right.statementIndex);
    for (const emission of blockEmissions) {
      if (emission.type === 'view') items.push(Object.freeze({ type: 'view', emission: emission.emission }));
      else diagrams.push(Object.freeze({ model: emission.model, beforeItemIndex: items.length, order: diagramOrder++ }));
    }
  }
  const metadata = doc.metadata ?? {};
  const title = typeof metadata.title === 'string' && metadata.title.trim() ? metadata.title.trim() : 'OpenAMX Document';
  return Object.freeze({
    title,
    identity,
    items: Object.freeze(items),
    ...(diagrams.length ? { diagrams: Object.freeze(diagrams) } : {})
  });
}

function canonicalFilePath(file: string): string {
  const path = existsSync(file) ? realpathSync(file) : resolve(file);
  return process.platform === 'win32' ? path.toLocaleLowerCase('en-US') : path;
}

function readProjectReport(projectRoot?: string): Record<string, unknown> {
  if (!projectRoot) return {};
  const root = canonicalDirectory(projectRoot);
  const configPath = resolve(root, '.openamx', 'project.json');
  if (!existsSync(configPath)) return {};
  let config: Record<string, unknown>;
  try {
    config = asRecord(JSON.parse(readFileSync(configPath, 'utf8')), 'Invalid project configuration', configPath);
  } catch (error) {
    if (error instanceof AmxError) throw error;
    fail('AMX6001', 'Invalid project configuration', configPath);
  }
  for (const key of Object.keys(config)) {
    if (!['version', 'inputs', 'report', 'graph'].includes(key)) fail('AMX6001', `Unknown project configuration key '${key}'`, configPath);
  }
  if (config.version !== 1 || !asPlainRecord(config.inputs)) fail('AMX6001', 'Project configuration requires version 1 and an inputs mapping', configPath);
  return config.report === undefined ? {} : asRecord(config.report, 'Project report must be an object', configPath);
}

export function validateReportSettings(report: Record<string, unknown>, projectRoot?: string, file?: string): Promise<void> {
  validateReport(report, file ?? '.openamx/project.json', file);
  const validations: Promise<unknown>[] = [];
  if (typeof report.logo === 'string') validations.push(prepareLogo(report.logo, String(report.logoAlt ?? ''), projectRoot, file));
  if (typeof report.stylesheet === 'string') validations.push(Promise.resolve(readReportStylesheet(report.stylesheet, projectRoot, file)));
  return Promise.all(validations).then(() => undefined);
}

function validateReport(report: Record<string, unknown>, location: string, file?: string): void {
  for (const [key, value] of Object.entries(report)) {
    if (!REPORT_FIELDS.has(key)) fail('AMX6001', `Unknown report field '${key}'`, file ?? location);
    if (key === 'sourceVisible') {
      if (typeof value !== 'boolean') fail('AMX6001', 'Report sourceVisible must be a Boolean', file ?? location);
      continue;
    }
    if (typeof value !== 'string') fail('AMX6001', `Report ${key} must be a string`, file ?? location);
    const text = value.trim();
    if (!text || /[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/u.test(text)) fail('AMX6001', `Report ${key} contains invalid text`, file ?? location);
    if (TEXT_LIMITS[key] !== undefined && [...text].length > TEXT_LIMITS[key]) fail('AMX6001', `Report ${key} exceeds its length limit`, file ?? location);
    if (key === 'imageWidth' && !parseNarrativeImageWidth(text)) {
      fail('AMX6001', 'Report imageWidth must be a positive pixel width up to 4096px or a percentage from 1% to 100%', file ?? location);
    }
    if (key === 'stylesheet' && !isValidStylesheetPath(text)) {
      fail('AMX6001', 'Report stylesheet must be a project-relative .css path', file ?? location);
    }
  }
  if (report.logoAlt !== undefined && report.logo === undefined) fail('AMX6001', 'Report logoAlt requires a logo', file ?? location);
  if (report.accent !== undefined && (typeof report.accent !== 'string' || !/^#[0-9A-Fa-f]{6}$/.test(report.accent))) fail('AMX6001', 'Report accent must use #RRGGBB', file ?? location);
}

async function resolveIdentity(projectReport: Record<string, unknown>, frontMatter: Record<string, unknown>, options: ReportPreparationOptions): Promise<ResolvedReportIdentity> {
  if (frontMatter.logo !== undefined && frontMatter.logoAlt === undefined) fail('AMX6001', 'A frontmatter logo override requires logoAlt', options.file);
  const merged = { ...projectReport, ...frontMatter };
  const logoPath = typeof merged.logo === 'string' ? merged.logo.trim() : undefined;
  const logo = logoPath ? await prepareLogo(logoPath, String(merged.logoAlt ?? ''), options.projectRoot, options.file) : undefined;
  const stylesheetPath = typeof merged.stylesheet === 'string' ? merged.stylesheet.trim() : undefined;
  const stylesheetCss = stylesheetPath && options.includeStylesheet !== false
    ? readReportStylesheet(stylesheetPath, options.projectRoot, options.file, options.stylesheetOverlay)
    : undefined;
  return Object.freeze({
    organization: text(merged.organization),
    logo,
    stylesheetCss,
    accent: effectiveReportAccent(text(merged.accent) ?? '#146C94'),
    author: text(merged.author),
    status: text(merged.status),
    classification: text(merged.classification),
    footer: text(merged.footer),
    imageWidth: typeof merged.imageWidth === 'string' ? parseNarrativeImageWidth(merged.imageWidth) : undefined,
    sourceVisible: merged.sourceVisible === undefined ? true : merged.sourceVisible as boolean
  });
}

export function readReportStylesheet(path: string, projectRoot?: string, file?: string, overlay?: ReadonlyMap<string, string>): string {
  if (!projectRoot) fail('AMX6001', 'A report stylesheet requires an explicit project root', file);
  if (!isValidStylesheetPath(path)) fail('AMX6001', 'Report stylesheet must be a project-relative .css path', file);
  const root = canonicalDirectory(projectRoot);
  const candidate = resolve(root, path);
  if (!isContained(root, candidate) || hasSymlink(root, candidate) || !existsSync(candidate) || !lstatSync(candidate).isFile()) {
    fail('AMX6001', 'Report stylesheet must be a contained regular file', file);
  }
  const overlayText = overlay?.get(candidate);
  const bytes = overlayText === undefined ? readFileSync(candidate) : Buffer.from(overlayText, 'utf8');
  if (bytes.byteLength > STYLESHEET_BYTE_LIMIT) fail('AMX6001', 'Report stylesheet exceeds 256 KiB', file);
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  } catch {
    fail('AMX6001', 'Report stylesheet must be valid UTF-8', file);
  }
}

function isValidStylesheetPath(path: string): boolean {
  return path.length > 0
    && path.length <= 240
    && path.endsWith('.css')
    && !path.startsWith('/')
    && !path.includes('\\')
    && !path.includes(':')
    && !/[\u0000-\u001f\u007f]/u.test(path)
    && path.split('/').every(segment => segment !== '' && segment !== '.' && segment !== '..' && !segment.startsWith('.'));
}

async function prepareLogo(path: string, alt: string, projectRoot: string | undefined, file?: string): Promise<PreparedLogo> {
  if (!projectRoot) fail('AMX6001', 'A report logo requires an explicit project root', file);
  if (!alt.trim()) fail('AMX6001', 'A report logo requires descriptive logoAlt', file);
  if (!/^[A-Za-z0-9._/-]+\.(png|jpg)$/.test(path) || path.includes('..') || path.includes('//') || path.startsWith('/') || path.includes('\\')) fail('AMX6001', 'Report logo must be a contained .png or .jpg path', file);
  const root = canonicalDirectory(projectRoot);
  const candidate = resolve(root, path);
  if (!isContained(root, candidate) || hasSymlink(root, candidate) || !existsSync(candidate) || !lstatSync(candidate).isFile()) fail('AMX6001', 'Report logo must be a contained regular file', file);
  const bytes = readFileSync(candidate);
  if (bytes.byteLength > 256 * 1024) fail('AMX6001', 'Report logo exceeds 256 KiB', file);
  try {
    const image = sharp(bytes, { animated: false, limitInputPixels: 1_048_576 });
    const metadata = await image.metadata();
    const expectedFormat = path.endsWith('.jpg') ? 'jpeg' : 'png';
    if (metadata.format !== expectedFormat) fail('AMX6001', 'Report logo file extension does not match its image format', file);
    if (!metadata.width || !metadata.height || metadata.width > 1024 || metadata.height > 1024 || metadata.width * metadata.height > 1_048_576 || (metadata.pages ?? 1) > 1) fail('AMX6001', 'Report logo dimensions are invalid', file);
    const sanitized = await image.rotate().png().toBuffer();
    if (sanitized.byteLength > 1024 * 1024) fail('AMX6002', 'Sanitized report logo exceeds 1 MiB', file);
    return Object.freeze({ bytes: Uint8Array.from(sanitized), alt: alt.trim(), dataUri: `data:image/png;base64,${sanitized.toString('base64')}` });
  } catch (error) {
    if (error instanceof AmxError) throw error;
    fail('AMX6001', 'Report logo is not a supported image', file);
  }
}

function asRecord(value: unknown, message: string, file?: string): Record<string, unknown> {
  if (value === undefined) return {};
  if (!asPlainRecord(value)) fail('AMX6001', message, file);
  return value;
}

function asPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function text(value: unknown): string | undefined {
  return typeof value === 'string' ? value.trim() || undefined : undefined;
}

export function effectiveReportAccent(accent: string): string {
  const channels = [accent.slice(1, 3), accent.slice(3, 5), accent.slice(5, 7)].map(value => Number.parseInt(value, 16) / 255);
  const luminance = channels.map(value => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4)
    .reduce((total, value, index) => total + value * [0.2126, 0.7152, 0.0722][index], 0);
  return (1.05 / (luminance + 0.05)) >= 4.5 ? accent : '#146C94';
}

function fail(code: 'AMX6001' | 'AMX6002', message: string, file?: string): never {
  throw new AmxError({ code, message, file });
}