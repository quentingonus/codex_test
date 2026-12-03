import React from 'react';

export async function getServerData({ query }) {
  return { props: { message: query.message || 'Rendered on request' } };
}

export default function Home({ serverData }) {
  return <main><h1>Gatsby SSR fixture</h1><p>{serverData.message}</p><a href="/deferred/">Deferred page</a></main>;
}
