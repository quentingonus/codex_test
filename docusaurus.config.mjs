export default {
  title: 'Docusaurus fixture',
  url: 'https://docusaurus-static-fixture.apps.deploynest.site',
  baseUrl: '/',
  trailingSlash: true,
  future: {
    faster: { rspackBundler: true, swcJsLoader: true, swcJsMinimizer: true, lightningCssMinimizer: true },
  },
  presets: [['classic', { docs: false, blog: false, theme: {} }]],
};
