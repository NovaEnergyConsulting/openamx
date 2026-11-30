// ---
// title: TypeScript Blocks
// ---
import { amxAdd1Based as __amxAdd1Based, amxAttach as __amxAttach, amxBinary as __amxBinary, amxBuiltin as __amxBuiltin, amxChartView as __amxChartView, amxConvert as __amxConvert, amxCopyListArgument as __amxCopyListArgument, amxDiagramView as __amxDiagramView, amxFormatValue as __amxFormatValue, amxGet1Based as __amxGet1Based, amxIsType as __amxIsType, amxIterate as __amxIterate, amxPhysicalValue as __amxPhysicalValue, amxRange as __amxRange, amxRemove1Based as __amxRemove1Based, amxTableView as __amxTableView, amxUnary as __amxUnary, validateAMXValue as __amxValidateValue, AMXInputError as __AMXInputError, AMXRuntimeError as __AMXRuntimeError, type AMXBuiltinName as __AMXBuiltinName, type AMXDiagramPrimitiveElement as __AMXDiagramPrimitiveElement, type AMXInputDescriptor as __AMXInputDescriptor, type AMXMeasurement as __AMXMeasurement, type AMXMeasurementInput as __AMXMeasurementInput, type AMXRunResult as __AMXRunResult, type AMXRuntimeContext as __AMXRuntimeContext, type AMXShownView as __AMXShownView, type AMXUnitDescriptor as __AMXUnitDescriptor, type AMXValue as __AMXValue, type AMXViewData as __AMXViewData } from 'openamx/transpiler-runtime';
type __amx_31_37_5f_54_79_70_65_53_63_72_69_70_74_5f_42_6c_6f_63_6b_73_2e_74_73_tsReadonly<T> = T extends readonly (infer U)[] ? ReadonlyArray<__amx_31_37_5f_54_79_70_65_53_63_72_69_70_74_5f_42_6c_6f_63_6b_73_2e_74_73_tsReadonly<U>> : T extends object ? { readonly [K in keyof T]: __amx_31_37_5f_54_79_70_65_53_63_72_69_70_74_5f_42_6c_6f_63_6b_73_2e_74_73_tsReadonly<T[K]> } : T;
const __amxUnits: readonly __AMXUnitDescriptor[] = [];
const __amxRuntime: __AMXRuntimeContext = { file: "examples/17_TypeScript_Blocks.amx", unitDescriptors: __amxUnits };
function __amxDiagramNumber(value: number, context: __AMXRuntimeContext, code: string, message: string, source: Readonly<{ file?: string; line?: number; column?: number }>, positive = false): number { if (!Number.isFinite(value) || positive && value <= 0) throw new __AMXRuntimeError({ code, message, file: source.file ?? context.file, line: source.line ?? context.line, column: source.column ?? context.column }); return value; }
function __amxIsMeasurement(value: unknown): value is __AMXMeasurement { return typeof value === 'object' && value !== null && !Array.isArray(value) && '__amxMeasurement' in value && (value as { __amxMeasurement?: unknown }).__amxMeasurement === true; }
function __amxSnapshotViewValue(value: unknown): __AMXViewData { if (value === null || typeof value === 'string' || typeof value === 'boolean') return value; if (typeof value === 'number') return value; if (Array.isArray(value)) return value.map(__amxSnapshotViewValue); if (__amxIsMeasurement(value)) return String(value.value) + ' ' + value.unit.text; if (typeof value === 'object') { const copy: Record<string, __AMXViewData> = {}; for (const [field, item] of Object.entries(value)) copy[field] = __amxSnapshotViewValue(item); return copy; } return null; }
interface __AMXChartColumn { readonly role: 'series' | 'x' | 'y'; readonly field?: string; readonly label: string; readonly source?: Readonly<{ line?: number; column?: number }> }
function __amxSameMeasurementDimension(left: __AMXMeasurement, right: __AMXMeasurement): boolean { const a = Object.entries(left.unit.vector); return a.length === Object.keys(right.unit.vector).length && a.every(([identity, exponent]) => right.unit.vector[identity] === exponent); }
function __amxChartFailure(name: string, message: string, context: __AMXRuntimeContext, source?: __AMXChartColumn['source']): never { throw new __AMXRuntimeError({ code: 'AMX3007', message, file: context.file, line: source?.line ?? context.line, column: source?.column ?? context.column }); }
function __amxChartValue(value: unknown, target: __AMXMeasurement | undefined, name: string, column: __AMXChartColumn | undefined, context: __AMXRuntimeContext): __AMXViewData { if (value === null || value === undefined) return null; if (!target) return __amxSnapshotViewValue(value); if (!__amxIsMeasurement(value) || !__amxSameMeasurementDimension(value, target)) return __amxChartFailure(name, 'Chart ' + name + ' contains an incompatible measurement value', context, column?.source); const converted = (__amxPhysicalValue(value) - target.unit.offset) / target.unit.scale; if (!Number.isFinite(converted)) return __amxChartFailure(name, 'Chart ' + name + ' measurement cannot be normalized to its first display unit', context, column?.source); return converted; }
function __amxChartSnapshot(data: readonly unknown[], columns: readonly __AMXChartColumn[], name: string, scatter: boolean, context: __AMXRuntimeContext): { readonly data: readonly __AMXViewData[]; readonly headings: readonly string[]; readonly measurementDescriptors: readonly Readonly<{ role: 'series' | 'x' | 'y'; field?: string; label: string; unit: Readonly<{ text: string; scale: number; vector: Readonly<Record<string, number>>; factors: readonly Readonly<{ identity: string; name: string; exponent: number }>[] }> }>[] } { const chosen = columns.map(column => { const values = data.map(item => item !== null && typeof item === 'object' && !Array.isArray(item) && !__amxIsMeasurement(item) ? (item as Record<string, unknown>)[column.field ?? ''] : column.field === undefined ? item : undefined); const first = values.find(value => value !== null && value !== undefined); const target = __amxIsMeasurement(first) ? first : undefined; for (const value of values) { if (value === null || value === undefined) continue; if (target ? !__amxIsMeasurement(value) || !__amxSameMeasurementDimension(value, target) : __amxIsMeasurement(value)) __amxChartFailure(name, 'Chart ' + name + ' contains incompatible measurement dimensions', context, column.source); } return target; }); const headings = scatter ? (['x', 'y'] as const).map((axis, index) => chosen[index] ? axis + ' (' + chosen[index]!.unit.text + ')' : axis).concat('group') : ['label', ...columns.filter(column => column.role === 'series').map((column, index) => { const target = chosen[index]; return target ? column.label + ' (' + target.unit.text + ')' : column.label; })]; const measurementDescriptors = columns.flatMap((column, index) => { const target = chosen[index]; if (!target) return []; return [{ role: column.role, ...(column.field === undefined ? {} : { field: column.field }), label: column.label, unit: { text: target.unit.text, scale: target.unit.scale, vector: target.unit.vector, factors: target.unit.factors } }]; }); const normalized = data.map((item): __AMXViewData => { if (item !== null && typeof item === 'object' && !Array.isArray(item) && !__amxIsMeasurement(item)) { const values: Record<string, __AMXViewData> = {}; for (const [field, value] of Object.entries(item)) { const index = columns.findIndex(column => column.field === field); values[field] = index < 0 ? __amxSnapshotViewValue(value) : __amxChartValue(value, chosen[index], name, columns[index], context); } return values; } return __amxChartValue(item, chosen[0], name, columns[0], context); }); return { data: normalized, headings, measurementDescriptors }; }
interface __AMXRunContext { readonly modules: Map<string, unknown>; readonly views: __AMXShownView[] }
export function __amxInitialize(__context: __AMXRunContext, __inputs: __AMXValidatedInputs = {} as __AMXValidatedInputs): Readonly<Record<string, unknown>> {
  if (__context.modules.has("17_TypeScript_Blocks.ts")) return __context.modules.get("17_TypeScript_Blocks.ts") as Readonly<Record<string, unknown>>;
  // 
  // # TypeScript Blocks
  // 
  // An AMX value can flow into a TypeScript block. An explicitly annotated
  // TypeScript `let` can then be updated by AMX and used in a named output.
  // 
  // 
  let __amx_31_37_5f_54_79_70_65_53_63_72_69_70_74_5f_42_6c_6f_63_6b_73_2e_74_73_base: number = 4;
  // 
  // 
  const __amx_31_37_5f_54_79_70_65_53_63_72_69_70_74_5f_42_6c_6f_63_6b_73_2e_74_73_ts_3_result = (() => {
    type DateTime = string & { readonly "__amx_31_37_5f_54_79_70_65_53_63_72_69_70_74_5f_42_6c_6f_63_6b_73_2e_74_73_dateTime_3": true };
    let base: number = __amx_31_37_5f_54_79_70_65_53_63_72_69_70_74_5f_42_6c_6f_63_6b_73_2e_74_73_base as unknown as number;
let adjusted: number = base + 3
adjusted += 1

    return { "base": base, "adjusted": adjusted };
  })();
  __amxValidateValue<number>(__amx_31_37_5f_54_79_70_65_53_63_72_69_70_74_5f_42_6c_6f_63_6b_73_2e_74_73_ts_3_result["adjusted"], { kind: 'number' }, { ...{ file: "examples/17_TypeScript_Blocks.amx", line: 15, column: 5 }, inputPath: "adjusted" });
  __amxValidateValue<number>(__amx_31_37_5f_54_79_70_65_53_63_72_69_70_74_5f_42_6c_6f_63_6b_73_2e_74_73_ts_3_result["base"], { kind: 'number' }, { ...{ file: "examples/17_TypeScript_Blocks.amx", line: 11, column: 1 }, inputPath: "base" });
  __amx_31_37_5f_54_79_70_65_53_63_72_69_70_74_5f_42_6c_6f_63_6b_73_2e_74_73_base = __amx_31_37_5f_54_79_70_65_53_63_72_69_70_74_5f_42_6c_6f_63_6b_73_2e_74_73_ts_3_result["base"] as unknown as number;
  let __amx_31_37_5f_54_79_70_65_53_63_72_69_70_74_5f_42_6c_6f_63_6b_73_2e_74_73_adjusted: number = __amx_31_37_5f_54_79_70_65_53_63_72_69_70_74_5f_42_6c_6f_63_6b_73_2e_74_73_ts_3_result["adjusted"] as unknown as number;
  // 
  // 
  __amx_31_37_5f_54_79_70_65_53_63_72_69_70_74_5f_42_6c_6f_63_6b_73_2e_74_73_adjusted = (__amxBinary('+', __amx_31_37_5f_54_79_70_65_53_63_72_69_70_74_5f_42_6c_6f_63_6b_73_2e_74_73_adjusted as __AMXValue, 2 as __AMXValue, { file: "examples/17_TypeScript_Blocks.amx", line: 20, column: 1 }) as unknown as number);
  const __amx_31_37_5f_54_79_70_65_53_63_72_69_70_74_5f_42_6c_6f_63_6b_73_2e_74_73_finalScore: number = (__amxBinary("*", __amx_31_37_5f_54_79_70_65_53_63_72_69_70_74_5f_42_6c_6f_63_6b_73_2e_74_73_adjusted as unknown as __AMXValue, 2 as unknown as __AMXValue, { file: "examples/17_TypeScript_Blocks.amx", line: 21, column: 42 }) as unknown as number);
  // 
  // The final score is `20`: TypeScript makes `adjusted` equal to `8`, then AMX
  // updates it to `10` before calculating the output.
  // 
  // ## Transpile the graph
  // 
  // From the repository root:
  // 
  // ```sh
  // bun run src/cli.ts transpile examples/17_TypeScript_Blocks.amx --out-dir ./typescript-output
  // ```
  // 
  // This command generates TypeScript source only. Compile and execute generated
  // modules as separate, explicit steps; transpilation does not run either the
  // AMX document or its generated TypeScript.
  // 
  // See the [V0.22 TypeScript blocks specification](../docs/language-spec-v0.22.md)
  // and [V0.20 graph transpilation example](16_TypeScript_Transpilation.amx).
  const __result: Readonly<Record<string, unknown>> = Object.freeze({ "finalScore": __amx_31_37_5f_54_79_70_65_53_63_72_69_70_74_5f_42_6c_6f_63_6b_73_2e_74_73_finalScore });
  __context.modules.set("17_TypeScript_Blocks.ts", __result);
  return __result;
}
export type AMXRunInputs = Readonly<Record<string, never>>;
type __AMXValidatedInputs = Readonly<Record<string, never>>;
export type AMXRunExports = Readonly<{
  finalScore: number;
}>;
export function run(inputs: AMXRunInputs): __AMXRunResult<AMXRunExports> {
  const __validated = __amxValidateValue<__AMXValidatedInputs>(inputs, { kind: 'record', recordName: 'AMXRunInputs', fields: [] }, { file: "examples/17_TypeScript_Blocks.amx" });
  const __context: __AMXRunContext = { modules: new Map(), views: [] };
  const __exports = __amxInitialize(__context, __validated) as AMXRunExports;
  return { exports: __exports, views: Object.freeze(__context.views) };
}
