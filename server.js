import Koa from 'koa';

const app = new Koa();
app.use(ctx => {
  if (ctx.method === 'GET' && ctx.path === '/health') {
    ctx.body = { status: 'ok' };
  } else if (ctx.method === 'GET' && ctx.path === '/api/echo') {
    const message = ctx.query.message;
    if (typeof message !== 'string' || !message) ctx.throw(400, 'Provide a message.');
    ctx.body = { message, instance: process.env.FIXTURE_MESSAGE };
  }
});

app.listen(Number(process.env.PORT ?? 3000), process.env.HOST ?? '0.0.0.0');
