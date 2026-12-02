export function get(request, response) {
  const message = new URL(request.url, 'http://localhost').searchParams.get('message');
  response.writeHead(message ? 200 : 400, { 'content-type': 'application/json' });
  response.end(JSON.stringify(message
    ? { message, instance: process.env.FIXTURE_MESSAGE }
    : { error: 'Provide a message.' }));
}
