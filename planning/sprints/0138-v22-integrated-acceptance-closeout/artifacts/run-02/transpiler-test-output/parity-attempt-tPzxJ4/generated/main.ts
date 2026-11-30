import { __amxInitialize as __amxInit_67_65_6e_65_72_61_74_65_64_2f_6d_6f_64_65_6c_2e_74_73, type __amx_67_65_6e_65_72_61_74_65_64_2f_6d_6f_64_65_6c_2e_74_73_Coordinate as __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_Coordinate, type __AMXExternal___amx_67_65_6e_65_72_61_74_65_64_2f_6d_6f_64_65_6c_2e_74_73_Coordinate as __AMXExternal___amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_Coordinate, type __amx_67_65_6e_65_72_61_74_65_64_2f_6d_6f_64_65_6c_2e_74_73_LabeledCoordinate as __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_LabeledCoordinate, type __AMXExternal___amx_67_65_6e_65_72_61_74_65_64_2f_6d_6f_64_65_6c_2e_74_73_LabeledCoordinate as __AMXExternal___amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_LabeledCoordinate, __amx_67_65_6e_65_72_61_74_65_64_2f_6d_6f_64_65_6c_2e_74_73_Status as __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_Status } from "./model.ts";
import { amxAdd1Based as __amxAdd1Based, amxAttach as __amxAttach, amxBinary as __amxBinary, amxBuiltin as __amxBuiltin, amxChartView as __amxChartView, amxConvert as __amxConvert, amxCopyListArgument as __amxCopyListArgument, amxDiagramView as __amxDiagramView, amxFormatValue as __amxFormatValue, amxGet1Based as __amxGet1Based, amxIsType as __amxIsType, amxIterate as __amxIterate, amxPhysicalValue as __amxPhysicalValue, amxRange as __amxRange, amxRemove1Based as __amxRemove1Based, amxTableView as __amxTableView, amxUnary as __amxUnary, validateAMXValue as __amxValidateValue, AMXInputError as __AMXInputError, AMXRuntimeError as __AMXRuntimeError, type AMXBuiltinName as __AMXBuiltinName, type AMXDiagramPrimitiveElement as __AMXDiagramPrimitiveElement, type AMXInputDescriptor as __AMXInputDescriptor, type AMXMeasurement as __AMXMeasurement, type AMXMeasurementInput as __AMXMeasurementInput, type AMXRunResult as __AMXRunResult, type AMXRuntimeContext as __AMXRuntimeContext, type AMXShownView as __AMXShownView, type AMXUnitDescriptor as __AMXUnitDescriptor, type AMXValue as __AMXValue, type AMXViewData as __AMXViewData } from 'openamx/transpiler-runtime';
type __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_tsReadonly<T> = T extends readonly (infer U)[] ? ReadonlyArray<__amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_tsReadonly<U>> : T extends object ? { readonly [K in keyof T]: __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_tsReadonly<T[K]> } : T;
const __amxUnits: readonly __AMXUnitDescriptor[] = [];
const __amxRuntime: __AMXRuntimeContext = { file: "project/main.amx", unitDescriptors: __amxUnits };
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
  if (__context.modules.has("generated/main.ts")) return __context.modules.get("generated/main.ts") as Readonly<Record<string, unknown>>;
  const __amxDependency_67_65_6e_65_72_61_74_65_64_2f_6d_6f_64_65_6c_2e_74_73 = __amxInit_67_65_6e_65_72_61_74_65_64_2f_6d_6f_64_65_6c_2e_74_73(__context);
  const __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_firstValue = __amxDependency_67_65_6e_65_72_61_74_65_64_2f_6d_6f_64_65_6c_2e_74_73["firstValue"] as number | null;
  const __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_nullableValue = __amxDependency_67_65_6e_65_72_61_74_65_64_2f_6d_6f_64_65_6c_2e_74_73["nullableValue"] as number | null;
  const __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_shared = __amxDependency_67_65_6e_65_72_61_74_65_64_2f_6d_6f_64_65_6c_2e_74_73["shared"] as number;
  let __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_running: number = __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_shared;
  const __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_ts_1_result = (() => {
    type DateTime = string & { readonly "__amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_dateTime_1": true };
    type Coordinate = { readonly "x": number; readonly "y": number; readonly "__amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_record_1_43_6f_6f_72_64_69_6e_61_74_65": true; };
    type LabeledCoordinate = { readonly "x": number; readonly "y": number; readonly "label": string; readonly "__amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_record_1_4c_61_62_65_6c_65_64_43_6f_6f_72_64_69_6e_61_74_65": true; };
    type Status = (typeof __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_Status[keyof typeof __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_Status]) & { readonly "__amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_enum_1_53_74_61_74_75_73": true };
    const Status = __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_Status as unknown as { readonly "READY": Status; readonly "FAILED": Status; };
    const firstValue: number | null = __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_firstValue as unknown as number | null;
    const nullableValue: number | null = __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_nullableValue as unknown as number | null;
    const shared: number = __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_shared as unknown as number;
    let running: number = __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_running as unknown as number;
(globalThis as unknown as { __openamxS137Sentinel: number }).__openamxS137Sentinel += 1
const localHelper = 1
const firstItem: number | null = firstValue
const nullableItem: number | null = nullableValue
running = running + (firstItem === null ? 0 : firstItem)
running = running + (nullableItem === null ? 0 : nullableItem)
running = running + Status.READY
const point: LabeledCoordinate = { x: running, y: 2, label: "origin" } as LabeledCoordinate
let derived: number = point.x + running + localHelper

    return { "running": running, "firstItem": firstItem, "nullableItem": nullableItem, "point": point, "derived": derived };
  })();
  __amxValidateValue<number | null>(__amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_ts_1_result["firstItem"], { kind: 'nullable', value: { kind: 'number' } }, { ...{ file: "project/main.amx", line: 8, column: 7 }, inputPath: "firstItem" });
  __amxValidateValue<number | null>(__amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_ts_1_result["nullableItem"], { kind: 'nullable', value: { kind: 'number' } }, { ...{ file: "project/main.amx", line: 9, column: 7 }, inputPath: "nullableItem" });
  __amxValidateValue<__amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_LabeledCoordinate>(__amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_ts_1_result["point"], { kind: 'record', recordName: "LabeledCoordinate", fields: [{ name: "x", descriptor: { kind: 'number' } }, { name: "y", descriptor: { kind: 'number' } }, { name: "label", descriptor: { kind: 'string' } }] }, { ...{ file: "project/main.amx", line: 13, column: 7 }, inputPath: "point" });
  __amxValidateValue<number>(__amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_ts_1_result["derived"], { kind: 'number' }, { ...{ file: "project/main.amx", line: 14, column: 5 }, inputPath: "derived" });
  __amxValidateValue<number>(__amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_ts_1_result["running"], { kind: 'number' }, { ...{ file: "project/main.amx", line: 3, column: 1 }, inputPath: "running" });
  __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_running = __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_ts_1_result["running"] as unknown as number;
  const __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_firstItem: __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_tsReadonly<number | null> = __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_ts_1_result["firstItem"] as unknown as __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_tsReadonly<number | null>;
  const __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_nullableItem: __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_tsReadonly<number | null> = __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_ts_1_result["nullableItem"] as unknown as __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_tsReadonly<number | null>;
  const __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_point: __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_tsReadonly<__amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_LabeledCoordinate> = __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_ts_1_result["point"] as unknown as __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_tsReadonly<__amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_LabeledCoordinate>;
  let __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_derived: number = __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_ts_1_result["derived"] as unknown as number;
  const __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_ts_2_result = (() => {
    type DateTime = string & { readonly "__amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_dateTime_2": true };
    type Coordinate = { readonly "x": number; readonly "y": number; readonly "__amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_record_2_43_6f_6f_72_64_69_6e_61_74_65": true; };
    type LabeledCoordinate = { readonly "x": number; readonly "y": number; readonly "label": string; readonly "__amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_record_2_4c_61_62_65_6c_65_64_43_6f_6f_72_64_69_6e_61_74_65": true; };
    type Status = (typeof __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_Status[keyof typeof __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_Status]) & { readonly "__amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_enum_2_53_74_61_74_75_73": true };
    const Status = __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_Status as unknown as { readonly "READY": Status; readonly "FAILED": Status; };
    const firstValue: number | null = __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_firstValue as unknown as number | null;
    const nullableValue: number | null = __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_nullableValue as unknown as number | null;
    const shared: number = __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_shared as unknown as number;
    let running: number = __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_running as unknown as number;
    const firstItem: number | null = __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_firstItem as unknown as number | null;
    const nullableItem: number | null = __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_nullableItem as unknown as number | null;
    const point: LabeledCoordinate = __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_point as unknown as LabeledCoordinate;
    let derived: number = __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_derived as unknown as number;
(globalThis as unknown as { __openamxS137Sentinel: number }).__openamxS137Sentinel += 1
const localHelper = 1
running = running + 1
derived = derived + running + localHelper

    return { "running": running, "derived": derived };
  })();
  __amxValidateValue<number>(__amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_ts_2_result["running"], { kind: 'number' }, { ...{ file: "project/main.amx", line: 3, column: 1 }, inputPath: "running" });
  __amxValidateValue<number>(__amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_ts_2_result["derived"], { kind: 'number' }, { ...{ file: "project/main.amx", line: 14, column: 5 }, inputPath: "derived" });
  __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_running = __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_ts_2_result["running"] as unknown as number;
  __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_derived = __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_ts_2_result["derived"] as unknown as number;
  const __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_result: number = (__amxBinary("+", __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_derived as unknown as __AMXValue, __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_running as unknown as __AMXValue, { file: "project/main.amx", line: 23, column: 37 }) as unknown as number);
  const __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_exportedPoint: __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_LabeledCoordinate = __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_point;
  const __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_arrayResult: number | null = __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_firstValue;
  const __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_nullableResult: number | null = __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_nullableValue;
  const __result: Readonly<Record<string, unknown>> = Object.freeze({ "result": __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_result, "exportedPoint": __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_exportedPoint, "arrayResult": __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_arrayResult, "nullableResult": __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_nullableResult });
  __context.modules.set("generated/main.ts", __result);
  return __result;
}
export type AMXRunInputs = Readonly<Record<string, never>>;
type __AMXValidatedInputs = Readonly<Record<string, never>>;
export type AMXRunExports = Readonly<{
  result: number;
  exportedPoint: __amx_67_65_6e_65_72_61_74_65_64_2f_6d_61_69_6e_2e_74_73_LabeledCoordinate;
  arrayResult: number | null;
  nullableResult: number | null;
}>;
export function run(inputs: AMXRunInputs): __AMXRunResult<AMXRunExports> {
  const __validated = __amxValidateValue<__AMXValidatedInputs>(inputs, { kind: 'record', recordName: 'AMXRunInputs', fields: [] }, { file: "project/main.amx" });
  const __context: __AMXRunContext = { modules: new Map(), views: [] };
  const __exports = __amxInitialize(__context, __validated) as AMXRunExports;
  return { exports: __exports, views: Object.freeze(__context.views) };
}
