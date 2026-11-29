import { describe, expect, it } from "bun:test";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { parseDocumentText } from "../src/parser/parseDocument";
import { evaluateDocument, evaluateDocumentEnvironment } from "../src/runtime/evaluateDocument";
import { loadEntryModule } from "../src/runtime/moduleLoader";
import { checkDocument, checkDocumentWithRuntimePlan, type CheckedType, type ModuleCheckContext } from "../src/typechecker/checkDocument";

describe("Sprint 134 TypeScript analysis", () => {
  it("captures source-ordered runtime plans without changing the module result shape", () => {
    const context: ModuleCheckContext = {
      bindings: new Map<string, CheckedType>([["provided", { kind: "named", name: "Number" }]])
    };
    const document = parseDocumentText([
      "```amx",
      "type Point {",
      "  x: Number",
      "}",
      "enum Status = {",
      "  READY,",
      "  CLOSED",
      "}",
      "let count: Number = 1",
      "```",
      "```ts",
      "const label: string = String(count + provided);",
      "let next: number = count + 1;",
      "```"
    ].join("\n"));

    const checked = checkDocumentWithRuntimePlan(document, "runtime-plan.amx", context);
    const plan = checked.typescriptBlocks.get(1)!;
    expect(plan.nodeIndex).toBe(1);
    expect(plan.visibleBindings).toEqual(expect.arrayContaining([
      expect.objectContaining({ name: "count", mutable: true, origin: "amx", type: { kind: "named", name: "Number" } }),
      expect.objectContaining({ name: "provided", mutable: false, origin: "import", type: { kind: "named", name: "Number" } })
    ]));
    expect(plan.visibleTypes.has("Point")).toBe(true);
    expect(plan.visibleEnums.has("Status")).toBe(true);
    expect(plan.outputs.map(output => [output.name, output.mutable])).toEqual([
      ["label", false],
      ["next", true]
    ]);
    expect("typescriptBlocks" in checked.result).toBe(false);
  });

  it("executes TypeScript in source order and exposes outputs to later AMX blocks", () => {
    const document = parseDocumentText([
      "```amx",
      "let prior: Number = 1",
      "```",
      "```ts",
      "prior = prior + 1;",
      "const result: number = prior + 1;",
      "```",
      "```amx",
      "let final: Number = result",
      "```"
    ].join("\n"));

    expect(evaluateDocument(document, "mixed.amx")).toEqual({ prior: 2, result: 3, final: 3 });
  });

  it("runs TypeScript through the module loader after graph preflight", async () => {
    const root = mkdtempSync(join(tmpdir(), "openamx-s135-"));
    const entryPath = join(root, "entry.amx");
    writeFileSync(entryPath, [
      "```amx",
      "let prior: Number = 3",
      "```",
      "```ts",
      "const result: number = prior * 2;",
      "```",
      "```amx",
      "let final: Number = result + prior",
      "```"
    ].join("\n"));

    try {
      const loaded = await loadEntryModule(entryPath, { importRoot: root });
      expect(loaded.env.toObject()).toEqual({ prior: 3, result: 6, final: 9 });
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  it("matches the shared S136 value and failure fixtures at the core evaluator", () => {
    const evaluationUrl = new URL("./fixtures/s136-evaluation.amx", import.meta.url);
    const staticUrl = new URL("./fixtures/s136-static-failure.amx", import.meta.url);
    const runtimeUrl = new URL("./fixtures/s136-runtime-failure.amx", import.meta.url);
    const evaluationSource = readFileSync(evaluationUrl, "utf8");
    const staticSource = readFileSync(staticUrl, "utf8");
    const runtimeSource = readFileSync(runtimeUrl, "utf8");

    expect(evaluateDocument(parseDocumentText(evaluationSource), evaluationUrl.pathname)).toEqual({
      prior: 5,
      doubled: 10,
      finalValue: 15,
      parityValue: 15
    });

    let staticFailure: unknown;
    try { evaluateDocument(parseDocumentText(staticSource), staticUrl.pathname); }
    catch (error) { staticFailure = error; }
    const staticLine = staticSource.split("\n").findIndex(line => line.includes("const invalid")) + 1;
    expect(staticFailure).toMatchObject({ code: "TS2322", line: staticLine });
    expect((staticFailure as Error).message).not.toContain("S136_STATIC_SENTINEL");

    let runtimeFailure: unknown;
    try { evaluateDocument(parseDocumentText(runtimeSource), runtimeUrl.pathname); }
    catch (error) { runtimeFailure = error; }
    const runtimeLine = runtimeSource.split("\n").findIndex(line => line.includes("S136_RUNTIME_SENTINEL")) + 1;
    expect(runtimeFailure).toMatchObject({ code: "AMX3025", line: runtimeLine });
    expect((runtimeFailure as Error).message).toContain("S136_RUNTIME_SENTINEL");
    expect((runtimeFailure as Error).message).not.toContain("S136_LATER_RUNTIME_SENTINEL");
  });

  it("bridges imported values, imported enums, and file-backed inputs", async () => {
    const root = mkdtempSync(join(tmpdir(), "openamx-s135-imports-"));
    const libraryPath = join(root, "library.amx");
    const entryPath = join(root, "entry.amx");
    const inputPath = join(root, "multiplier.json");
    writeFileSync(libraryPath, [
      "```amx",
      "export enum Status = {",
      "  ACTIVE,",
      "  CLOSED",
      "}",
      "export let provided: Number = 5",
      "```"
    ].join("\n"));
    writeFileSync(entryPath, [
      "```amx",
      "import { provided, Status } from \"./library.amx\"",
      "input multiplier: Number",
      "```",
      "```ts",
      "const status: Status = Status.ACTIVE;",
      "const result: number = provided * multiplier;",
      "```",
      "```amx",
      "let final: Number = result + Status.ACTIVE",
      "```"
    ].join("\n"));
    writeFileSync(inputPath, "3");

    try {
      const loaded = await loadEntryModule(entryPath, {
        importRoot: root,
        inputMappings: [`multiplier=${inputPath}`]
      });
      expect(loaded.env.toObject()).toEqual({ provided: 5, multiplier: 3, status: 1, result: 15, final: 16 });
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  it("writes back mutable AMX lists and TypeScript let outputs across blocks", () => {
    const document = parseDocumentText([
      "```amx",
      "let values: Number[] = [1]",
      "```",
      "```ts",
      "values.push(2);",
      "let count: number = values.length;",
      "```",
      "```ts",
      "count += 3;",
      "```",
      "```amx",
      "let total: Number = count + len(values)",
      "```"
    ].join("\n"));

    expect(evaluateDocument(document, "mutation.amx")).toEqual({ values: [1, 2], count: 5, total: 7 });
  });

  it("validates runtime outputs and locates TypeScript exceptions at the source body", () => {
    const invalidOutput = parseDocumentText([
      "```ts",
      "const value: number = 'not a number' as unknown as number;",
      "```"
    ].join("\n"));
    expect(() => evaluateDocument(invalidOutput, "invalid-output.amx")).toThrow(expect.objectContaining({
      code: "AMX4003",
      file: "invalid-output.amx",
      line: 2
    }));

    const marker = "__openamxS135StopOnFailure";
    const globalValues = globalThis as unknown as Record<string, unknown>;
    try {
      const runtimeFailure = parseDocumentText([
        "```ts",
        `(globalThis as unknown as Record<string, unknown>)[${JSON.stringify(marker)}] = 'before';`,
        "throw new Error('failed');",
        "```",
        "```ts",
        `(globalThis as unknown as Record<string, unknown>)[${JSON.stringify(marker)}] = 'after';`,
        "```"
      ].join("\n"));
      expect(() => evaluateDocument(runtimeFailure, "runtime-error.amx")).toThrow(expect.objectContaining({
        code: "AMX3025",
        file: "runtime-error.amx",
        line: 2
      }));
      expect(globalValues[marker]).toBe("before");
    } finally {
      delete globalValues[marker];
    }
  });

  it("supplies immutable enum objects and validates enum, record, and dense-array outputs", () => {
    const validEnum = parseDocumentText([
      "```amx",
      "enum Status = {",
      "  ACTIVE,",
      "  CLOSED",
      "}",
      "```",
      "```ts",
      "const status: Status = Status.ACTIVE;",
      "const enumObjectFrozen: boolean = Object.isFrozen(Status);",
      "```"
    ].join("\n"));
    expect(evaluateDocument(validEnum, "enum.amx")).toEqual({ status: 1, enumObjectFrozen: true });

    const invalidEnum = parseDocumentText([
      "```amx",
      "enum Status = {",
      "  ACTIVE,",
      "  CLOSED",
      "}",
      "```",
      "```ts",
      "const status: Status = 99 as Status;",
      "```"
    ].join("\n"));
    expect(() => evaluateDocument(invalidEnum, "invalid-enum.amx")).toThrow(expect.objectContaining({
      code: "AMX4003",
      file: "invalid-enum.amx",
      line: 8
    }));

    const invalidRecord = parseDocumentText([
      "```amx",
      "type Point {",
      "  x: Number",
      "}",
      "```",
      "```ts",
      "const point: Point = { x: 1, extra: 2 } as unknown as Point;",
      "```"
    ].join("\n"));
    expect(() => evaluateDocument(invalidRecord, "invalid-record.amx")).toThrow(expect.objectContaining({
      code: "AMX4003",
      file: "invalid-record.amx",
      diagnostics: expect.arrayContaining([expect.objectContaining({ dataPath: "point.extra" })])
    }));

    const accessorRecord = parseDocumentText([
      "```amx",
      "type Point {",
      "  x: Number",
      "}",
      "```",
      "```ts",
      "const point: Point = Object.defineProperty({ x: 1 }, 'extra', { get() { throw new Error('getter ran'); } }) as unknown as Point;",
      "```"
    ].join("\n"));
    expect(() => evaluateDocument(accessorRecord, "accessor-record.amx")).toThrow(expect.objectContaining({
      code: "AMX4003",
      file: "accessor-record.amx"
    }));

    const sparseArray = parseDocumentText([
      "```ts",
      "const values: number[] = new Array(1) as number[];",
      "```"
    ].join("\n"));
    expect(() => evaluateDocument(sparseArray, "sparse-array.amx")).toThrow(expect.objectContaining({
      code: "AMX4003",
      file: "sparse-array.amx",
      diagnostics: expect.arrayContaining([expect.objectContaining({ dataPath: "values[0]" })])
    }));

    const immutableOutput = parseDocumentText([
      "```ts",
      "const values: number[] = [1];",
      "```"
    ].join("\n"));
    const env = evaluateDocumentEnvironment(immutableOutput, "immutable-output.amx");
    expect(env.isImmutable(env.get("values"))).toBe(true);

    const constAlias = parseDocumentText([
      "```amx",
      "let source: Number[] = [1]",
      "```",
      "```ts",
      "const fixed: number[] = source;",
      "```"
    ].join("\n"));
    const aliasEnv = evaluateDocumentEnvironment(constAlias, "const-alias.amx");
    expect(aliasEnv.get("fixed")).not.toBe(aliasEnv.get("source"));
    expect(aliasEnv.isImmutable(aliasEnv.get("fixed"))).toBe(true);
    expect(aliasEnv.isImmutable(aliasEnv.get("source"))).toBe(false);

    const invalidDateTime = parseDocumentText([
      "```amx",
      'let timestamp: DateTime = "2026-01-01T00:00:00Z"',
      "```",
      "```ts",
      'timestamp = "not-a-date" as DateTime;',
      "```"
    ].join("\n"));
    expect(() => evaluateDocument(invalidDateTime, "invalid-datetime.amx")).toThrow(expect.objectContaining({
      code: "AMX4003",
      file: "invalid-datetime.amx",
      line: 2
    }));
  });

  it("makes supported annotated outputs visible to later AMX checks with mutability", () => {
    const document = parseDocumentText([
      "```amx",
      "let count: Number = 1",
      "let priorValues: Number[] = [1]",
      "```",
      "```ts",
      "const label: string = String(count);",
      "let maybe: number | null = null;",
      "let values: Array<number> = [count];",
      "count = 2;",
      "priorValues.push(2);",
      "values.push(3);",
      "```",
      "```amx",
      "let labelLength: Number = len(label)",
      "maybe = 3",
      "values = [labelLength]",
      "```"
    ].join("\n"));

    const checked = checkDocument(document, "mixed.amx");
    expect(checked.bindingTypes.get("label")).toEqual({ kind: "named", name: "String" });
    expect(checked.bindingTypes.get("maybe")).toEqual({
      kind: "nullable",
      element: { kind: "named", name: "Number" }
    });
    expect(checked.bindingTypes.get("values")).toEqual({
      kind: "list",
      element: { kind: "named", name: "Number" }
    });
    expect(checked.exportedBindings.has("label")).toBe(false);
  });

  it("maps compiler diagnostics through CRLF front matter to original locations", () => {
    const document = parseDocumentText([
      "---",
      "title: Mixed",
      "---",
      "```ts",
      "const value: number = \"wrong\";",
      "```"
    ].join("\r\n"));

    expect(() => checkDocument(document, "mapped.amx")).toThrow(expect.objectContaining({
      code: "TS2322",
      file: "mapped.amx",
      line: 5,
      column: 7
    }));
  });

  it("does not expose future AMX bindings to an earlier TypeScript block", () => {
    const document = parseDocumentText([
      "```ts",
      "const early: number = later;",
      "```",
      "```amx",
      "let later: Number = 1",
      "```"
    ].join("\n"));

    expect(() => checkDocument(document, "future.amx")).toThrow(expect.objectContaining({
      code: "TS2304",
      file: "future.amx",
      line: 2,
      column: 23
    }));
  });

  it("reports a later TypeScript error before an earlier AMX runtime failure", () => {
    const document = parseDocumentText([
      "```amx",
      "let values: Number[] = [1]",
      "remove 2 from values",
      "```",
      "```ts",
      "const invalid: number = \"not a number\";",
      "```"
    ].join("\n"));

    expect(() => evaluateDocument(document, "preflight.amx")).toThrow(expect.objectContaining({
      code: "TS2322",
      file: "preflight.amx",
      line: 6
    }));
  });

  it("rejects unsupported module, async, top-level await, var, and output types", () => {
    const bodies = [
      "import type { Value } from 'package';",
      "import packageValue = require('package');",
      "import('package');",
      "export {};",
      "declare global { interface DateTime { value: string } }",
      "async function load() { return 1; }",
      "await Promise.resolve();",
      "var value: number = 1;",
      "const value: any = 1;",
      "const value: unknown = 1;",
      "const value: readonly number[] = [];",
      "const value: number | string = 1;",
      "const value: { count: number } = { count: 1 };"
    ];

    for (const body of bodies) {
      const document = parseDocumentText(`\`\`\`ts\n${body}\n\`\`\``);
      expect(() => checkDocument(document, "unsupported.amx")).toThrow(expect.objectContaining({
        code: "AMX3023",
        file: "unsupported.amx"
      }));
    }
  });

  it("keeps TS let outputs mutable and rejects assignments to TS const outputs", () => {
    const mutable = parseDocumentText([
      "```ts",
      "let counter: number = 1;",
      "let mutableValues: number[] = [1];",
      "```",
      "```ts",
      "counter = counter + 1;",
      "mutableValues.push(2);",
      "```",
      "```amx",
      "counter = 3",
      "```"
    ].join("\n"));
    expect(() => checkDocument(mutable)).not.toThrow();

    const immutable = parseDocumentText([
      "```amx",
      "input count: Number",
      "```",
      "```ts",
      "count = 2;",
      "```"
    ].join("\n"));
    expect(() => checkDocument(immutable, "input.amx")).toThrow(expect.objectContaining({
      code: "TS2588",
      file: "input.amx"
    }));

    const constOutput = parseDocumentText([
      "```ts",
      "const fixed: number = 1;",
      "```",
      "```amx",
      "fixed = 2",
      "```"
    ].join("\n"));
    expect(() => checkDocument(constOutput, "const.amx")).toThrow(expect.objectContaining({
      code: "AMX3005",
      file: "const.amx"
    }));

    const constArray = parseDocumentText([
      "```ts",
      "const fixedValues: number[] = [1];",
      "```",
      "```ts",
      "fixedValues.push(2);",
      "```"
    ].join("\n"));
    expect(() => checkDocument(constArray, "const-array.amx")).toThrow(expect.objectContaining({
      code: "TS2339",
      file: "const-array.amx"
    }));
  });

  it("preserves named record inheritance and enum identity across the AMX view", () => {
    const records = parseDocumentText([
      "```amx",
      "type Identity {",
      "  id: String",
      "}",
      "type Point extends Identity {",
      "  x: Number",
      "}",
      "let origin: Point = Point { id = \"origin\", x = 0 }",
      "```",
      "```ts",
      "const destination: Point = { id: \"next\", x: 2 } as Point;",
      "```",
      "```amx",
      "let laterPoint: Point = destination",
      "```"
    ].join("\n"));
    expect(checkDocument(records).bindingTypes.get("destination")).toEqual({ kind: "named", name: "Point" });

    const enums = parseDocumentText([
      "```amx",
      "enum Status = {",
      "  ACTIVE,",
      "  CLOSED",
      "}",
      "```",
      "```ts",
      "const statusFromTs: Status = Status.ACTIVE;",
      "```",
      "```amx",
      "let laterStatus: Status = statusFromTs",
      "```"
    ].join("\n"));
    expect(checkDocument(enums).bindingTypes.get("statusFromTs")).toEqual({ kind: "named", name: "Status" });
  });

  it("exposes imported values as immutable bindings to TypeScript", () => {
    const context: ModuleCheckContext = {
      bindings: new Map<string, CheckedType>([["provided", { kind: "named", name: "Number" }]])
    };
    const document = parseDocumentText([
      "```ts",
      "const result: number = provided;",
      "```"
    ].join("\n"));

    const checked = checkDocument(document, "module.amx", context);
    expect(checked.bindingTypes.get("result")).toEqual({ kind: "named", name: "Number" });
    expect(checked.bindingTypes.get("provided")).toEqual({ kind: "named", name: "Number" });

    const assignment = parseDocumentText([
      "```ts",
      "provided = 2;",
      "```"
    ].join("\n"));
    expect(() => checkDocument(assignment, "imported.amx", context)).toThrow(expect.objectContaining({
      code: "TS2588",
      file: "imported.amx"
    }));

    const immutableList = parseDocumentText([
      "```amx",
      "input values: Number[]",
      "```",
      "```ts",
      "values.push(2);",
      "```"
    ].join("\n"));
    expect(() => checkDocument(immutableList, "input-list.amx")).toThrow(expect.objectContaining({
      code: "TS2339",
      file: "input-list.amx"
    }));
  });

  it("rejects output collisions and optional-field records", () => {
    const collision = parseDocumentText([
      "```amx",
      "let existing: Number = 1",
      "```",
      "```ts",
      "const existing: number = 2;",
      "```"
    ].join("\n"));
    expect(() => checkDocument(collision, "collision.amx")).toThrow(expect.objectContaining({
      code: "AMX3024",
      file: "collision.amx"
    }));

    const optionalRecord = parseDocumentText([
      "```amx",
      "type Note {",
      "  text?: String? = null",
      "}",
      "```",
      "```ts",
      "const note: Note = {} as Note;",
      "```"
    ].join("\n"));
    expect(() => checkDocument(optionalRecord, "optional.amx")).toThrow(expect.objectContaining({
      file: "optional.amx",
      diagnostics: expect.arrayContaining([expect.objectContaining({ code: "AMX3023" })])
    }));

    const dateTimeOutput = parseDocumentText([
      "```ts",
      "const timestamp: DateTime = \"2026-01-01T00:00:00Z\";",
      "```"
    ].join("\n"));
    expect(() => checkDocument(dateTimeOutput, "datetime.amx")).toThrow(expect.objectContaining({
      file: "datetime.amx",
      diagnostics: expect.arrayContaining([expect.objectContaining({ code: "AMX3023" })])
    }));

    const nestedDateTime = parseDocumentText([
      "```amx",
      "type Timed {",
      "  timestamp: DateTime",
      "}",
      "```",
      "```ts",
      "const timed: Timed = { timestamp: \"2026-01-01T00:00:00Z\" as DateTime } as Timed;",
      "```"
    ].join("\n"));
    expect(() => checkDocument(nestedDateTime, "nested-datetime.amx")).toThrow(expect.objectContaining({
      file: "nested-datetime.amx",
      diagnostics: expect.arrayContaining([expect.objectContaining({ code: "AMX3023" })])
    }));
  });

  it("keeps unannotated top-level helpers local to their TypeScript block", () => {
    const document = parseDocumentText([
      "```ts",
      "var localVar = 1;",
      "const { localField } = { localField: 2 };",
      "const output: number = localVar + localField;",
      "```"
    ].join("\n"));

    const checked = checkDocument(document);
    expect(checked.bindingTypes.has("output")).toBe(true);
    expect(checked.bindingTypes.has("localVar")).toBe(false);
    expect(checked.bindingTypes.has("localField")).toBe(false);
  });

  it("maps diagnostics from a later TypeScript block without synthetic offsets", () => {
    const document = parseDocumentText([
      "```amx",
      "let prior: Number = 1",
      "```",
      "```ts",
      "const first: number = prior;",
      "```",
      "```ts",
      "const second: number = \"wrong\";",
      "```"
    ].join("\n"));

    expect(() => checkDocument(document, "later-block.amx")).toThrow(expect.objectContaining({
      code: "TS2322",
      file: "later-block.amx",
      line: 8,
      column: 7
    }));
  });

  it("checks DateTime reads with a branded type but rejects DateTime outputs", () => {
    const document = parseDocumentText([
      "```amx",
      "let timestamp: DateTime = \"2026-01-01T00:00:00Z\"",
      "```",
      "```ts",
      "const upper: string = timestamp.toUpperCase();",
      "```",
      "```amx",
      "let result: String = upper",
      "```"
    ].join("\n"));

    expect(checkDocument(document).bindingTypes.get("upper")).toEqual({ kind: "named", name: "String" });
  });

  it("rejects TypeScript assignments that violate AMX types and AMX redeclarations of TS outputs", () => {
    const invalidAssignment = parseDocumentText([
      "```amx",
      "let amount: Number = 1",
      "```",
      "```ts",
      "amount = \"wrong\";",
      "```"
    ].join("\n"));
    expect(() => checkDocument(invalidAssignment, "assignment.amx")).toThrow(expect.objectContaining({
      code: "TS2322",
      file: "assignment.amx"
    }));

    const redeclaration = parseDocumentText([
      "```ts",
      "let shared: number = 1;",
      "```",
      "```amx",
      "let shared: Number = 2",
      "```"
    ].join("\n"));
    expect(() => checkDocument(redeclaration, "redeclaration.amx")).toThrow(expect.objectContaining({
      code: "AMX3005",
      file: "redeclaration.amx"
    }));
  });

  it("rejects local type declarations that shadow bridge mapping names", () => {
    const record = parseDocumentText([
      "```amx",
      "type Point {",
      "  x: Number",
      "}",
      "```",
      "```ts",
      "type Point = string;",
      "const forged: Point = \"not a record\";",
      "```"
    ].join("\n"));
    expect(() => checkDocument(record, "shadowed-record.amx")).toThrow(expect.objectContaining({
      code: "AMX3024",
      file: "shadowed-record.amx"
    }));

    const array = parseDocumentText([
      "```ts",
      "type Array<T> = T;",
      "const forged: Array<number> = 1;",
      "```"
    ].join("\n"));
    expect(() => checkDocument(array, "shadowed-array.amx")).toThrow(expect.objectContaining({
      code: "AMX3024",
      file: "shadowed-array.amx"
    }));
  });
});