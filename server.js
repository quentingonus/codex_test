import { H3, HTTPError, serve } from 'h3';

const app = new H3();
app.get('/health', () => ({ status: 'ok' }));
app.get('/api/echo', event => {
  const message = event.url.searchParams.get('message');
  if (!message) throw new HTTPError({ status: 400, message: 'Provide a message.' });
  return { message, instance: process.env.FIXTURE_MESSAGE };
});

serve(app, { hostname: process.env.HOST ?? '0.0.0.0', port: Number(process.env.PORT ?? 3000) });
