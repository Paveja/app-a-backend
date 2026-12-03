const test = require('node:test');
const assert = require('node:assert');
const http = require('http');
const { handle } = require('./server');

test('GET /users returns userId and names without the legacy id field', async () => {
  const s = http.createServer(handle).listen(0);
  const r = await fetch(`http://localhost:${s.address().port}/users`, { headers: { 'X-Trace-Code': 'ZEBRA42' } });
  const body = await r.json();
  s.close();
  assert.strictEqual(r.status, 200);
  assert.deepStrictEqual(body, [
    { userId: 1, name: 'Asha Rao' },
    { userId: 2, name: 'Vikram Shah' }
  ]);
});
