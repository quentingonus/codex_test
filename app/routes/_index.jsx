import { useLoaderData } from '@remix-run/react';

export function loader() {
  return { message: process.env.FIXTURE_MESSAGE };
}

export default function Home() {
  const { message } = useLoaderData();
  return <main><h1>Remix SSR fixture</h1><p>{message}</p></main>;
}
