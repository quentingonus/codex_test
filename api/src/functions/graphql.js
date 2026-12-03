import { timingSafeEqual } from 'node:crypto';
import { env } from 'node:process';

import { createLogger } from '@redwoodjs/api/logger';
import { createGraphQLHandler } from '@redwoodjs/graphql-server';
import directives from 'src/directives/**/*.{js,ts}';
import sdls from 'src/graphql/**/*.sdl.{js,ts}';
import services from 'src/services/**/*.{js,ts}';

const graphql = createGraphQLHandler({
  loggerConfig: { logger: createLogger({}), options: {} },
  directives,
  sdls,
  services,
});

export const handler = (event, context) => {
  const token = env.FIXTURE_PROBE_TOKEN;
  const authorization = Buffer.from(event.headers?.authorization ?? '');
  const expected = Buffer.from(`Bearer ${token ?? ''}`);
  if (!token || authorization.length !== expected.length || !timingSafeEqual(authorization, expected)) {
    return { statusCode: 401, body: 'Unauthorized' };
  }
  return graphql(event, context);
};
