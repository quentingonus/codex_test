export const handler = async () => ({
  statusCode: 200,
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ fixture: 'redwood', message: process.env.FIXTURE_MESSAGE ?? 'local' }),
});
