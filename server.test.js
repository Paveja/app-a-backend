const test = require('node:test');
const assert = require('node:assert');
const http = require('http');
const { handle } = require('./server');

test('GET / returns a hello world message', async () => {
  const server = http.createServer(handle).listen(0);
  const response = await fetch(`http://localhost:${server.address().port}/`);
  const body = await response.json();
  server.close();

  assert.strictEqual(response.status, 200);
  assert.strictEqual(body.message, 'Hello, world!');
});

test('GET /users returns names', async () => {
  const s = http.createServer(handle).listen(0);
  const r = await fetch(`http://localhost:${s.address().port}/users`, { headers: { 'X-Trace-Code': 'ZEBRA42' } });
  const body = await r.json();
  s.close();
  assert.strictEqual(body[0].name, 'Asha Rao');
});
