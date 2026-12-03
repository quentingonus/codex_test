import { timingSafeEqual } from 'node:crypto';
import { env } from 'node:process';

import { createLogger } from '@redwoodjs/api/logger';
import { createGraphQLHandler } from '@redwoodjs/graphql-server';
import directives from 'src/directives/**/*.{js,ts}';
import sdls from 'src/graphql/**/*.sdl.{js,ts}';
import services from 'src/services/**/*.{js,ts}';

const probeAuth = {
  onRequest({ request, endResponse, fetchAPI }) {
    const token = env.FIXTURE_PROBE_TOKEN;
    const authorization = Buffer.from(request.headers.get('authorization') ?? '');
    const expected = Buffer.from(`Bearer ${token ?? ''}`);
    if (!token || authorization.length !== expected.length || !timingSafeEqual(authorization, expected)) {
      endResponse(new fetchAPI.Response('Unauthorized', { status: 401 }));
    }
  },
};

export const handler = createGraphQLHandler({
  loggerConfig: { logger: createLogger({}), options: {} },
  directives,
  sdls,
  services,
  extraPlugins: [probeAuth],
});
