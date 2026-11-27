const http = require('http');

const VERSION = '1.0';

function getMessage() {
  return `Halo DevOps! Versi ${VERSION}`;
}

const server = http.createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ status: 'ok' }));
  }
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end(getMessage());
});

if (require.main === module) {
  server.listen(3000, () => console.log('Server jalan di http://localhost:3000'));
}

module.exports = { getMessage, server };
