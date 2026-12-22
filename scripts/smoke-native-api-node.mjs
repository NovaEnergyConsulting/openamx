import assert from 'node:assert/strict';
import { register } from 'node:module';

const loaderSource = [
  'export async function resolve(specifier, context, nextResolve) {',
  '  try { return await nextResolve(specifier, context); }',
  '  catch (error) {',
  '    if (error?.code !== "ERR_MODULE_NOT_FOUND" || !specifier.startsWith(".") || /\\.[^/]+$/.test(specifier)) throw error;',
  '    return nextResolve(specifier + ".js", context);',
  '  }',
  '}'
].join('\n');
register(`data:text/javascript,${encodeURIComponent(loaderSource)}`, import.meta.url);

const [{ evaluateDocument }, { isComplex }, { isMeasurement }, { parseDocumentText }] = await Promise.all([
  import('../dist/runtime/evaluateDocument.js'),
  import('../dist/runtime/complex.js'),
  import('../dist/runtime/measurement.js'),
  import('../dist/parser/parseDocument.js')
]);

const source = `\`\`\`amx
dimension Length
unit meter: Length
unit kilometer = 1000 * meter
let average = an.mean([1 kilometer, 2 kilometer])
let spectrum = an.fft.fft([1, 0])
let generator = an.random.default_rng(17)
let samples = an.random.random(generator, 4)
\`\`\`
`;
const document = parseDocumentText(source);
const result = evaluateDocument(document, 'native-api-node-smoke.amx');

assert.equal(isMeasurement(result.average), true);
assert.equal(result.average.value, 1.5);
assert.equal(result.average.unit.text, 'kilometer');
assert.equal(Array.isArray(result.spectrum), true);
assert.equal(result.spectrum.every(isComplex), true);
assert.equal(Array.isArray(result.samples), true);
assert.equal(result.samples.length, 4);
assert.equal(Object.hasOwn(result, 'generator'), false);

console.log('Native API Node smoke PASS: numeric, Measurement, Complex FFT, seeded Generator; handle excluded.');
