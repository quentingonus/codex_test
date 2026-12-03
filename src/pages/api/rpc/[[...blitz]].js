import { rpcHandler } from '@blitzjs/rpc';
import { api } from '../../../blitz-server';

export default api(rpcHandler({ logging: { verbose: false } }));
