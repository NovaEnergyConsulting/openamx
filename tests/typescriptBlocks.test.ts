import { describe, expect, it } from "bun:test";
import { parseDocumentText } from "../src/parser/parseDocument";
import { evaluateDocument } from "../src/runtime/evaluateDocument";
import { checkDocument, type CheckedType, type ModuleCheckContext } from "../src/typechecker/checkDocument";

describe("Sprint 134 TypeScript analysis", () => {
  it("rejects TypeScript evaluation before running a document until S135", () => {
    const document = parseDocumentText([
      "```amx",
      "let prior: Number = 1",
      "```",
      "```ts",
      "const result: number = prior;",
      "```"
    ].join("\n"));

    expect(() => evaluateDocument(document, "mixed.amx")).toThrow(expect.objectContaining({
      code: "AMX3022",
      file: "mixed.amx"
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