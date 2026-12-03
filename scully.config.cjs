require('@scullyio/scully-plugin-puppeteer');

exports.config = {
  projectName: 'fixture',
  distFolder: './dist/angular/browser',
  outDir: './dist/static',
  extraRoutes: ['/', '/guide/start'],
  routes: {},
  maxRenderThreads: 1,
  puppeteerLaunchOptions: {
    executablePath: process.env.SCULLY_CHROMIUM,
    args: JSON.parse(process.env.SCULLY_CHROMIUM_ARGS),
  },
};
