const http = require('http');

const PORT = process.env.PORT || 3000;

function send(res, status, contentType, body, extraHeaders = {}) {
  res.writeHead(status, {
    'Content-Type': `${contentType}; charset=utf-8`,
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store',
    ...extraHeaders,
  });
  res.end(body);
}

const server = http.createServer((req, res) => {
  // Split off the query string so "/about?x=1" still matches "/about"
  const path = req.url.split('?')[0];

  if (req.method === 'GET' && path === '/') {
    return send(res, 200, 'text/plain', 'Hello! Welcome to the Node.js HTTP server.');
  }

  if (req.method === 'GET' && path === '/about') {
    const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><title>About</title></head>
<body>
  <h1>About</h1>
  <p>A server built with the built-in Node.js http module.</p>
</body>
</html>`;
    return send(res, 200, 'text/html', html, {
      'Cache-Control': 'public, max-age=3600',
      'X-Powered-By': 'Node.js',
      'X-Assignment': '3',
    });
  }

  if (req.method === 'GET' && path === '/info') {
    const info = {
      server: {
        nodeVersion: process.version,
        platform: process.platform,
        uptimeSeconds: Math.round(process.uptime()),
      },
      request: {
        method: req.method,
        url: req.url,
        httpVersion: req.httpVersion,
        headers: req.headers,
      },
    };
    return send(res, 200, 'application/json', JSON.stringify(info, null, 2));
  }

  const error = { error: 'Not Found', message: `No route for ${req.method} ${path}` };
  send(res, 404, 'application/json', JSON.stringify(error));
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
