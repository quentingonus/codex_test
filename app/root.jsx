import { Outlet, Scripts } from 'react-router';

export function Layout({ children }) {
  return <html lang="en"><head><title>React Router SPA fixture</title></head><body>{children}<Scripts /></body></html>;
}

export function HydrateFallback() {
  return <h1>React Router SPA fixture</h1>;
}

export default function App() {
  return <Outlet />;
}
