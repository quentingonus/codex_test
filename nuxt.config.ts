export default defineNuxtConfig({
  devtools: { enabled: false },
  nitro: { preset: 'node-server' },
  runtimeConfig: {
    fixtureMessage: 'DeployNest',
  },
});
