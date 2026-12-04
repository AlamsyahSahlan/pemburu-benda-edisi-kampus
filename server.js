'use strict';

const fs = require('node:fs');
const http = require('node:http');
const https = require('node:https');
const os = require('node:os');
const path = require('node:path');

const MAX_UPLOAD = 8 * 1024 * 1024;
const UPSTREAM_URL = 'https://telkom-ai-dag.api.apilogy.id/Object_Detection/0.0.2/images/detect_objects';
const COCO = new Set([
  'person', 'bicycle', 'car', 'motorcycle', 'airplane', 'bus', 'train', 'truck', 'boat',
  'traffic light', 'fire hydrant', 'stop sign', 'parking meter', 'bench', 'bird', 'cat',
  'dog', 'horse', 'sheep', 'cow', 'elephant', 'bear', 'zebra', 'giraffe', 'backpack',
  'umbrella', 'handbag', 'tie', 'suitcase', 'frisbee', 'skis', 'snowboard', 'sports ball',
  'kite', 'baseball bat', 'baseball glove', 'skateboard', 'surfboard', 'tennis racket',
  'bottle', 'wine glass', 'cup', 'fork', 'knife', 'spoon', 'bowl', 'banana', 'apple',
  'sandwich', 'orange', 'broccoli', 'carrot', 'hot dog', 'pizza', 'donut', 'cake', 'chair',
  'couch', 'potted plant', 'bed', 'dining table', 'toilet', 'tv', 'laptop', 'mouse',
  'remote', 'keyboard', 'cell phone', 'microwave', 'oven', 'toaster', 'sink',
  'refrigerator', 'book', 'clock', 'vase', 'scissors', 'teddy bear', 'hair drier',
  'toothbrush'
]);
const LABEL_FIELDS = ['label', 'name', 'class', 'class_name', 'object', 'category'];
const CONF_FIELDS = ['conf_score', 'confidence', 'score', 'conf', 'probability', 'prob'];
const PUBLIC_DIR = path.join(__dirname, 'public');
const MIME = new Map([
  ['.html', 'text/html; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.css', 'text/css; charset=utf-8'],
  ['.png', 'image/png'],
  ['.svg', 'image/svg+xml']
]);

function sendJson(res, status, body, extraHeaders = {}) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    ...extraHeaders
  });
  res.end(JSON.stringify(body));
}

function readConf(value) {
  if (!value || typeof value !== 'object') return null;
  for (const key of CONF_FIELDS) {
    const number = Number(value[key]);
    if (value[key] !== undefined && value[key] !== null && value[key] !== '' &&
      Number.isFinite(number) && number >= 0 && number <= 1) return number;
  }
  return null;
}

function extractLabels(input) {
  const found = new Map();
  const visited = new WeakSet();
  function add(label, confidence) {
    const normalized = String(label).trim().toLowerCase();
    if (!COCO.has(normalized)) return;
    const previous = found.get(normalized);
    if (!found.has(normalized) || (confidence !== null && (previous === null || confidence > previous))) {
      found.set(normalized, confidence);
    }
  }
  function walk(node) {
    if (typeof node === 'string') {
      add(node, null);
      return;
    }
    if (!node || typeof node !== 'object' || visited.has(node)) return;
    visited.add(node);
    if (Array.isArray(node)) {
      node.forEach(walk);
      return;
    }
    for (const field of LABEL_FIELDS) {
      if (typeof node[field] === 'string') add(node[field], readConf(node));
    }
    for (const [key, value] of Object.entries(node)) {
      if (COCO.has(key.toLowerCase())) add(key, readConf(value));
      walk(value);
    }
  }
  walk(input);
  return [...found].map(([label, confidence]) => ({ label, confidence }));
}

function responseIsSupported(body) {
  if (!body || typeof body !== 'object') return false;
  if (Array.isArray(body)) return true;
  if (['data', 'detections', 'objects', 'results', 'predictions'].some((key) => key in body)) return true;
  return LABEL_FIELDS.some((key) => key in body) || Object.keys(body).some((key) => COCO.has(key.toLowerCase()));
}

function retryAfterMs(value) {
  if (!value) return 2000;
  const seconds = Number(value);
  if (Number.isFinite(seconds)) return Math.max(0, seconds * 1000);
  const date = Date.parse(value);
  return Number.isNaN(date) ? 2000 : Math.max(0, date - Date.now());
}

function lanAddresses() {
  const addresses = [];
  for (const list of Object.values(os.networkInterfaces())) {
    for (const entry of list || []) {
      if (entry.family !== 'IPv4' || entry.internal) continue;
      if (entry.address.startsWith('169.254.') || entry.address === '0.0.0.0') continue;
      addresses.push(entry.address);
    }
  }
  return [...new Set(addresses)].sort();
}

async function readBody(req) {
  if (Buffer.isBuffer(req.body)) {
    if (req.body.length > MAX_UPLOAD) {
      const error = new Error('Foto terlalu besar');
      error.status = 413;
      throw error;
    }
    return req.body;
  }
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    let tooLarge = false;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_UPLOAD) {
        tooLarge = true;
        chunks.length = 0;
      } else if (!tooLarge) {
        chunks.push(chunk);
      }
    });
    req.on('end', () => {
      if (tooLarge) {
        const error = new Error('Foto terlalu besar');
        error.status = 413;
        reject(error);
      } else {
        resolve(Buffer.concat(chunks));
      }
    });
    req.on('error', reject);
  });
}

function createHandler(options = {}) {
  const apiKey = options.apiKey ?? process.env.APILOGY_API_KEY ?? '';
  const detectUrl = options.detectUrl ?? process.env.OBJECT_DETECTION_URL ?? UPSTREAM_URL;
  const confThreshold = options.confThreshold ?? process.env.CONF_THRES ?? '0.45';
  const httpsPort = Number(options.httpsPort ?? process.env.HTTPS_PORT ?? 3443);
  const isHttpsReady = options.isHttpsReady ?? (() => false);
  const fetchImpl = options.fetchImpl ?? fetch;

  async function handleDetect(req, res) {
    if (!apiKey.trim()) {
      sendJson(res, 503, {
        code: 'CONFIG_MISSING',
        error: 'APILOGY_API_KEY belum diisi di file .env',
        retryable: false
      });
      return;
    }
    let image;
    try {
      image = await readBody(req);
    } catch (error) {
      if (error.status === 413) sendJson(res, 413, { code: 'FILE_TOO_LARGE', error: error.message, retryable: false });
      else sendJson(res, 400, { code: 'INVALID_UPLOAD', error: 'Foto tidak dapat dibaca', retryable: false });
      return;
    }
    if (!image.length) {
      sendJson(res, 400, { code: 'EMPTY_UPLOAD', error: 'Foto kosong', retryable: false });
      return;
    }
    const started = Date.now();
    try {
      const form = new FormData();
      form.append('file', new Blob([image], { type: 'image/jpeg' }), 'photo.jpg');
      const url = new URL(detectUrl);
      url.searchParams.set('conf_thres', confThreshold);
      const upstream = await fetchImpl(url, {
        method: 'POST',
        headers: { 'x-api-key': apiKey, Accept: 'application/json' },
        body: form,
        signal: AbortSignal.timeout(20000)
      });
      if (!upstream.ok) {
        if (upstream.status === 401 || upstream.status === 403) {
          sendJson(res, 502, {
            code: 'AUTH_FAILED',
            error: 'API key ditolak. Cek APILOGY_API_KEY dan pastikan sudah subscribe Object Detection.',
            retryable: false
          });
        } else if (upstream.status === 429) {
          sendJson(res, 429, {
            code: 'RATE_LIMIT',
            error: 'Terlalu banyak foto, tunggu sebentar ya.',
            retryable: true,
            retryAfterMs: retryAfterMs(upstream.headers.get('retry-after'))
          });
        } else if (upstream.status >= 500) {
          sendJson(res, 502, { code: 'UPSTREAM_ERROR', error: 'Layanan AI sedang bermasalah, coba lagi ya.', retryable: true, retryAfterMs: 2000 });
        } else {
          sendJson(res, 502, { code: 'UPSTREAM_REJECTED', error: 'Layanan AI menolak foto. Coba lagi ya.', retryable: false });
        }
        return;
      }
      let raw;
      try {
        raw = await upstream.json();
      } catch {
        sendJson(res, 502, { code: 'INVALID_RESPONSE', error: 'Jawaban AI tidak dapat dibaca. Coba lagi.', retryable: false });
        return;
      }
      if (!responseIsSupported(raw)) {
        sendJson(res, 502, { code: 'INVALID_RESPONSE', error: 'Format jawaban AI tidak didukung. Coba lagi.', retryable: false });
        return;
      }
      sendJson(res, 200, { labels: extractLabels(raw), ms: Date.now() - started, raw });
    } catch (error) {
      if (error.name === 'TimeoutError' || error.name === 'AbortError') {
        sendJson(res, 504, { code: 'DETECT_TIMEOUT', error: 'AI terlalu lama menjawab, coba lagi', retryable: true, retryAfterMs: 2000 });
      } else if (error.name === 'TypeError' && (error.message.includes('fetch') || error.cause)) {
        sendJson(res, 502, { code: 'NETWORK_ERROR', error: 'Koneksi ke layanan AI gagal, periksa internet lalu coba lagi.', retryable: true, retryAfterMs: 2000 });
      } else {
        console.error('Kesalahan internal saat memeriksa gambar:', error.message);
        sendJson(res, 500, { code: 'INTERNAL_ERROR', error: 'Terjadi kesalahan internal. Coba lagi ya.', retryable: false });
      }
    }
  }

  return async function handler(req, res) {
    let pathname;
    try {
      pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    } catch {
      sendJson(res, 400, { error: 'Alamat tidak valid' });
      return;
    }
    if (pathname === '/api/health' && req.method === 'GET') {
      if (!apiKey.trim()) {
        sendJson(res, 503, {
          provider: 'apilogy',
          configured: false,
          code: 'CONFIG_MISSING',
          error: 'APILOGY_API_KEY belum diisi di file .env',
          retryable: false
        });
      } else {
        sendJson(res, 200, { provider: 'apilogy', configured: true });
      }
      return;
    }
    if (pathname === '/api/share' && req.method === 'GET') {
      if (process.env.VERCEL) {
        const rawHost = req.headers['x-forwarded-host'] || req.headers.host || '';
        const host = String(rawHost).split(',')[0].trim();
        const rawProto = req.headers['x-forwarded-proto'] || 'https';
        const proto = String(rawProto).split(',')[0].trim() || 'https';
        sendJson(res, 200, host
          ? { urls: [`${proto}://${host}/`], available: true }
          : { urls: [], available: false, reason: 'NO_LAN_ADDRESS' });
        return;
      }
      if (!isHttpsReady()) {
        sendJson(res, 200, { urls: [], available: false, reason: 'HTTPS_NOT_READY' });
        return;
      }
      const urls = lanAddresses().map((address) => `https://${address}:${httpsPort}/`);
      sendJson(res, 200, urls.length
        ? { urls, available: true }
        : { urls: [], available: false, reason: 'NO_LAN_ADDRESS' });
      return;
    }
    if (pathname === '/api/detect') {
      if (req.method !== 'POST') {
        sendJson(res, 405, { code: 'METHOD_NOT_ALLOWED', error: 'Metode tidak didukung' }, { Allow: 'POST' });
        return;
      }
      await handleDetect(req, res);
      return;
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      sendJson(res, 405, { error: 'Metode tidak didukung' }, { Allow: 'GET, HEAD' });
      return;
    }
    const relative = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
    const file = path.resolve(PUBLIC_DIR, relative);
    const rel = path.relative(PUBLIC_DIR, file);
    if (rel.startsWith('..') || path.isAbsolute(rel)) {
      sendJson(res, 403, { error: 'Akses ditolak' });
      return;
    }
    fs.stat(file, (error, stats) => {
      if (error || !stats.isFile()) {
        sendJson(res, 404, { error: 'Halaman tidak ditemukan' });
        return;
      }
      res.writeHead(200, {
        'Content-Type': MIME.get(path.extname(file)) || 'application/octet-stream',
        'Content-Length': stats.size,
        'Cache-Control': 'no-cache',
        'X-Content-Type-Options': 'nosniff'
      });
      if (req.method === 'HEAD') res.end();
      else fs.createReadStream(file).pipe(res);
    });
  };
}

function start() {
  if (typeof process.loadEnvFile === 'function') {
    try {
      process.loadEnvFile(path.join(__dirname, '.env'));
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }
  }
  const port = Number(process.env.PORT || 3000);
  const httpsPort = Number(process.env.HTTPS_PORT || 3443);
  let httpsReady = false;
  const handler = createHandler({ httpsPort, isHttpsReady: () => httpsReady });
  http.createServer(handler).listen(port, '0.0.0.0', () => {
    console.log(`💻 Laptop: http://localhost:${port}`);
  });
  const keyFile = path.join(__dirname, 'certs', 'key.pem');
  const certFile = path.join(__dirname, 'certs', 'cert.pem');
  if (fs.existsSync(keyFile) && fs.existsSync(certFile)) {
    try {
      const secureServer = https.createServer({
        key: fs.readFileSync(keyFile),
        cert: fs.readFileSync(certFile)
      }, handler);
      secureServer.listen(httpsPort, '0.0.0.0', () => {
        httpsReady = true;
        const addresses = lanAddresses();
        if (addresses.length) addresses.forEach((address) => console.log(`📱 HP: https://${address}:${httpsPort}/`));
        else console.log('HTTPS aktif, tetapi alamat jaringan lokal belum ditemukan.');
      });
      secureServer.on('error', (error) => {
        console.error(`HTTPS tidak dapat dijalankan: ${error.message}`);
      });
    } catch (error) {
      console.error(`Sertifikat HTTPS tidak dapat dibaca: ${error.message}`);
    }
  } else {
    console.log('HTTPS belum aktif. Jalankan npm run cert lalu mulai ulang server untuk memakai kamera HP.');
  }
}

if (require.main === module) start();

const defaultHandler = (req, res) => createHandler()(req, res);
Object.assign(defaultHandler, { COCO, createHandler, extractLabels, lanAddresses, readConf });
module.exports = defaultHandler;
