const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const { once } = require('node:events');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const port = 34000 + Math.floor(Math.random() * 20000);
const base = `http://127.0.0.1:${port}`;
let server;

before(async () => {
  server = spawn(process.execPath, [path.join(__dirname, '..', 'server.js')], {
    env: { ...process.env, PORT: String(port) },
    stdio: ['ignore', 'pipe', 'pipe']
  });
  await Promise.race([
    once(server.stdout, 'data'),
    once(server, 'error').then(([error]) => Promise.reject(error))
  ]);
});

after(() => {
  if (server && server.exitCode === null) server.kill('SIGTERM');
});

test('serves the playable game with safe response headers', async () => {
  const response = await fetch(base);
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /text\/html/);
  assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
  const html = await response.text();
  assert.match(html, /id="game"/);
  assert.match(html, /START DRIVING/);
});

test('game client contains both languages and the complete driving loop', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  const client = html.match(/<script>([\s\S]*?)<\/script>/);
  assert.ok(client, 'inline game client should exist');
  assert.doesNotThrow(() => new vm.Script(client[1]));
  for (const feature of ['function step(', 'function finish(', 'function drawScene(', 'function togglePause(', "fr:{", 'const route=']) {
    assert.ok(client[1].includes(feature), `expected gameplay feature: ${feature}`);
  }
});

test('unknown paths return 404 rather than exposing arbitrary files', async () => {
  const response = await fetch(`${base}/not-a-real-file`);
  assert.equal(response.status, 404);
  assert.equal(await response.text(), 'Not found');
});
