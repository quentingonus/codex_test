import { createFileRoute } from '@tanstack/react-router';
import { createServerFn } from '@tanstack/react-start';

const readMessage = createServerFn({ method: 'GET' }).handler(() => process.env.FIXTURE_MESSAGE);

export const Route = createFileRoute('/')({
  loader: () => readMessage(),
  component: Home,
});

function Home() {
  const message = Route.useLoaderData();
  return <main><h1>TanStack Start Lovable fixture</h1><p>{message}</p></main>;
}
