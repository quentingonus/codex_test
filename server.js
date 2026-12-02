Bun.serve({
  hostname: process.env.HOST ?? '0.0.0.0',
  port: Number(process.env.PORT ?? 3000),
  fetch(request) {
    const url = new URL(request.url);
    if (request.method === 'GET' && url.pathname === '/health') {
      return Response.json({ status: 'ok' });
    }
    if (request.method === 'GET' && url.pathname === '/api/echo') {
      const message = url.searchParams.get('message');
      if (!message) return Response.json({ error: 'Provide a message.' }, { status: 400 });
      return Response.json({ message, instance: process.env.FIXTURE_MESSAGE });
    }
    return Response.json({ error: 'Page not found.' }, { status: 404 });
  },
});
