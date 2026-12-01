export function GET() {
  return Response.json({ router: 'app', message: process.env.FIXTURE_MESSAGE ?? 'DeployNest' });
}
