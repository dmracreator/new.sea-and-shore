import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const port = 20000 + Math.floor(Math.random() * 20000);
const temp = await mkdtemp(join(tmpdir(), 'sea-and-shore-agent-'));
const dataFile = join(temp, 'leads.json');
const newsFeed = `data:text/xml;base64,${Buffer.from('<rss><channel><item><title>Port update</title><link>https://example.com/port-update</link></item></channel></rss>').toString('base64')}`;
const server = spawn(process.execPath, ['server.mjs'], {
  env: { ...process.env, PORT: String(port), LEADS_FILE: dataFile, NEWS_FEED_URLS: newsFeed, RESEND_API_KEY: '' },
  stdio: 'ignore'
});

async function waitForServer() {
  for (let attempt = 0; attempt < 30; attempt += 1) {
    try { if ((await fetch(`http://127.0.0.1:${port}/health`)).ok) return; } catch { /* server is still starting */ }
    await new Promise(resolve => setTimeout(resolve, 50));
  }
  throw new Error('Test server did not start.');
}
async function submit(path, payload, ip) {
  return fetch(`http://127.0.0.1:${port}${path}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-forwarded-for': ip },
    body: JSON.stringify(payload)
  });
}

try {
  await waitForServer();
  const news = await fetch(`http://127.0.0.1:${port}/api/news`);
  assert.equal(news.status, 200);
  assert.deepEqual((await news.json()).items, [{ title: 'Port update', url: 'https://example.com/port-update' }]);
  const valid = { name: 'Test Lead', email: 'test@example.com', details: { origin: 'Rotterdam' } };
  assert.equal((await submit('/api/quote', valid, '203.0.113.10')).status, 201);
  assert.equal(JSON.parse(await readFile(dataFile, 'utf8')).length, 1);

  assert.equal((await submit('/api/contact', { ...valid, email: 'bot@example.com', website: 'https://spam.example' }, '203.0.113.11')).status, 201);
  assert.equal(JSON.parse(await readFile(dataFile, 'utf8')).length, 1);

  for (let number = 0; number < 3; number += 1) assert.equal((await submit('/api/quote', { ...valid, email: 'repeat@example.com' }, `203.0.113.${20 + number}`)).status, 201);
  assert.equal((await submit('/api/quote', { ...valid, email: 'repeat@example.com' }, '203.0.113.30')).status, 429);

  for (let number = 0; number < 10; number += 1) assert.equal((await submit('/api/contact', { ...valid, email: `person${number}@example.com` }, '203.0.113.40')).status, 201);
  assert.equal((await submit('/api/contact', { ...valid, email: 'too-many@example.com' }, '203.0.113.40')).status, 429);
  console.log('lead-agent spam-protection checks passed');
} finally {
  server.kill();
  await rm(temp, { recursive: true, force: true });
}
