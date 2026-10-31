import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
const html = await readFile(new URL('./index.html', import.meta.url));
const requests = new Map();
function json(response, status, body) {
  response.writeHead(status, { 'Content-Type': 'application/json' });
  response.end(JSON.stringify(body));
}
const server = http.createServer(async (request, response) => {
  const pathname = new URL(request.url, 'http://localhost').pathname;
  if (request.method === 'POST' && pathname === '/api/requests') {
    try {
      let body = '';
      for await (const chunk of request) {
        body += chunk;
        if (Buffer.byteLength(body) > 4096) {
          json(response, 413, { code: 'BODY_TOO_LARGE', message: 'Request body is too large.' });
          return;
        }
      }
      const data = JSON.parse(body);
      const title = typeof data?.title === 'string' ? data.title.trim() : '';
      if (!title || title.length > 80) {
        json(response, 400, { code: 'INVALID_TITLE', message: 'Title must contain 1 to 80 characters.' });
        return;
      }
      const record = { id: randomUUID(), title, status: 'submitted' };
      requests.set(record.id, record);
      json(response, 201, record);
    } catch {
      json(response, 400, { code: 'INVALID_JSON', message: 'A JSON object is required.' });
    }
    return;
  }
  if (request.method === 'GET' && pathname.startsWith('/api/requests/')) {
    const record = requests.get(pathname.slice('/api/requests/'.length));
    json(response, record ? 200 : 404, record || { code: 'NOT_FOUND', message: 'Request not found.' });
    return;
  }
  if (request.method !== 'GET' || !['/', '/index.html'].includes(pathname)) {
    json(response, 404, { code: 'NOT_FOUND', message: 'Resource not found.' });
    return;
  }
  response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  response.end(html);
});
server.listen(4173, '127.0.0.1');
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => server.close());
