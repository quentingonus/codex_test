import { env } from 'node:process';

export default function health(_request, response) {
  response.json({ status: 'ok', message: env.FIXTURE_MESSAGE ?? 'local' });
}
