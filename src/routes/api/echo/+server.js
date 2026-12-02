import { FIXTURE_MESSAGE } from '$app/env/private';

export function GET({ url }) {
  const message = url.searchParams.get('message');
  if (!message) return Response.json({ error: 'Provide a message.' }, { status: 400 });
  return Response.json({ message, instance: FIXTURE_MESSAGE });
}
