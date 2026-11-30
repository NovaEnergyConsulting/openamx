import { run } from "./generated/main.ts";
const result = run({});
console.log(JSON.stringify({ kind: "accepted", value: result.exports.value }));
