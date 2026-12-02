import type { Config } from '@stencil/core';

export const config: Config = {
  namespace: 'fixture',
  outputTargets: [{ type: 'www', serviceWorker: null, copy: [{ src: 'fixture.txt' }] }],
};
