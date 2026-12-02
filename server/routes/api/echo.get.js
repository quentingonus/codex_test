import { defineHandler } from 'nitro';

export default defineHandler(event => {
  const message = new URL(event.req.url).searchParams.get('message');
  if (!message) return Response.json({ error: 'Provide a message.' }, { status: 400 });
  return { message, instance: process.env.FIXTURE_MESSAGE };
});
