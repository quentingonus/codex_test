import { gSSP } from '../blitz-server';

export const getServerSideProps = gSSP(async () => ({
  props: { message: process.env.FIXTURE_MESSAGE ?? 'DeployNest' },
}));

export default function Home({ message }) {
  return <main><h1>Blitz SSR fixture</h1><p>{message}</p></main>;
}
