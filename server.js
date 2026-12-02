import { Elysia, status } from 'elysia';

new Elysia()
  .get('/health', () => ({ status: 'ok' }))
  .get('/api/echo', ({ query }) => {
    if (typeof query.message !== 'string' || !query.message) {
      return status(400, { error: 'Provide a message.' });
    }
    return { message: query.message, instance: process.env.FIXTURE_MESSAGE };
  })
  .listen({ hostname: process.env.HOST ?? '0.0.0.0', port: Number(process.env.PORT ?? 3000) });
