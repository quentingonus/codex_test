import { execFileSync, spawnSync } from 'node:child_process';
import { copyFile, mkdtemp, readFile, rm } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { brotliDecompressSync } from 'node:zlib';
import chromium from '@sparticuz/chromium';

const workDirectory = await mkdtemp('.scully-build-');
try {
  const generatedConfig = join(workDirectory, 'config.cjs');
  await copyFile('scully.config.cjs', generatedConfig);

  const archive = new URL('../../bin/al2023.tar.br', import.meta.resolve('@sparticuz/chromium'));
  execFileSync('tar', ['-x', '-C', workDirectory], {
    input: brotliDecompressSync(await readFile(archive)),
  });

  const executablePath = await chromium.executablePath();
  const result = spawnSync(process.execPath, [
    'node_modules/@scullyio/scully/src/scully.js', '--configFile', generatedConfig,
  ], {
    stdio: 'inherit',
    env: {
      ...process.env,
      LD_LIBRARY_PATH: [resolve(workDirectory, 'lib'), process.env.LD_LIBRARY_PATH].filter(Boolean).join(':'),
      SCULLY_CHROMIUM: executablePath,
      SCULLY_CHROMIUM_ARGS: JSON.stringify(chromium.args),
    },
  });
  if (result.error) throw result.error;
  process.exitCode = result.status ?? 1;
} finally {
  await rm(workDirectory, { recursive: true, force: true });
}
