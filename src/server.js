import { join } from 'path';
import polka from 'polka';
import sirv from 'sirv';
import { middleware } from '@sapper/server';

polka()
  .use(sirv(join(__dirname, '..', 'static')), middleware())
  .listen(Number(process.env.PORT ?? 3000), process.env.HOST ?? '0.0.0.0');
