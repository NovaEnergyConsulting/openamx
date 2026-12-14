import { build } from 'esbuild';

await build({
  entryPoints: ['src/test/providers.host.ts'],
  outfile: 'out/vscode-extension/src/test/providers.host.js',
  bundle: true,
  platform: 'node',
  format: 'cjs',
  target: 'node22',
  external: ['vscode'],
  sourcemap: false
});