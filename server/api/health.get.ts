export default defineEventHandler(event => ({
  framework: 'nuxt',
  message: useRuntimeConfig(event).fixtureMessage,
}));
