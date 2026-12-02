import { env } from '$env/dynamic/private';

export function GET({ url }) {
  const message = url.searchParams.get('message');
  if (!message) return Response.json({ error: 'Provide a message.' }, { status: 400 });
  return Response.json({ message, instance: env.FIXTURE_MESSAGE });
}
