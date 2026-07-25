// Servidor de desarrollo LOCAL: sirve los archivos estáticos y emula
// POST /api/crear-preferencia (que en producción corre como función serverless
// en Vercel, ver api/crear-preferencia.js).
//
// Uso:
//   1. Copiar .env.example a .env y completar MP_ACCESS_TOKEN
//   2. node dev-server.js
//   3. Abrir http://localhost:3000
const http = require('http');
const fs = require('fs');
const path = require('path');

function cargarEnv() {
  const envPath = path.join(__dirname, '.env');
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, 'utf8').split('\n')) {
    const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)\s*$/);
    if (match && !process.env[match[1]]) {
      process.env[match[1]] = match[2].trim();
    }
  }
}
cargarEnv();

const crearPreferencia = require('./api/crear-preferencia.js');

const PORT = process.env.PORT || 3000;
const MIME = {
  '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml',
  '.json': 'application/json', '.txt': 'text/plain',
};

function leerBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', (chunk) => { data += chunk; });
    req.on('end', () => {
      try { resolve(data ? JSON.parse(data) : {}); }
      catch { reject(new Error('JSON inválido')); }
    });
    req.on('error', reject);
  });
}

function envolverRes(res) {
  res.status = (code) => { res.statusCode = code; return res; };
  res.json = (obj) => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(obj)); };
  return res;
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (url.pathname === '/api/crear-preferencia') {
    try {
      req.body = req.method === 'POST' ? await leerBody(req) : {};
    } catch {
      envolverRes(res).status(400).json({ error: 'JSON inválido' });
      return;
    }
    return crearPreferencia(req, envolverRes(res));
  }

  const filePath = path.join(__dirname, url.pathname === '/' ? 'index.html' : url.pathname);
  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404);
      return res.end('No encontrado');
    }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(filePath)] || 'application/octet-stream' });
    res.end(content);
  });
});

server.listen(PORT, () => console.log(`🌐 Servidor local en http://localhost:${PORT}`));
