import { createLogger } from '@redwoodjs/api/logger';
import { createGraphQLHandler } from '@redwoodjs/graphql-server';
import directives from 'src/directives/**/*.{js,ts}';
import sdls from 'src/graphql/**/*.sdl.{js,ts}';
import services from 'src/services/**/*.{js,ts}';

export const handler = createGraphQLHandler({
  loggerConfig: { logger: createLogger({}), options: {} },
  directives,
  sdls,
  services,
});
