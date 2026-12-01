export default function health(_req, res) {
  res.status(200).json({ router: 'pages', message: process.env.FIXTURE_MESSAGE ?? 'DeployNest' });
}
