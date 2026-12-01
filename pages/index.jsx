export function getServerSideProps() {
  return { props: { message: process.env.FIXTURE_MESSAGE ?? 'DeployNest' } };
}

export default function Home({ message }) {
  return <main><h1>Pages Router SSR</h1><p>{message}</p></main>;
}
