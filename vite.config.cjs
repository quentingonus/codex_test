const { defineConfig } = require('vite');
const hydrogen = require('@shopify/hydrogen/plugin');

module.exports = defineConfig({
  plugins: [hydrogen()],
  build: {
    rollupOptions: process.env.HYDROGEN_NODE_BUILD ? {
      output: { format: 'cjs', exports: 'named', inlineDynamicImports: true },
    } : undefined,
  },
});
