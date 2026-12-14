const test = require('node:test');
const assert = require('node:assert');
const http = require('http');
const { handle } = require('./server');

test('GET /users returns names and phone numbers', async () => {
  const s = http.createServer(handle).listen(0);
  const r = await fetch(`http://localhost:${s.address().port}/users`, { headers: { 'X-Trace-Code': 'ZEBRA42' } });
  const body = await r.json();
  s.close();
  assert.strictEqual(body[0].name, 'Asha Rao');
  assert.strictEqual(body[0].phone, '+91 98450 11122');
  assert.strictEqual(body[1].phone, '+91 98450 33344');
});
