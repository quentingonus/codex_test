import { createServer } from 'node:http';

const server = createServer((request, response) => {
  const url = URL.parse(request.url ?? '', 'http://localhost');
  let status = 200;
  let body = { status: 'ok' };
  if (!url) {
    status = 400;
    body = { error: 'Invalid request URL.' };
  } else if (request.method === 'GET' && url.pathname === '/api/echo') {
    const message = url.searchParams.get('message');
    status = message ? 200 : 400;
    body = message ? { message, instance: process.env.FIXTURE_MESSAGE } : { error: 'Provide a message.' };
  } else if (request.method !== 'GET' || url.pathname !== '/health') {
    status = 404;
    body = { error: 'Page not found.' };
  }
  response.writeHead(status, { 'Content-Type': 'application/json' });
  response.end(JSON.stringify(body));
});

server.listen(Number(process.env.PORT ?? 3000), process.env.HOST ?? '0.0.0.0');
