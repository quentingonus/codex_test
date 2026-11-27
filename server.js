import express from 'express';

const app = express();
app.disable('x-powered-by');

const frontend = process.env.DEMO_WEB_ORIGIN;
const service = process.env.DEMO_LABEL;
const configured = Boolean(frontend && service && process.env.DEMO_RUNTIME_TOKEN);

app.get('/health', (_req, res) => {
  res.sendStatus(configured ? 200 : 503);
});

app.get('/api/status', (req, res) => {
  res.vary('Origin');
  res.set('Cache-Control', 'no-store');
  if (frontend && req.get('Origin') === frontend) res.set('Access-Control-Allow-Origin', frontend);
  if (!configured) { res.status(503).json({ error: 'API configuration is incomplete.' }); return; }
  res.json({ status: 'ready', service, runtimeSecretConfigured: true });
});

app.listen(Number(process.env.PORT ?? 3000), '0.0.0.0');
