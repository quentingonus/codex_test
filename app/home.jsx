import { useLoaderData } from 'react-router';

export function loader() {
  return { message: process.env.FIXTURE_MESSAGE };
}

export default function Home() {
  const { message } = useLoaderData();
  return <main><h1>React Router SSR fixture</h1><p>{message}</p></main>;
}
