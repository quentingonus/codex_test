export function GET(request) {
  const headers = request.headers;
  const host = (headers.get('x-forwarded-host') ?? headers.get('host'))?.split(':')[0];
  const failedCutover = host === 'next-rollback-fixture.apps.deploynest.site';
  return Response.json({ router: 'app', rollout: failedCutover ? 'intentional failure' : 'healthy' },
    { status: failedCutover ? 503 : 200 });
}
