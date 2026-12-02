import commonjs from '@rollup/plugin-commonjs';
import resolve from '@rollup/plugin-node-resolve';
import replace from '@rollup/plugin-replace';
import svelte from 'rollup-plugin-svelte';
import config from 'sapper/config/rollup.js';
import app from './package.json';

function compile(ssr) {
  return [
    replace({ preventAssignment: true, 'process.browser': !ssr, 'process.env.NODE_ENV': JSON.stringify('production') }),
    svelte({ emitCss: false, compilerOptions: { hydratable: true, ...(ssr && { generate: 'ssr' }) } }),
    resolve({ browser: !ssr, dedupe: ['svelte'] }),
    commonjs(),
  ];
}

export default {
  client: { input: config.client.input(), output: config.client.output(), plugins: compile(false) },
  server: {
    input: config.server.input(),
    output: config.server.output(),
    plugins: compile(true),
    external: [...Object.keys(app.dependencies), ...require('node:module').builtinModules],
  },
};
