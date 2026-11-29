const path = require("node:path");
const Mocha = require("mocha");
exports.run = () => {
  const mocha = new Mocha({ ui: "tdd", timeout: 10000 });
  mocha.grep(/publishes every TypeScript diagnostic|groups diagnostics by file URI|keeps nonmatching TypeScript fences/);
  mocha.addFile(path.join(__dirname, "vscode-extension", "src", "test", "providers.host.js"));
  return new Promise((resolve, reject) => mocha.run(failures => failures ? reject(new Error(failures + " test(s) failed")) : resolve()));
};
