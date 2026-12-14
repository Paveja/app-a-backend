const http = require('http');
const users = [
  { id: 1, name: 'Asha Rao', phone: '+91 98450 11122' },
  { id: 2, name: 'Vikram Shah', phone: '+91 98450 33344' },
];

function handle(req, res) {
  const send = (code, body) => {
    res.writeHead(code, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(body));
  };
  if (req.url !== '/users') return send(404, { error: 'not found' });
  if (req.headers['x-trace-code'] !== 'ZEBRA42') return send(400, { error: 'missing or wrong trace header' });
  send(200, users);
}

if (require.main === module) http.createServer(handle).listen(process.env.PORT || 3001);
module.exports = { handle };
