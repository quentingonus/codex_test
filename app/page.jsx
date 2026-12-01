import { connection } from 'next/server';

export default async function Home() {
  await connection();
  return <main><h1>App Router SSR</h1><p>{process.env.FIXTURE_MESSAGE ?? 'DeployNest'}</p></main>;
}
