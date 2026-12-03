import { Link, routes } from '@redwoodjs/router';

export default function HomePage() {
  return <main><h1>Redwood fixture</h1><Link to={routes.guide()}>Guide</Link></main>;
}
