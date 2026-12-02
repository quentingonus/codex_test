import { env } from '$env/dynamic/private';

export function load() {
  return { message: env.FIXTURE_MESSAGE };
}
