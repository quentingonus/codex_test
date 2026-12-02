import type { XmcpConfig } from 'xmcp';

export default {
  http: { host: '0.0.0.0', maxSubscriptions: 0 },
  paths: { prompts: false, resources: false, skills: false },
} satisfies XmcpConfig;
