export default function echo(input) {
  return { message: String(input?.message ?? ''), instance: process.env.FIXTURE_MESSAGE ?? 'DeployNest' };
}
