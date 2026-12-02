import { json } from '@remix-run/node';

export function loader({ request }) {
  const message = new URL(request.url).searchParams.get('message');
  if (!message) return json({ error: 'Provide a message.' }, { status: 400 });
  return json({ message, instance: process.env.FIXTURE_MESSAGE });
}
