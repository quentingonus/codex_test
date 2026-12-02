import { createServer } from 'node:http';
import { Mastra } from '@mastra/core';
import { createStep, createWorkflow } from '@mastra/core/workflows';
import { z } from 'zod';

const inputSchema = z.object({ message: z.string().trim().min(1).max(200) });
const outputSchema = z.object({ message: z.string(), instance: z.string() });
const echo = createStep({
  id: 'echo',
  inputSchema,
  outputSchema,
  execute: async ({ inputData }) => ({
    message: inputData.message,
    instance: process.env.FIXTURE_MESSAGE ?? 'DeployNest',
  }),
});
const workflow = createWorkflow({ id: 'echo', inputSchema, outputSchema }).then(echo).commit();
const mastra = new Mastra({ workflows: { echo: workflow }, logger: false });

createServer(async (request, response) => {
  const url = new URL(request.url, 'http://localhost');
  function json(status, body) {
    response.writeHead(status, { 'content-type': 'application/json' });
    response.end(JSON.stringify(body));
  }
  if (request.method !== 'GET') return json(405, { error: 'Use GET.' });
  if (url.pathname === '/health') return json(200, { status: 'ok' });
  if (url.pathname !== '/api/echo') return json(404, { error: 'Route not found.' });

  const input = inputSchema.safeParse({ message: url.searchParams.get('message') });
  if (!input.success) return json(400, { error: 'Provide a message of up to 200 characters.' });
  try {
    const run = await mastra.getWorkflow('echo').createRun();
    const result = await run.start({ inputData: input.data });
    if (result.status === 'success') return json(200, result.result);
  } catch (error) {
    console.error('Mastra fixture workflow failed', error);
  }
  return json(500, { error: 'The workflow did not complete.' });
}).listen(Number(process.env.PORT ?? 3000), process.env.HOST ?? '0.0.0.0');
