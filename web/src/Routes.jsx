import { Route, Router } from '@redwoodjs/router';

export default function Routes() {
  return (
    <Router>
      <Route path="/" page={HomePage} name="home" />
      <Route path="/guide" page={GuidePage} name="guide" />
      <Route notfound page={NotFoundPage} />
    </Router>
  );
}
