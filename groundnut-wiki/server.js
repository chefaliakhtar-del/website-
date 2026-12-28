const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;
const DATA_DIR = path.join(ROOT, 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml'
};

function ensureDb() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify({ listings: [], inquiries: [] }, null, 2));
  }
}

function readDb() {
  ensureDb();
  return JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
}

function writeDb(data) {
  ensureDb();
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

function sendJson(res, status, payload) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(payload));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 1e6) reject(new Error('Payload too large'));
    });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (err) {
        reject(err);
      }
    });
  });
}

const server = http.createServer(async (req, res) => {
  const urlPath = req.url.split('?')[0];

  if (urlPath === '/api/health' && req.method === 'GET') {
    return sendJson(res, 200, { ok: true, service: 'GroundnutsHub Server' });
  }

  if (urlPath === '/api/listings' && req.method === 'GET') {
    const db = readDb();
    return sendJson(res, 200, { listings: db.listings });
  }

  if (urlPath === '/api/listings' && req.method === 'POST') {
    try {
      const item = await readBody(req);
      if (!item.company || !item.role || !item.kyc) {
        return sendJson(res, 400, { error: 'company, role, and kyc are required' });
      }
      const db = readDb();
      const record = {
        id: Date.now(),
        role: item.role,
        company: item.company,
        location: item.location || 'Verified Hub',
        variety: item.variety || 'Bold / Runner',
        grade: item.grade || 'Verified Lot',
        volume: item.volume || 'On Request',
        kyc: item.kyc,
        note: item.note || '',
        createdAt: new Date().toISOString()
      };
      db.listings.unshift(record);
      writeDb(db);
      return sendJson(res, 201, { listing: record });
    } catch (err) {
      return sendJson(res, 400, { error: err.message });
    }
  }

  if (urlPath === '/api/inquiries' && req.method === 'GET') {
    const db = readDb();
    return sendJson(res, 200, { inquiries: db.inquiries });
  }

  if (urlPath === '/api/inquiries' && req.method === 'POST') {
    try {
      const inquiry = await readBody(req);
      const db = readDb();
      const record = {
        id: Date.now(),
        ...inquiry,
        createdAt: new Date().toISOString()
      };
      db.inquiries.unshift(record);
      writeDb(db);
      return sendJson(res, 201, { inquiry: record });
    } catch (err) {
      return sendJson(res, 400, { error: err.message });
    }
  }

  // Serve static files
  const safePath = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
  const filePath = path.join(ROOT, safePath);
  if (!filePath.startsWith(ROOT) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    res.writeHead(404);
    return res.end('Not found');
  }

  const ext = path.extname(filePath);
  res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, () => {
  console.log(`GroundnutsHub server running at http://localhost:${PORT}`);
});
