const test = require('node:test');
const assert = require('node:assert');
const http = require('http');
const { handle } = require('./server');

test('GET /users returns names and emails', async (t) => {
  const server = http.createServer(handle).listen(0);
  t.after(() => server.close());
  const response = await fetch(`http://localhost:${server.address().port}/users`, {
    headers: { 'X-Trace-Code': 'ZEBRA42' }
  });

  assert.strictEqual(response.status, 200);
  assert.deepStrictEqual(await response.json(), [
    { id: 1, name: 'Asha Rao', email: 'asha@example.com' },
    { id: 2, name: 'Vikram Shah', email: 'vikram@example.com' }
  ]);
});

for (const traceCode of [undefined, 'wrong']) {
  test(`GET /users rejects ${traceCode ? 'wrong' : 'missing'} trace header`, () => {
    const response = {
      writeHead(status) {
        assert.strictEqual(status, 400);
      },
      end(body) {
        assert.deepStrictEqual(JSON.parse(body), { error: 'missing or wrong trace header' });
      }
    };

    handle({ url: '/users', headers: { 'x-trace-code': traceCode } }, response);
  });
}
