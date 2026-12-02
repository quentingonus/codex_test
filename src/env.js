import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
  FIXTURE_MESSAGE: { schema: value => value ?? 'DeployNest' },
});
