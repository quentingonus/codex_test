import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { hydrogenMiddleware } from '@shopify/hydrogen/middleware';
import connect from 'connect';
import serveStatic from 'serve-static';
import { pilotProduct } from './storefront.mjs';

const client = new URL('./client/', import.meta.url);
const template = await readFile(new URL('index.html', client), 'utf8');
const entrypoint = await import('./server/index.js');
const app = connect();
app.use('/health', async (_request, response) => {
  try {
    await pilotProduct();
    response.end('ok');
  } catch {
    response.statusCode = 503;
    response.end('Storefront unavailable');
  }
});
app.use(serveStatic(fileURLToPath(client), { index: false }));
app.use(hydrogenMiddleware({ indexTemplate: template, getServerEntrypoint: () => entrypoint }));
app.listen(Number(process.env.PORT), process.env.HOST);
