import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/api/echo')({
  server: {
    handlers: {
      GET: ({ request }) => {
        const message = new URL(request.url).searchParams.get('message');
        if (!message) return Response.json({ error: 'Provide a message.' }, { status: 400 });
        return Response.json({ message, instance: process.env.FIXTURE_MESSAGE });
      },
    },
  },
});
