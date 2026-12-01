import Fastify from 'fastify';

const app = Fastify({ bodyLimit: 1024 });

app.get('/health', async () => ({ status: 'ok' }));

app.post('/api/echo', {
  schema: {
    body: {
      type: 'object',
      required: ['message'],
      properties: { message: { type: 'string', minLength: 1, maxLength: 80 } },
      additionalProperties: false,
    },
  },
}, async request => ({
  message: request.body.message,
  instance: process.env.FIXTURE_MESSAGE ?? 'DeployNest',
}));

await app.listen({
  port: Number(process.env.PORT ?? 3000),
  host: process.env.HOST ?? '0.0.0.0',
});
