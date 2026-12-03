import { api } from '../../blitz-server';

export default api((_request, response) => response.status(200).json({ status: 'ok' }));
