const test = require('node:test');
const assert = require('node:assert');
const http = require('http');
const { handle } = require('./server');

test('GET /users returns fullName without the legacy name field', async (t) => {
  const server = http.createServer(handle).listen(0);
  t.after(() => server.close());
  const response = await fetch(`http://localhost:${server.address().port}/users`, {
    headers: { 'X-Trace-Code': 'ZEBRA42' }
  });

  assert.strictEqual(response.status, 200);
  assert.deepStrictEqual(await response.json(), [
    { id: 1, fullName: 'Asha Rao' },
    { id: 2, fullName: 'Vikram Shah' }
  ]);
});
