import { run } from "./generated/main.ts";
try { run({}); console.log(JSON.stringify({ kind: "accepted" })); }
catch (error) { const item = error as { code?: string; line?: number; diagnostic?: { code?: string; line?: number } }; const diagnostic = item.diagnostic ?? item; console.log(JSON.stringify({ kind: "rejected", code: diagnostic.code, line: diagnostic.line })); }
