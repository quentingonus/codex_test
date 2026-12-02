import { Outlet, Scripts } from '@remix-run/react';

export default function Root() {
  return (
    <html lang="en">
      <head><meta charSet="utf-8" /><title>Remix SSR fixture</title></head>
      <body><Outlet /><Scripts /></body>
    </html>
  );
}
