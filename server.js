import { serve } from '@hono/node-server';
import { Hono } from 'hono';

const app = new Hono();
app.get('/health', ctx => ctx.json({ status: 'ok' }));
app.get('/api/echo', ctx => {
  const message = ctx.req.query('message');
  if (!message) return ctx.json({ error: 'Provide a message.' }, 400);
  return ctx.json({ message, instance: process.env.FIXTURE_MESSAGE });
});

serve({ fetch: app.fetch, hostname: process.env.HOST ?? '0.0.0.0', port: Number(process.env.PORT ?? 3000) });
