"use strict";

const path = require("node:path");
const Mocha = require("C:/Users/gamez/Programming/openamx/vscode-extension/node_modules/mocha");

exports.run = function run() {
  const mocha = new Mocha({ ui: "tdd", timeout: 10000 });
  mocha.grep(/publishes every TypeScript diagnostic in imported files|groups diagnostics by file URI|keeps nonmatching TypeScript fences inert|S138 example 17/);
  mocha.addFile(path.join(__dirname, "vscode-extension", "src", "test", "providers.host.js"));
  mocha.addFile(path.join(__dirname, "s138-example17.host.js"));
  return new Promise((resolve, reject) => {
    mocha.run(failures => failures > 0 ? reject(new Error(`${failures} test(s) failed`)) : resolve());
  });
};
