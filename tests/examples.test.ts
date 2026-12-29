import { describe, expect, it } from "bun:test";
import { cp, mkdir, mkdtemp, rm, writeFile } from "fs/promises";
import { tmpdir } from "os";
import * as path from "path";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";
import JSZip from "jszip";
import sharp from "sharp";
import { parseDocument, parseDocumentText } from "../src/parser/parseDocument";
import { evaluateDocument, evaluateDocumentEnvironment } from "../src/runtime/evaluateDocument";
import { isComplex } from "../src/runtime/complex";
import { isMeasurement } from "../src/runtime/measurement";
import { evaluateDiagramFrame } from "../src/runtime/diagramModel";
import { loadEntryModule } from "../src/runtime/moduleLoader";
import { analyzeEditorModules } from "../src/editor/moduleAnalysis";
import { renderHtml } from "../src/renderer/renderHtml";
import { preparePdfReport, serializePdfReport } from "../src/renderer/reportPdf";
import { prepareDocxReport, serializeDocxReport } from "../src/renderer/reportDocx";
import { prepareReport } from "../src/renderer/reportPreparation";
import { formatAmxDocument } from "../src/formatter/formatAmx";
import { checkDocument } from "../src/typechecker/checkDocument";
import { transpileDocument } from "../src/transpiler";
import * as ts from "typescript";

async function runCli(...arguments_: string[]) {
  const command = Bun.spawnSync([process.execPath, "run", "src/cli.ts", ...arguments_]);
  return {
    exitCode: command.exitCode,
    stdout: new TextDecoder().decode(command.stdout),
    stderr: new TextDecoder().decode(command.stderr)
  };
}

function expectMarkdownLinkTarget(markdown: string, target: string): void {
  expect(markdown).toContain(`](${target})`);
}

async function renderToTemporaryHtml(inputPath: string, ...arguments_: string[]): Promise<string> {
  const directory = await mkdtemp(path.join(tmpdir(), "openamx-example-render-"));
  try {
    const outputPath = path.join(directory, "rendered.html");
    const result = await runCli("render", inputPath, "--out", outputPath, ...arguments_);
    if (result.exitCode !== 0) {
      throw new Error(`Render failed (${result.exitCode}):\n${result.stderr}\n${result.stdout}`);
    }
    return await Bun.file(outputPath).text();
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
}

describe("V0.9 user documentation", () => {
  it("links the README and specification and keeps migration/help contracts searchable", async () => {
    const readme = await Bun.file("README.md").text();
    const specification = await Bun.file("docs/language-spec-v0.9.md").text();
    const migration = await Bun.file("docs/migrating-to-v0.9.md").text();
    const help = JSON.parse(await Bun.file("desktop-app/src/mainview/components/help-content.json").text()) as {
      topics: Array<{ id: string; terms: string; steps: string[] }>;
    };
    const v09Topic = help.topics.find(topic => topic.id === "language-v0.9");

    expect(specification).toContain("[project README](../README.md)");
    expect(specification).toContain("[V0.9 migration guide](migrating-to-v0.9.md)");
    expect([...migration.matchAll(/^## /gm)]).toHaveLength(3);
    expect(migration).toContain("Record constructors use `=`");
    expect(migration).toContain("String escapes are decoded");
    expect(migration).toContain("Invalid programs are checked");
    expect(migration).toContain("Colons remain required");
    expect(migration).toContain("does not automatically migrate projects");
    expect(new Set(help.topics.map(topic => topic.id)).size).toBe(help.topics.length);
    expect(v09Topic?.terms).toContain("measurement conversion");
    expect(v09Topic?.steps.join(" ")).toContain("List indexes are 1-based");
  });
});

describe("V0.12 language documentation and examples", () => {
  it("links the additive specification and runs both feature examples", async () => {
    const readme = await Bun.file("README.md").text();
    const specification = await Bun.file("docs/language-spec-v0.12.md").text();
    expect(specification).toContain("AMX3011");
    expect(specification).toContain("AMX3021");

    const recordsPath = "tests/fixtures/examples/v0.12-records-and-enums.amx";
    const records = evaluateDocument(await parseDocument(recordsPath), recordsPath);
    expect(records.currentStatus).toBe(2);
    expect(records.asset).toMatchObject({ id: "A-1", name: "Pump", status: 2 });

    const ifPath = "tests/fixtures/examples/v0.12-braced-if.amx";
    const conditional = evaluateDocument(await parseDocument(ifPath), ifPath);
    expect(conditional.description).toBe("high");
    expect(conditional.adjustedPriority).toBe(8);
    expectMarkdownLinkTarget(readme, "examples/04_Typed_Records_Enums_and_Modules.amx");
    expectMarkdownLinkTarget(readme, "examples/02_Expressions_and_Decisions.amx");
  });
});

describe("V0.13 diagram documentation and examples", () => {
  it("links the approved specification and indexes the desktop and VS Code help", async () => {
    const readme = await Bun.file("README.md").text();
    const extensionHelp = await Bun.file("vscode-extension/README.md").text();
    const specification = await Bun.file("docs/language-spec-v0.13.md").text();
    const normalizedSpecification = specification.replace(/\s+/g, " ");
    const help = JSON.parse(await Bun.file("desktop-app/src/mainview/components/help-content.json").text()) as {
      topics: Array<{ id: string; terms: string; steps: string[] }>;
    };
    const topic = help.topics.find(item => item.id === "language-v0.13");

    expectMarkdownLinkTarget(readme, "examples/08_Formula_Driven_Diagrams.amx");
    expectMarkdownLinkTarget(readme, "examples/14_Battery_Resistor_Circuit.amx");
    expect(extensionHelp).toContain("../docs/language-spec-v0.13.md");
    expect(extensionHelp).toContain("../examples/08_Formula_Driven_Diagrams.amx");
    expect(extensionHelp).toContain("../examples/14_Battery_Resistor_Circuit.amx");
    expect(specification).toContain("AMXD015");
    expect(specification).toContain("16.7 ms p95 frame-work limit");
    expect(normalizedSpecification).toContain("no tagged structure tree or `/Alt`");
    expect(normalizedSpecification).toContain("do **not** establish tagged PDF, PDF/UA, or");
    expect(topic?.terms).toContain("battery resistor");
    expect(topic?.steps.join(" ")).toContain("screen-reader support are not established");
    expect(new Set(help.topics.map(item => item.id)).size).toBe(help.topics.length);
  });

  it("analyzes and renders both runnable examples with their approved meanings", async () => {
    const examples = [
      { path: "tests/fixtures/examples/v0.13-crank-slider.amx", title: "Crank-slider mechanism" },
      { path: "tests/fixtures/examples/v0.13-battery-resistor.amx", title: "Battery-resistor DC circuit" }
    ];
    for (const example of examples) {
      const source = await Bun.file(example.path).text();
      const analysis = analyzeEditorModules(source, example.path);
      const values = evaluateDocument(analysis.document, example.path);
      const html = renderHtml(analysis.document, example.path);
      const cliRun = await runCli("run", example.path);

      expect(cliRun.exitCode).toBe(0);
      expect(cliRun.stderr).toBe("");
      expect(html).toContain(`id="openamx-diagram-0-title">${example.title}`);
      expect(html).toContain('data-openamx-diagram="openamx-diagram-0"');
      expect(html).toContain('type="range" data-diagram-scrubber');
      expect(html).toContain("data-diagram-model data-encoding=\"gzip-base64\"");
      expect(Buffer.byteLength(html, "utf8")).toBeLessThan(1024 * 1024);
      if (example.path.endsWith("crank-slider.amx")) {
        expect(values.crankRadius).toBe(34);
        expect(values.rodLength).toBe(105);
        expect(source).not.toMatch(/\b(?:sin|cos)\s*\(/);
      } else {
        expect(values.current).toBe(0.6);
        expect(source).toContain("arrow: \"end\"");
        expect(source).toContain("x1: indicatorX(t)");
      }
    }
  });
});

describe("V0.18 generated diagram example", () => {
  it("runs Example 08 with three stable, animated generated trace points", async () => {
    const examplePath = "examples/08_Formula_Driven_Diagrams.amx";
    const source = await Bun.file(examplePath).text();
    const document = parseDocumentText(source);
    const environment = evaluateDocumentEnvironment(document, examplePath);
    const values = evaluateDocument(document, examplePath);
    const model = environment.diagramEmissions[0]?.model;
    if (!model) throw new Error("Expected Example 08 to emit its crank-slider diagram.");
    const lower = evaluateDiagramFrame(model, model.timeline.from).elements
      .filter(element => element.primitive === "circle" && element.name === "tracePoint");
    const middle = evaluateDiagramFrame(model, 0.5).elements
      .filter(element => element.primitive === "circle" && element.name === "tracePoint");
    const upper = evaluateDiagramFrame(model, model.timeline.to).elements
      .filter(element => element.primitive === "circle" && element.name === "tracePoint");
    const controlLines = source.split(/\r?\n/).filter(line => /^\s*(?:for|if)\b/.test(line));
    const html = renderHtml(document, examplePath);
    const cliRun = await runCli("run", examplePath);
    const readme = await Bun.file("README.md").text();
    const specification = await Bun.file("docs/language-spec-v0.18.md").text();

    expect(cliRun.exitCode).toBe(0);
    expect(cliRun.stderr).toBe("");
    expect(values).toMatchObject({ crankRadius: 34, rodLength: 105, pivotX: 70 });
    expect(lower).toHaveLength(3);
    expect(middle).toHaveLength(3);
    expect(upper).toHaveLength(3);
    expect(lower.map(element => element.name)).toEqual(["tracePoint", "tracePoint", "tracePoint"]);
    expect(middle.map(element => element.name)).toEqual(lower.map(element => element.name));
    expect(upper.map(element => element.name)).toEqual(lower.map(element => element.name));
    expect(middle.map(element => element.cy)).not.toEqual(lower.map(element => element.cy));
    expect(controlLines.every(line => !/\bt\b/.test(line))).toBe(true);
    expect(source).toContain("cx: pivotX + crankX(t, crankRadius) + sample * 4");
    expect(source).toContain("cy: 100 + crankY(t, crankRadius)");
    expect(formatAmxDocument(formatAmxDocument(source))).toBe(formatAmxDocument(source));
    expect(specification).toContain("D111-02");
    expect(html).toContain('data-openamx-diagram="openamx-diagram-0"');
    expect(html).toContain('data-diagram-model data-encoding="gzip-base64"');
  });

  it("exports the generated trace at the lower bound in PDF SVG and DOCX PNG", async () => {
    const examplePath = "examples/08_Formula_Driven_Diagrams.amx";
    const document = parseDocumentText(await Bun.file(examplePath).text());
    const environment = evaluateDocumentEnvironment(document, examplePath);
    const report = await prepareReport(document, environment, { file: examplePath, includeStylesheet: false });
    const pdfReport = preparePdfReport(report);
    const records: Record<string, unknown>[] = [];
    const visit = (value: unknown) => {
      if (Array.isArray(value)) value.forEach(visit);
      else if (value !== null && typeof value === "object") {
        const record = value as Record<string, unknown>;
        records.push(record);
        Object.values(record).forEach(visit);
      }
    };
    visit(pdfReport.definition.content);
    const diagramSvg = records.find(record => typeof record.svg === "string"
      && record.svg.includes('id="diagram-title"'))?.svg;
    if (typeof diagramSvg !== "string") throw new Error("Expected the PDF adapter to embed the diagram SVG.");

    const generatedCircles = [40, 44, 48].map(cx => {
      const circle = `<circle cx="${cx}"`;
      return diagramSvg.indexOf(circle);
    });
    expect(generatedCircles.every(position => position >= 0)).toBe(true);
    expect(generatedCircles[0]).toBeLessThan(generatedCircles[1]!);
    expect(generatedCircles[1]).toBeLessThan(generatedCircles[2]!);
    expect(diagramSvg).toContain('<title id="diagram-title">Crank-slider mechanism</title>');
    expect(diagramSvg).toContain('cx="40" cy="100" r="2"');
    expect(diagramSvg).toContain('cx="44" cy="100" r="2"');
    expect(diagramSvg).toContain('cx="48" cy="100" r="2"');

    const pdfBytes = await serializePdfReport(pdfReport);
    const pdf = await getDocument({ data: pdfBytes, useSystemFonts: true, disableFontFace: true }).promise;
    const pdfText = (await pdf.getPage(1)).getTextContent();
    const pdfTextValue = (await pdfText).items.map(item => "str" in item ? item.str : "").join(" ");
    expect(pdfTextValue).toContain("Crank-slider mechanism");

    const docxBytes = await serializeDocxReport(await prepareDocxReport(report));
    const archive = await JSZip.loadAsync(docxBytes);
    const imageName = Object.keys(archive.files).find(name => name.startsWith("word/media/") && name.endsWith(".png"));
    if (!imageName) throw new Error("Expected the DOCX adapter to embed its diagram PNG.");
    const documentXml = await archive.file("word/document.xml")?.async("string") ?? "";
    expect(documentXml).toContain("Crank-slider mechanism");
    const png = await archive.file(imageName)!.async("uint8array");
    const { data, info } = await sharp(Buffer.from(png)).raw().toBuffer({ resolveWithObject: true });
    const pixelAt = (x: number, y: number) => {
      const offset = (y * info.width + x) * info.channels;
      return [data[offset]!, data[offset + 1]!, data[offset + 2]!];
    };
    for (const x of [150, 165, 180]) {
      const [red, green, blue] = pixelAt(x, 375);
      expect(red).toBeGreaterThan(220);
      expect(green).toBeGreaterThan(150);
      expect(blue).toBeGreaterThan(50);
    }
  });
});

describe("V0.19 affine and chart output documentation", () => {
  it("links the additive specification and documents the exact migration boundary", async () => {
    const readme = await Bun.file("README.md").text();
    const specification = await Bun.file("docs/language-spec-v0.19.md").text();

    expectMarkdownLinkTarget(readme, "examples/05_Measurements_and_Units.amx");
    expectMarkdownLinkTarget(readme, "examples/07_Tables_Charts_and_Named_Outputs.amx");
    expect(specification).toContain("[V0.18 diagram specification](language-spec-v0.18.md)");
    expect(specification).toContain("[V0.16 function specification](language-spec-v0.16.md)");
    expect(specification).toContain("[V0.14 specification](language-spec-v0.14.md)");
    expect(specification).toContain("[V0.13 diagram specification](language-spec-v0.13.md)");
    expect(specification).toContain("Omitting `showTable` resolves to `false` in V0.19");
    expect(specification).toContain("{ \"value\": 20, \"unit\": \"celsius\" }");
    expect(specification).toContain("CSS-hidden, screen-reader-only, offscreen, or alternate chart tables");
    expect(specification).toContain("There is no automatic source migration");
  });

  it("runs Example 05 affine conversions and keeps rejected operations inert", async () => {
    const examplePath = "examples/05_Measurements_and_Units.amx";
    const source = await Bun.file(examplePath).text();
    const analysis = analyzeEditorModules(source, examplePath);
    const values = evaluateDocument(analysis.document, examplePath) as Record<string, any>;
    const executable = [...source.matchAll(/^```amx\r?\n([\s\S]*?)^```\s*$/gm)].map(match => match[1]).join("\n");

    expect(values.distance).toMatchObject({ value: 1250, unit: { text: "meter" } });
    expect(values.freezingFahrenheit.value).toBeCloseTo(32, 12);
    expect(values.freezingFahrenheit.unit.text).toBe("fahrenheit");
    expect(values.freezingKelvin).toMatchObject({ value: 273.15, unit: { text: "kelvin" } });
    expect(values.sameTemperature).toBe(true);
    expect(values.temperatureSpan).toMatchObject({ value: 10, unit: { text: "celsius" } });
    expect(values.temperatureTotal.value).toBeCloseTo(303.15, 10);
    expect(values.temperatureTotal.unit.text).toBe("celsius");
    expect(values.temperatureMean).toMatchObject({ value: 15, unit: { text: "celsius" } });
    expect(values.minimumTemperature.value).toBeCloseTo(32, 12);
    expect(values.minimumTemperature.unit.text).toBe("fahrenheit");
    expect(values.maximumTemperature).toMatchObject({ value: 10, unit: { text: "celsius" } });
    expect(values.absoluteTemperature).toMatchObject({ value: 5, unit: { text: "celsius" } });
    expect(values.roundedTemperature).toMatchObject({ value: 12.35, unit: { text: "celsius" } });
    expect(values.piScaledTemperature.value).toBeCloseTo(Math.PI, 12);
    expect(values.piScaledTemperature.unit.text).toBe("kelvin");
    expect(values.eShiftedTemperature.value).toBeCloseTo(1 - Math.E, 12);
    expect(values.eShiftedTemperature.unit.text).toBe("kelvin");
    expect(formatAmxDocument(formatAmxDocument(source))).toBe(formatAmxDocument(source));
    expect(executable).not.toContain("10 celsius + 20 celsius");
    expect(executable).not.toContain("sqrt(10 celsius)");
    expect(source).toMatch(/```text\r?\nlet invalidAddition = 10 celsius \+ 20 celsius/);
  });

  it("renders Example 07's four chart states across HTML, PDF, and DOCX", async () => {
    const examplePath = "examples/07_Tables_Charts_and_Named_Outputs.amx";
    const loaded = await loadEntryModule(examplePath, {
      inputMappings: [
        "asset=examples/data/asset.json",
        "screenings=examples/data/screenings.csv",
        "reviewedAt=examples/data/reviewed-at.json"
      ]
    });
    const report = await prepareReport(loaded.doc, loaded.env, { file: examplePath, includeStylesheet: false });
    const html = renderHtml(loaded.doc, examplePath, loaded.env);
    const figures = [...html.matchAll(/<figure class="openamx-view openamx-chart"[\s\S]*?<\/figure>/g)].map(match => match[0]);
    const titledFigures = (title: string) => figures.find(figure => figure.includes(`<strong id="`)
      && figure.includes(`>${title}</strong>`));
    const expected = [
      ["Score by screening", false],
      ["Score by screening - false", false],
      ["Score by screening - true", true],
      ["Score by screening - expression", true]
    ] as const;

    expect(figures).toHaveLength(4);
    for (const [title, visible] of expected) {
      const figure = titledFigures(title);
      expect(figure).toBeDefined();
      expect(figure!.includes('class="openamx-chart-data"')).toBe(visible);
      const payload = JSON.parse(figure!.match(/data-chart-model>([\s\S]*?)<\/script>/)?.[1] ?? "null");
      expect(payload.showTable).toBe(visible);
      expect(payload.table !== undefined).toBe(visible);
      if (!visible) {
        expect(payload.accessibility.tableId).toBeUndefined();
        expect(payload.accessibility.summary).not.toContain("Complete chart data");
      }
    }

    const pdfPrepared = preparePdfReport(report);
    const pdfContent = pdfPrepared.definition.content as Array<Record<string, unknown>>;
    for (const [title, visible] of expected) {
      const index = pdfContent.findIndex(item => Array.isArray(item.stack)
        && (item.stack as Array<Record<string, unknown>>).some(child => child.text === title));
      expect(index).toBeGreaterThanOrEqual(0);
      expect(pdfContent[index + 1] !== undefined && isRecord(pdfContent[index + 1]!.table)).toBe(visible);
    }
    const pdf = await getDocument({
      data: await serializePdfReport(pdfPrepared), useSystemFonts: true, disableFontFace: true
    }).promise;
    const pdfPages: string[] = [];
    for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
      const page = await pdf.getPage(pageNumber);
      pdfPages.push((await page.getTextContent()).items.map(item => "str" in item ? item.str : "").join(" "));
    }
    const pdfText = pdfPages.join(" ");
    expect(pdfText).toContain("Score by screening - true");
    expect(pdfText).toContain("Score by screening - expression");
    expect(pdfText).not.toContain("Data for Score by screening - false");

    const archive = await JSZip.loadAsync(await serializeDocxReport(await prepareDocxReport(report)));
    const documentXml = await archive.file("word/document.xml")?.async("string") ?? "";
    expect(documentXml.match(/<w:tbl>/g)).toHaveLength(3);
    expect(documentXml).toContain("Data for Score by screening - true");
    expect(documentXml).toContain("Data for Score by screening - expression");
    expect(documentXml).not.toContain("Data for Score by screening - false");
    expect(documentXml).not.toContain("shown only in the complete table");
    expect(Object.keys(archive.files).filter(name => /^word\/charts\/chart\d+\.xml$/.test(name))).toHaveLength(4);
  }, 60000);
});

describe("V0.24 affine declaration documentation", () => {
  it("links the forward-formula contract and documents the required migration", async () => {
    const readme = await Bun.file("README.md").text();
    const specification = await Bun.file("docs/language-spec-v0.24.md").text();

    expect(specification).toContain("v_t = a v_r + b");
    expect(specification).toContain("Existing affine declarations written for the previous direction");
    expect(specification).toContain("unit fahrenheit = 32 + (9 / 5) * (kelvin - 273.15)");
  });
});

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

describe("V0.14 language documentation and examples", () => {
  it("links the additive specification and indexes searchable desktop Help", async () => {
    const readme = await Bun.file("README.md").text();
    const extensionHelp = await Bun.file("vscode-extension/README.md").text();
    const specification = await Bun.file("docs/language-spec-v0.14.md").text();
    const normalizedSpecification = specification.replace(/\s+/g, " ");
    const help = JSON.parse(await Bun.file("desktop-app/src/mainview/components/help-content.json").text()) as {
      topics: Array<{ id: string; terms: string; steps: string[] }>;
    };
    const topic = help.topics.find(item => item.id === "language-v0.14");

    expectMarkdownLinkTarget(readme, "examples/09_Runtime_Type_Checks.amx");
    expectMarkdownLinkTarget(readme, "examples/10_Mathematics_and_Measurement_Operations.amx");
    expectMarkdownLinkTarget(readme, "examples/11_Text_and_Numeric_Formatting.amx");
    expect(extensionHelp).toContain("../docs/language-spec-v0.14.md");
    expect(extensionHelp).toContain("../examples/09_Runtime_Type_Checks.amx");
    expect(extensionHelp).toContain("../examples/10_Mathematics_and_Measurement_Operations.amx");
    expect(extensionHelp).toContain("../examples/11_Text_and_Numeric_Formatting.amx");
    expect(normalizedSpecification).toContain("does not claim integrated milestone acceptance, release, publication, or platform certification");
    expect(normalizedSpecification).toContain("U+0009–U+000D, U+0020, U+0085, U+00A0, U+1680, U+2000–U+200A, U+2028–U+2029, U+202F, U+205F, and U+3000. U+FEFF and U+180E are excluded.");
    expect(specification).toContain('DecimalPart ::= "." "0"{1,6}');
    expect(specification).toContain("The only supported locales are");
    expect(specification).toContain("Decimal ties round half away from zero");
    expect(specification).toContain("negative zero formats as positive zero");
    expect(specification).toContain("appends one ASCII space");
    expect(specification).toContain("AMXSL004");
    expect(specification).toContain("AMXSL005");
    for (const functionName of [
      "sin", "cos", "tan", "asin", "acos", "atan", "sinh", "cosh", "tanh", "asinh", "acosh", "atanh", "ln", "log",
      "exp", "len", "trim", "left", "right", "format"
    ]) expect(specification).toContain(functionName);
    expect(specification).toContain("Unicode 15.1");
    expect(specification).toContain("U+202F narrow no-break space");
    expect(specification).toContain("AMXSL006");
    expect(topic?.terms).toContain("Unicode code points");
    expect(topic?.steps.join(" ")).toContain("A valid mismatch returns false");
    expect(topic?.steps.join(" ")).toContain("Integrated acceptance, release, and publication remain separate");
    expect(new Set(help.topics.map(item => item.id)).size).toBe(help.topics.length);
  });

  it("analyzes and executes the three standalone examples with stable results and idempotent formatting", async () => {
    const examples = [
      {
        path: "tests/fixtures/examples/v0.14-runtime-type-checks.amx",
        expected: {
          structuralMatch: true,
          primitiveMatch: true,
          primitiveMismatch: false,
          absentOptionalField: true,
          nullableNull: true,
          nonNullableNull: false,
          allNumbers: true,
          emptyMatchesOtherElementType: true,
          enumMember: true,
          sharedMemberMatchesBoth: true,
          lengthMatch: true,
          dimensionMismatch: false,
          dimensionlessMatch: true,
          numberIsNotMeasurement: false
        }
      },
      {
        path: "tests/fixtures/examples/v0.14-math-and-measurements.amx",
        expected: {
          sine: 1,
          cosine: 1,
          tangent: 0,
          arcSine: Math.PI / 2,
          arcCosine: 0,
          arcTangent: Math.PI / 4,
          naturalLog: 1,
          commonLog: 2,
          exponential: Math.E,
          dimensionlessSine: Math.sin(2),
          totalDistance: { value: 2, unit: { text: "meter" } },
          shortestDistance: { value: 1, unit: { text: "meter" } },
          absoluteDistance: { value: 2, unit: { text: "meter" } },
          roundedDistance: { value: 1.24, unit: { text: "meter" } },
          squareRootDistance: { value: 3, unit: { text: "meter" } },
          squaredDistance: { value: 4, unit: { text: "meter ^ 2" } }
        }
      },
      {
        path: "tests/fixtures/examples/v0.14-text-and-formatting.amx",
        expected: {
          codePointLength: 3,
          listLength: 3,
          combiningSequenceLength: 2,
          trimmed: "AMX",
          firstTwo: "A🙂",
          lastTwo: "🙂B",
          defaultLeft: "A",
          emptyRight: "",
          groupedUS: "1,234.50",
          groupedGerman: "1.234,50",
          groupedFrench: "1 234,50",
          percentage: "12.5%",
          currency: "-$1,234.50",
          displayedDistance: "1.25 meter",
          displayedCentimeters: "125.00 centimeter"
        }
      }
    ];

    for (const example of examples) {
      const source = await Bun.file(example.path).text();
      const analysis = analyzeEditorModules(source, example.path);
      const values = evaluateDocument(analysis.document, example.path);
      const cliRun = await runCli("run", example.path);
      const formatted = formatAmxDocument(source);

      expect(cliRun.exitCode).toBe(0);
      expect(cliRun.stderr).toBe("");
      expect(values).toMatchObject(example.expected);
      expect(JSON.parse(cliRun.stdout)).toMatchObject(example.expected);
      expect(formatAmxDocument(formatted)).toBe(formatted);
    }
  });

  it("keeps malformed formatter diagnostics at the accepted original source range", () => {
    const source = [
      "---",
      "fixture: FORMAT-MALFORMED-01",
      "---",
      "```amx",
      'let result = format(1, "0..00")',
      "```",
      ""
    ].join("\n");
    try {
      evaluateDocument(parseDocumentText(source), "tests/fixtures/examples/v0.14-format-diagnostic.amx");
      throw new Error("Expected an invalid numeric pattern diagnostic");
    } catch (error) {
      expect(error).toMatchObject({
        code: "AMXSL004",
        message: "Incorrect formatting pattern",
        line: 5,
        column: 24
      });
      const diagnostic = error as { line: number; column: number };
      expect(source.split("\n")[diagnostic.line - 1]?.slice(diagnostic.column - 1, diagnostic.column + 6)).toBe('"0..00"');
    }
  });
});

describe("V0.16 language documentation and examples", () => {
  it("links the additive specification and indexes searchable Help", async () => {
    const readme = await Bun.file("README.md").text();
    const extensionHelp = await Bun.file("vscode-extension/README.md").text();
    const specification = await Bun.file("docs/language-spec-v0.16.md").text();
    const help = JSON.parse(await Bun.file("desktop-app/src/mainview/components/help-content.json").text()) as {
      topics: Array<{ id: string; terms: string; steps: string[] }>;
    };
    const topic = help.topics.find(item => item.id === "language-v0.16");

    expectMarkdownLinkTarget(readme, "examples/15_Function_Bodies.amx");
    expect(extensionHelp).toContain("../docs/language-spec-v0.16.md");
    expect(extensionHelp).toContain("../examples/15_Function_Bodies.amx");
    expect(specification).toContain("FunctionBody        ::= \"{\" { FunctionStatement } \"}\"");
    expect(specification).toContain("Every reachable path must return a compatible value");
    expect(specification).toContain("Nested arrays are copied at every depth");
    expect(specification).toContain("AMXF4001: Missing return value from function");
    expect(specification).toContain("AMXF4002: Function finished without returning a valid expression");
    expect(topic?.terms).toContain("AMXF4001");
    expect(topic?.steps.join(" ")).toContain("docs/language-spec-v0.16.md");
    expect(topic?.steps.join(" ")).toContain("examples/15_Function_Bodies.amx");
    expect(new Set(help.topics.map(item => item.id)).size).toBe(help.topics.length);
  });

  it("runs the standalone reference and preserves expression-body results", async () => {
    const referencePath = "examples/15_Function_Bodies.amx";
    const source = await Bun.file(referencePath).text();
    const analysis = analyzeEditorModules(source, referencePath);
    const expected = {
      expressionResult: 12,
      statementResult: 14,
      highResult: "high",
      positiveResult: "positive",
      otherResult: "other",
      scopedResult: 5,
      emptyFallback: 0,
      firstValue: 7,
      originalValue: 4,
      localValue: 5,
      restoredParameter: 2,
      returnedList: [6, 9],
      nestedInput: [[1], [2]],
      nestedResult: [[1, 9], [2, 9]],
      repeatedInput: [3],
      repeatedResult: [3]
    };
    const values = evaluateDocument(analysis.document, referencePath);
    const cliRun = await runCli("run", referencePath);
    const lesson03 = await runCli("run", "examples/03_Collections_and_Functions.amx");

    expect(values).toEqual(expected);
    expect(cliRun.exitCode).toBe(0);
    expect(cliRun.stderr).toBe("");
    expect(JSON.parse(cliRun.stdout)).toEqual(expected);
    expect(lesson03.exitCode).toBe(0);
    expect(JSON.parse(lesson03.stdout)).toMatchObject({
      levels: [1, 2, 3],
      doubledReadings: [4, 8, 12],
      loopTotal: 12,
      tripledTotal: 36,
      decision: "Target reached"
    });
    expect(formatAmxDocument(formatAmxDocument(source))).toBe(formatAmxDocument(source));
  });

  it("keeps the missing-return fixture negative and anchors AMXF4001 at its closing brace", async () => {
    const fixturePath = "examples/fixtures/invalid/missing-function-return.amx";
    const source = await Bun.file(fixturePath).text();
    let diagnostic: unknown;
    try {
      checkDocument(parseDocumentText(source), fixturePath);
    } catch (error) {
      diagnostic = error;
    }

    expect(diagnostic).toMatchObject({
      code: "AMXF4001",
      message: "Missing return value from function",
      file: fixturePath,
      line: 11,
      column: 1
    });
    expect(source.split(/\r?\n/)[10]).toBe("}");
  });
});

describe("V0.20 TypeScript transpilation example", () => {
  it("links the additive spec and transpiles the standalone multi-module example", async () => {
    const readme = await Bun.file("README.md").text();
    const specification = await Bun.file("docs/language-spec-v0.20.md").text();
    const examplePath = "examples/16_TypeScript_Transpilation.amx";
    const source = await Bun.file(examplePath).text();
    const assetPath = path.resolve("examples/data/asset.json");
    const loaded = await loadEntryModule(examplePath, { inputMappings: [`asset=${assetPath}`] });
    const directory = await mkdtemp(path.join(tmpdir(), "openamx-v020-example-"));
    try {
      const output = path.join(directory, "generated");
      const transpiled = await runCli("transpile", examplePath, "--out-dir", output);

      expect(specification).toContain("openamx/transpiler-runtime");
      expect(specification).toContain("crash-atomic");
      expect(source).toContain("{{ asset.name }}");
      expect(formatAmxDocument(formatAmxDocument(source))).toBe(formatAmxDocument(source));
      expect(loaded.env.get("assetName")).toBe("North Pump 01");
      expect(loaded.viewEmissions.map(view => view.kind)).toEqual(["table", "chart"]);
      expect(loaded.diagramEmissions.map(emission => emission.model.name)).toEqual(["assetLabel"]);
      expect(transpiled.exitCode).toBe(0);
      expect(transpiled.stderr).toBe("");
      expect(await Bun.file(path.join(output, "16_TypeScript_Transpilation.ts")).exists()).toBe(true);
      expect(await Bun.file(path.join(output, "libraries", "asset-management.ts")).exists()).toBe(true);
      expect(await Bun.file(path.join(output, "16_TypeScript_Transpilation.ts")).text()).toContain("./libraries/asset-management.ts");
      expectMarkdownLinkTarget(readme, "examples/16_TypeScript_Transpilation.amx");
    } finally {
      await rm(directory, { recursive: true, force: true });
    }
  });
});

describe("V0.27 numerical computing example", () => {
  it("evaluates and strict-compiles the same native API example", async () => {
    const examplePath = "examples/18_Numerical_Computing_with_Native_API.amx";
    const sourceText = await Bun.file(examplePath).text();
    const readme = await Bun.file("README.md").text();
    const desktopReadme = await Bun.file("desktop-app/README.md").text();
    const extensionReadme = await Bun.file("vscode-extension/README.md").text();
    const specification = await Bun.file("docs/language-spec-v0.27.md").text();
    const tableOfContents = await Bun.file("examples/00_Table_of_Contents.amx").text();
    const help = JSON.parse(await Bun.file("desktop-app/src/mainview/components/help-content.json").text()) as {
      topics: Array<{ id: string; terms: string; steps: string[] }>;
    };
    const helpTopic = help.topics.find(topic => topic.id === "language-v0.27");

    expectMarkdownLinkTarget(readme, "examples/18_Numerical_Computing_with_Native_API.amx");
    expectMarkdownLinkTarget(readme, "docs/language-spec-v0.27.md");
    expect(desktopReadme).toContain("../examples/18_Numerical_Computing_with_Native_API.amx");
    expect(desktopReadme).toContain("../docs/language-spec-v0.27.md");
    expect(extensionReadme).toContain("../examples/18_Numerical_Computing_with_Native_API.amx");
    expect(extensionReadme).toContain("../docs/language-spec-v0.27.md");
    expectMarkdownLinkTarget(tableOfContents, "./18_Numerical_Computing_with_Native_API.amx");
    expect(specification).toContain("an.allclose");
    expect(specification).toContain("current runtime fails");
    expect(specification).toContain("an.fft.fftshift");
    expect(specification).not.toMatch(/\b(?:NativeResult|NativeGenerator|NativeUnknown|NativeObject)\b/);
    expect(helpTopic?.terms).toContain("seeded");
    expect(helpTopic?.steps.join(" ")).toContain("separate runtime correction");

    const outputPath = "generated/18_Numerical_Computing_with_Native_API.ts";
    const document = await parseDocument(examplePath);
    const interpreter = evaluateDocumentEnvironment(document, outputPath);
    const repeatInterpreter = evaluateDocumentEnvironment(document, outputPath);
    const loaded = await loadEntryModule(examplePath);

    expect(interpreter.get("shiftedMatrix")).toEqual([[11, 22], [13, 24]]);
    expect(loaded.env.get("shiftedMatrix")).toEqual([[11, 22], [13, 24]]);
    expect(interpreter.get("doubledFirstRowTotal")).toBe(66);
    expect(loaded.env.get("doubledFirstRowTotal")).toBe(66);
    expect(interpreter.get("slicedValues")).toEqual([10, 20, 30, 40]);
    const meanDistance = interpreter.get("meanDistance");
    expect(isMeasurement(meanDistance)).toBe(true);
    if (!isMeasurement(meanDistance)) throw new Error("Expected the example aggregate to remain a Measurement");
    expect(meanDistance.value).toBe(1000);
    expect(meanDistance.unit.text).toBe("meter");
    expect(interpreter.get("seededSamples")).toEqual(repeatInterpreter.get("seededSamples"));
    const spectrum = interpreter.get("spectrum");
    expect(Array.isArray(spectrum)).toBe(true);
    if (!Array.isArray(spectrum)) throw new Error("Expected the FFT result to be a list");
    expect(spectrum.every(isComplex)).toBe(true);
    expect(interpreter.viewEmissions.map(view => view.kind)).toEqual(["table", "chart"]);

    const result = transpileDocument({
      entryModuleId: "numerical",
      modules: [{
        moduleId: "numerical",
        sourcePath: examplePath,
        outputPath,
        sourceText,
        resolvedImports: []
      }]
    });
    expect(result).toMatchObject({ ok: true });
    if (!result.ok) return;
    const generatedModule = result.modules[0]!;
    expect(generatedModule.code).not.toContain("numpy-ts");
    expect(generatedModule.code).not.toMatch(/\b(?:NativeResult|NativeGenerator|NativeUnknown|NativeObject)\b/);

    const artifactRoot = path.join(process.cwd(), "node_modules", ".cache", "openamx-v27-example-tests");
    await mkdir(artifactRoot, { recursive: true });
    const fixtureDirectory = await mkdtemp(path.join(artifactRoot, "numerical-parity-"));
    const generatedPath = path.join(fixtureDirectory, outputPath);
    await mkdir(path.dirname(generatedPath), { recursive: true });
    const runtimeSpecifier = path.relative(
      path.dirname(generatedPath),
      path.join(process.cwd(), "src", "transpilerRuntime.ts")
    ).split(path.sep).join("/");
    await Bun.write(generatedPath, generatedModule.code.replace(
      "'openamx/transpiler-runtime'",
      `'${runtimeSpecifier}'`
    ));

    const compilerDiagnostics = ts.getPreEmitDiagnostics(ts.createProgram([generatedPath], {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.ESNext,
      moduleResolution: ts.ModuleResolutionKind.Bundler,
      strict: true,
      skipLibCheck: true,
      noEmit: true,
      allowImportingTsExtensions: true,
      types: []
    }));
    await Bun.write(path.join(fixtureDirectory, "strict-compile.log"), compilerDiagnostics.length
      ? ts.formatDiagnosticsWithColorAndContext(compilerDiagnostics, {
        getCanonicalFileName: file => file,
        getCurrentDirectory: () => process.cwd(),
        getNewLine: () => "\n"
      })
      : "PASS\n");
    expect(compilerDiagnostics.map(diagnostic => diagnostic.code)).toEqual([]);

    const projectSpecifier = path.relative(fixtureDirectory, process.cwd()).split(path.sep).join("/");
    const runner = path.join(fixtureDirectory, "example-parity.ts");
    await Bun.write(runner, [
      "import { deepStrictEqual } from 'node:assert/strict';",
      `import { evaluateDocumentEnvironment } from '${projectSpecifier}/src/runtime/evaluateDocument.ts';`,
      `import { parseDocumentText } from '${projectSpecifier}/src/parser/parseDocument.ts';`,
      `import { amxNativeCall } from '${projectSpecifier}/src/transpilerRuntime.ts';`,
      `import { isComplex } from '${projectSpecifier}/src/runtime/complex.ts';`,
      `import { run } from './${outputPath}';`,
      `const sourceText = ${JSON.stringify(sourceText)};`,
      `const interpreter = evaluateDocumentEnvironment(parseDocumentText(sourceText), ${JSON.stringify(outputPath)});`,
      "const firstRun = run({});",
      "const secondRun = run({});",
      'const names = ["shiftedMatrix", "doubledFirstRowTotal", "meanDistance", "seededSamples"];',
      "deepStrictEqual(firstRun.exports, Object.fromEntries(names.map(name => [name, interpreter.get(name)])));",
      "deepStrictEqual(secondRun.exports, firstRun.exports);",
      "const table = firstRun.views.find(view => view.kind === 'table') as { readonly rows: readonly (readonly unknown[])[] } | undefined;",
      "const chart = firstRun.views.find(view => view.kind === 'chart') as { readonly data: readonly unknown[]; readonly showTable: boolean } | undefined;",
      'if (!table || !chart || !chart.showTable) throw new Error("Expected the generated table and chart views");',
      'deepStrictEqual(table.rows, [["First row", 33], ["Second row", 37]]);',
      "deepStrictEqual(chart.data, interpreter.viewEmissions[1]?.data);",
      'const sliced = amxNativeCall("an.ndarray.slice", [[10, 20, 30, 40]], { file: "example.amx", line: 1, column: 1, argumentContexts: [{ file: "example.amx", line: 1, column: 1 }], argumentShapes: [undefined], pathContext: { file: "example.amx", line: 1, column: 1 }, unitDescriptors: [] }, {});',
      'deepStrictEqual(sliced, interpreter.get("slicedValues"));',
      'const directSpectrum = amxNativeCall("an.fft.fft", [[1, 0, 0, 0]], { file: "example.amx", line: 1, column: 1, argumentContexts: [{ file: "example.amx", line: 1, column: 1 }], argumentShapes: [undefined], pathContext: { file: "example.amx", line: 1, column: 1 }, unitDescriptors: [] }, {});',
      'deepStrictEqual(directSpectrum, interpreter.get("spectrum"));',
      'if (!Array.isArray(directSpectrum) || !directSpectrum.every(isComplex)) throw new Error("Complex FFT result lost its runtime type");',
      'console.log(JSON.stringify({ exports: firstRun.exports, views: firstRun.views }));',
      ""
    ].join("\n"));
    const execution = Bun.spawnSync([process.execPath, runner], {
      cwd: fixtureDirectory,
      stdout: "pipe",
      stderr: "pipe"
    });
    const stdout = Buffer.from(execution.stdout).toString("utf8");
    await Bun.write(path.join(fixtureDirectory, "parity.stdout.log"), stdout);
    await Bun.write(path.join(fixtureDirectory, "parity.stderr.log"), Buffer.from(execution.stderr).toString("utf8"));
    await Bun.write(path.join(fixtureDirectory, "parity.exit-code.txt"), `${execution.exitCode}\n`);
    expect(execution.exitCode).toBe(0);
    expect(stdout).toContain('"doubledFirstRowTotal":66');
  }, 15_000);
});

describe("V0.2 canonical examples", () => {
  it("renders the basic example without executing its ordinary fence", async () => {
    const path = "tests/fixtures/examples/hello-world.amx";
    const document = await parseDocument(path);
    expect(evaluateDocument(document, path)).toEqual({
      assetName: "Transformer TX-001",
      riskScore: 15
    });
    const html = await renderToTemporaryHtml(path);
    expect(html).toContain("<title>Hello OpenAMX</title>");
    expect(html).toContain("The calculated risk score is 15.");
    expect(html).toContain('class="language-amx"');
    expect(html).toContain("let ignored = 999");
  });

  it("evaluates transformer failure modes and renders the final adjusted score", async () => {
    const path = "tests/fixtures/examples/transformer-strategy.amx";
    const document = await parseDocument(path);
    expect(evaluateDocument(document, path)).toEqual({
      assetName: "TX-001 <north>",
      severity: [8, 6, 9],
      occurrence: 3,
      modeScores: [24, 18, 27],
      totalScore: 60,
      action: "Inspect cooling system",
      remainingScore: 60
    });
    const html = await renderToTemporaryHtml(path);
    expect(html).toContain("<title>Power Transformer Failure Mode Analysis</title>");
    expect(html).toContain('<h2 id="screening-result">Screening result</h2>');
    expect(html).toContain("<li><p>Cooling: severity 8</p></li>");
    expect(html).toContain("TX-001 &lt;north&gt;");
    expect(html).toContain("the mode scores are 24, 18, 27 and the adjusted<br>aggregate is 60");
    expect(html).toContain("The remaining score is 60");
    expect(html).toContain('class="language-amx"');
    expect(html).toContain("let assetName = &quot;TX-001 &lt;north&gt;&quot;");
    expect(html).toContain("  case 69 =&gt; ");
    expect(html).not.toContain('<north>');
  });

  it("evaluates fleet risk and leaves ordinary code and bare declarations inert", async () => {
    const path = "tests/fixtures/examples/asset-fleet-risk-analysis.amx";
    const document = await parseDocument(path);
    expect(evaluateDocument(document, path)).toEqual({
      fleetName: "North & South fleet",
      exposures: [1, 2, 3],
      riskPoints: [5, 10, 15],
      fleetScore: 35,
      decision: "Schedule review"
    });
    const html = await renderToTemporaryHtml(path);
    expect(html).toContain("<title>Asset Fleet Risk Analysis</title>");
    expect(html).toContain('<h2 id="portfolio-decision">Portfolio decision</h2>');
    expect(html).toContain("<strong>Schedule review</strong>");
    expect(html).toContain("The final fleet score is 35 across 1, 2, 3 exposure levels.");
    expect(html).toContain("<pre><code class=\"language-amx\">fleetScore += 5");
    expect(html).toContain("  default =&gt; ");
    expect(html).toContain("let ignored = 1000");
    expect(html).toContain("let narrativeOnly = 999");
    expect(html).not.toContain("1000 exposure levels");
  });

  it("accepts the typed asset analysis through production CLI paths", async () => {
    const directory = await mkdtemp(path.join(tmpdir(), "openamx-sprint019-example-"));
    try {
      const assetPath = path.join(directory, "asset.json");
      const screeningsPath = path.join(directory, "screenings.csv");
      const reviewedAtPath = path.join(directory, "reviewed-at.json");
      await Bun.write(assetPath, await Bun.file("tests/fixtures/examples/data/asset.json").text());
      await Bun.write(screeningsPath, await Bun.file("tests/fixtures/examples/data/screenings.csv").text());
      await Bun.write(reviewedAtPath, await Bun.file("tests/fixtures/examples/data/reviewed-at.json").text());

      const summaryPath = path.join(directory, "summary.json");
      const rowsPath = path.join(directory, "rows.csv");
      const run = await runCli(
        "run", "tests/fixtures/examples/typed-asset-analysis.amx",
        "--input", `asset=${assetPath}`,
        "--input", `screenings=${screeningsPath}`,
        "--input", `reviewedAt=${reviewedAtPath}`,
        "--output", `summary=${summaryPath}`,
        "--output", `resultRows=${rowsPath}`
      );
      expect(run.exitCode).toBe(0);
      expect(JSON.parse(run.stdout)).toMatchObject({
        asset: { name: "North Pump 01", failureModes: [{ id: "FM-001" }, { id: "FM-002" }] },
        scores: [16, 18, 4],
        totalScore: 38,
        summary: { assetName: "North Pump 01", reviewedAt: "2026-09-29T12:00:00Z", totalScore: 38 }
      });
      expect(await Bun.file(summaryPath).text()).toBe([
        "{",
        "  \"assetName\": \"North Pump 01\",",
        "  \"reviewedAt\": \"2026-09-29T12:00:00Z\",",
        "  \"totalScore\": 38",
        "}",
        ""
      ].join("\n"));
      expect(await Bun.file(rowsPath).text()).toBe([
        "assetId,score,note",
        "A-001,16,Bearing inspection",
        "A-001,18,Seal inspection",
        "A-001,4,",
        ""
      ].join("\n"));

      const htmlPath = path.join(directory, "typed.html");
      const render = await runCli(
        "render", "tests/fixtures/examples/typed-asset-analysis.amx", "--out", htmlPath,
        "--input", `asset=${assetPath}`,
        "--input", `screenings=${screeningsPath}`,
        "--input", `reviewedAt=${reviewedAtPath}`
      );
      expect(render.exitCode).toBe(0);
      const html = await Bun.file(htmlPath).text();
      expect(html).toContain('<h1 id="typed-asset-screening-analysis">Typed Asset Screening Analysis</h1>');
      expect(html).toContain("Asset <strong>North Pump 01</strong>");
      expect(html).toContain("The illustrative screening total is 38.");
      expect(html).toContain("&quot;./libraries/asset-management.amx&quot;");

      const invalidCsv = "tests/fixtures/examples/fixtures/invalid/screenings.csv";
      const aggregatePath = path.join(directory, "aggregate.json");
      const aggregate = await runCli(
        "run", "tests/fixtures/examples/typed-asset-analysis.amx",
        "--input", `asset=${assetPath}`,
        "--input", `screenings=${invalidCsv}`,
        "--input", `reviewedAt=${reviewedAtPath}`,
        "--validation", "aggregate",
        "--output", `summary=${aggregatePath}`
      );
      expect(aggregate.exitCode).not.toBe(0);
      expect(aggregate.stderr).toContain("AMX4003");
      expect(aggregate.stderr.indexOf("record[1].severity")).toBeLessThan(aggregate.stderr.indexOf("record[2].occurrence"));
      expect(aggregate.stderr).toContain("Expected: Number");
      expect(await Bun.file(aggregatePath).exists()).toBe(false);

      const failFastPath = path.join(directory, "fail-fast.json");
      const failFast = await runCli(
        "run", "tests/fixtures/examples/typed-asset-analysis.amx",
        "--input", `asset=${assetPath}`,
        "--input", `screenings=${invalidCsv}`,
        "--input", `reviewedAt=${reviewedAtPath}`,
        "--validation", "fail-fast",
        "--output", `summary=${failFastPath}`
      );
      expect(failFast.exitCode).not.toBe(0);
      expect(failFast.stderr.match(/AMX4003/g)).toHaveLength(1);
      expect(failFast.stderr).toContain("record[1].severity");
      expect(failFast.stderr).not.toContain("record[2].occurrence");
      expect(await Bun.file(failFastPath).exists()).toBe(false);

      const invalidJsonPath = path.join(directory, "invalid-json-output.json");
      const invalidJson = await runCli(
        "run", "tests/fixtures/examples/typed-asset-analysis.amx",
        "--input", `asset=tests/fixtures/examples/fixtures/invalid/asset.json`,
        "--input", `screenings=${screeningsPath}`,
        "--input", `reviewedAt=${reviewedAtPath}`,
        "--output", `summary=${invalidJsonPath}`
      );
      expect(invalidJson.exitCode).not.toBe(0);
      expect(invalidJson.stderr).toContain("AMX4003");
      expect(invalidJson.stderr).toContain("/id");
      expect(await Bun.file(invalidJsonPath).exists()).toBe(false);
    } finally {
      await rm(directory, { recursive: true, force: true });
    }
  }, 15_000);
});

describe("Kitchen-sink example", () => {
  it("runs without inputs and renders its syntax, snapshots, and every chart shape", async () => {
    const directory = await mkdtemp(path.join(tmpdir(), "openamx-kitchen-sink-"));
    try {
      const summaryPath = path.join(directory, "summary.json");
      const samplesPath = path.join(directory, "samples.csv");
      const run = await runCli(
        "run", "tests/fixtures/examples/kitchen-sink.amx",
        "--output", `summary=${summaryPath}`,
        "--output", `samples=${samplesPath}`
      );
      expect(run.stderr).toBe("");
      expect(run.exitCode).toBe(0);
      const context = JSON.parse(run.stdout);
      expect(context).toMatchObject({
        longFenceValue: 4,
        rightAssociativePower: 512,
        unaryBeforePower: 4,
        mutableTotal: 7,
        loopTotal: 6,
        item: 99,
        doubled: [4, 8, 12],
        returnCount: 3,
        emptyLoop: [],
        stringMatch: 10,
        safeRecordId: "A-01",
        equalWireTime: true,
        differentWireTime: true,
        exportedScalar: 25,
        summary: { assetId: "A-01", decision: "Review", total: 930 },
        snapshotRows: [{ label: "Updated", score: 20 }]
      });
      expect(context.samples).toHaveLength(30);
      for (const name of ["narrativeOnly", "ordinaryFenceOnly", "wrongCaseFenceOnly", "extraInfoFenceOnly", "tildeFenceOnly", "nestedFenceOnly", "badNumber"]) {
        expect(context).not.toHaveProperty(name);
      }
      expect(JSON.parse(await Bun.file(summaryPath).text())).toEqual(context.summary);
      const csv = await Bun.file(samplesPath).text();
      expect(csv.split("\n")).toHaveLength(32);
      expect(csv).toContain("label,step,measuredAt,score,benchmark,available,note,groupName\n");
      expect(csv).toContain('Odd,1,2026-10-03T07:30:00Z,2,1.5,false,"",First half');
      expect(csv).toContain('Odd,5,2026-10-03T07:30:00Z,10,,false,"",First half');

      const htmlPath = path.join(directory, "kitchen-sink.html");
      const render = await runCli("render", "tests/fixtures/examples/kitchen-sink.amx", "--out", htmlPath);
      expect(render.stderr).toBe("");
      expect(render.exitCode).toBe(0);
      const html = await Bun.file(htmlPath).text();
      expect(html).toContain("<title>AMX Kitchen Sink</title>");
      expect(html).toContain("OpenAMX Examples");
      expect(html).toContain("&lt;script&gt;alert(1)&lt;/script&gt;");
      expect(html).not.toContain("<script>alert(1)</script>");
      expect(html).toMatch(/final state,\s*<strong>Updated<\/strong>/);
      for (const title of [
        "Thirty synthetic observations", "One view, two snapshots",
        "Record bar chart", "Record column chart", "Numeric x line chart",
        "DateTime x line chart", "Grouped scatter chart", "Ungrouped scatter chart",
        "Scalar bar with labels", "Scalar column with positional labels", "Scalar line with labels",
        "Empty table", "Empty chart", "No rows", "No data"
      ]) {
        expect(html).toContain(title);
      }
      expect(html).toContain("<td>Original</td>");
      expect(html).toContain("<td>Updated</td>");
      const docxPath = path.join(directory, "kitchen-sink.docx");
      const exported = await runCli("export", "docx", "tests/fixtures/examples/kitchen-sink.amx", "--out", docxPath);
      expect(exported.stderr).toBe("");
      expect(exported.exitCode).toBe(0);
      expect((await Bun.file(docxPath).bytes()).byteLength).toBeGreaterThan(1000);
    } finally {
      await rm(directory, { recursive: true, force: true });
    }
  });
});

describe("V0.9 measurement report example", () => {
  it("runs imported JSON measurements through exports and unit-aware HTML reports", async () => {
    const directory = await mkdtemp(path.join(tmpdir(), "openamx-v09-measurements-"));
    try {
      const jsonOutput = path.join(directory, "summaries.json");
      const run = await runCli(
        "run", "tests/fixtures/examples/v09-measurement-report.amx",
        "--input", "trips=tests/fixtures/examples/data/measurement-trips.json",
        "--output", `exportedSummaries=${jsonOutput}`
      );
      expect(run.exitCode).toBe(0);
      expect(run.stderr).toBe("");
      expect(JSON.parse(await Bun.file(jsonOutput).text())).toEqual([
        { route: "North loop", distance: { value: 1.5, unit: "kilometer" }, averageSpeed: { value: 3, unit: "kilometer_per_hour" } },
        { route: "South loop", distance: { value: 0.5, unit: "kilometer" }, averageSpeed: { value: 1.5, unit: "kilometer_per_hour" } }
      ]);

      const htmlPath = path.join(directory, "measurements.html");
      const render = await runCli(
        "render", "tests/fixtures/examples/v09-measurement-report.amx", "--out", htmlPath,
        "--input", "trips=tests/fixtures/examples/data/measurement-trips.json"
      );
      expect(render.exitCode).toBe(0);
      expect(render.stderr).toBe("");
      const html = await Bun.file(htmlPath).text();
      expect(html).toContain("First average speed: 3 kilometer_per_hour.");
      expect(html).toContain("<th scope=\"col\">Distance</th>");
      expect(html).toContain("<th scope=\"col\">Average speed</th>");
      expect(html).toContain("<td>1.5 kilometer</td><td>3 kilometer_per_hour</td>");
      expect(html).toContain("<td>0.5 kilometer</td><td>1.5 kilometer_per_hour</td>");
      expect(html).toContain("North loop");
      expect(html).toContain("South loop");
      expect(html).toContain("Distance by route");
    } finally {
      await rm(directory, { recursive: true, force: true });
    }
  });
});

describe("V0.5 branded example", () => {
  it("runs typed inputs, contained imports, views, and all report formats", async () => {
    const directory = await mkdtemp(path.join(tmpdir(), "openamx-v05-example-"));
    try {
      await mkdir(path.join(directory, ".openamx"), { recursive: true });
      await mkdir(path.join(directory, "libraries"));
      await mkdir(path.join(directory, "data"));
      await cp("tests/fixtures/examples/libraries/asset-management.amx", path.join(directory, "libraries", "asset-management.amx"));
      await cp("tests/fixtures/examples/libraries/screening.amx", path.join(directory, "libraries", "screening.amx"));
      await cp("tests/fixtures/examples/data/asset.json", path.join(directory, "data", "asset.json"));
      await cp("tests/fixtures/examples/data/screenings.csv", path.join(directory, "data", "screenings.csv"));
      await Bun.write(path.join(directory, "v05-asset-screening.amx"), await Bun.file("tests/fixtures/examples/v05-asset-screening.amx").text());
      await writeFile(path.join(directory, ".openamx", "project.json"), await Bun.file("tests/fixtures/examples/v05-project.json").text());

      const entry = path.join(directory, "v05-asset-screening.amx");
      const asset = path.join(directory, "data", "asset.json");
      const screenings = path.join(directory, "data", "screenings.csv");
      const mappings = ["--input", `asset=${asset}`, "--input", `screenings=${screenings}`];
      const run = await runCli("run", entry, ...mappings);
      expect(run.exitCode).toBe(0);
      expect(run.stdout).toContain('"scores": [\n    16,\n    18,\n    4\n  ]');
      expect(run.stdout).toContain('"totalScore": 38');

      const htmlPath = path.join(directory, "screening.html");
      const render = await runCli("render", entry, "--out", htmlPath, "--project-root", directory, ...mappings);
      expect(render.exitCode).toBe(0);
      const html = await Bun.file(htmlPath).text();
      expect(html).toContain("OpenAMX Example");
      expect(html).toContain("Illustrative sample");
      expect(html).toContain("illustrative screening total of 38");
      expect(html).toContain("Screening register");
      expect(html).toContain("Score by screening");
      expect(html.indexOf("The values below preserve")).toBeLessThan(html.indexOf("Screening register"));
      expect(html.indexOf("Screening register")).toBeLessThan(html.indexOf("Score by screening"));

      for (const format of ["pdf", "docx"] as const) {
        const output = path.join(directory, `screening.${format}`);
        const exported = await runCli("export", format, entry, "--out", output, "--project-root", directory, ...mappings);
        expect(exported.exitCode).toBe(0);
        expect((await Bun.file(output).bytes()).byteLength).toBeGreaterThan(1000);
      }
    } finally {
      await rm(directory, { recursive: true, force: true });
    }
  });
});