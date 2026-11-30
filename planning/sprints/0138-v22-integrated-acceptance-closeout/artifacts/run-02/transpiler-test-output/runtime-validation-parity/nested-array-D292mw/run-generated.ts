import { run } from "./generated/main.ts";
const globalValues = globalThis as unknown as { __openamxS138ValidationSentinel: boolean };
globalValues.__openamxS138ValidationSentinel = false;
try { run({}); console.log(JSON.stringify({ kind: "accepted", laterBlockRan: globalValues.__openamxS138ValidationSentinel })); }
catch (error) { const item = error as { code?: string; line?: number; diagnostic?: { code?: string; line?: number } }; const diagnostic = item.diagnostic ?? item; console.log(JSON.stringify({ kind: "rejected", code: diagnostic.code, line: diagnostic.line, laterBlockRan: globalValues.__openamxS138ValidationSentinel })); }
