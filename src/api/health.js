export default function health(_request, response) {
  response.json({ status: 'ok', message: process.env.FIXTURE_MESSAGE ?? 'local' });
}
