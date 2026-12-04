'use strict';

const assert = require('node:assert/strict');
const http = require('node:http');
const test = require('node:test');
const { createHandler, extractLabels } = require('../server');

test('parser menyaring label COCO dan memilih confidence tertinggi', () => {
  const result = extractLabels({
    data: [
      { laptop: { bbox: [0, 0, 1, 1], conf_score: 0.55 } },
      { label: 'laptop', confidence: 0.93 },
      { cup: { score: 0.4 } },
      { label: 'not-a-coco-label', confidence: 1 },
      { person: { conf_score: 0.8 } }
    ]
  });
  assert.deepEqual(result, [
    { label: 'laptop', confidence: 0.93 },
    { label: 'cup', confidence: 0.4 },
    { label: 'person', confidence: 0.8 }
  ]);
});

test('health tanpa key tidak membuka konfigurasi rahasia', async (t) => {
  const server = http.createServer(createHandler({ apiKey: '' }));
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(() => server.close());
  const response = await fetch(`http://127.0.0.1:${server.address().port}/api/health`);
  const body = await response.json();
  assert.equal(response.status, 503);
  assert.equal(body.code, 'CONFIG_MISSING');
  assert.equal(body.configured, false);
  assert.equal(JSON.stringify(body).includes('secret'), false);
});

test('upload deteksi tanpa key ditolak sebelum layanan luar dipanggil', async (t) => {
  let upstreamCalled = false;
  const server = http.createServer(createHandler({
    apiKey: '',
    fetchImpl: async () => { upstreamCalled = true; throw new Error('should not run'); }
  }));
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(() => server.close());
  const response = await fetch(`http://127.0.0.1:${server.address().port}/api/detect`, {
    method: 'POST',
    headers: { 'Content-Type': 'image/jpeg' },
    body: Buffer.from([1, 2, 3])
  });
  assert.equal(response.status, 503);
  assert.equal((await response.json()).code, 'CONFIG_MISSING');
  assert.equal(upstreamCalled, false);
});

test('respons tidak berbentuk dari upstream menghasilkan error, bukan label kosong', async (t) => {
  const server = http.createServer(createHandler({
    apiKey: 'test-key',
    fetchImpl: async () => new Response(JSON.stringify({ message: 'unexpected' }), { status: 200 })
  }));
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(() => server.close());
  const response = await fetch(`http://127.0.0.1:${server.address().port}/api/detect`, {
    method: 'POST',
    headers: { 'Content-Type': 'image/jpeg' },
    body: Buffer.from([1, 2, 3])
  });
  assert.equal(response.status, 502);
  assert.equal((await response.json()).code, 'INVALID_RESPONSE');
});

test('pemeriksaan kamera lokal berbagi file halaman mulai', async (t) => {
  const server = http.createServer(createHandler({ apiKey: '' }));
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(() => server.close());
  const response = await fetch(`http://127.0.0.1:${server.address().port}/`);
  assert.equal(response.status, 200);
  assert.match(await response.text(), /Pemburu Benda/);
});

test('fungsi Vercel health, detect, dan share berjalan sesuai kontrak', async (t) => {
  const health = require('../api/health');
  const detect = require('../api/detect');
  const share = require('../api/share');
  const prevKey = process.env.APILOGY_API_KEY;
  process.env.APILOGY_API_KEY = '';
  t.after(() => {
    if (prevKey === undefined) delete process.env.APILOGY_API_KEY;
    else process.env.APILOGY_API_KEY = prevKey;
  });

  const server = http.createServer((req, res) => {
    if (req.url.startsWith('/api/health')) return health(req, res);
    if (req.url.startsWith('/api/detect')) return detect(req, res);
    if (req.url.startsWith('/api/share')) return share(req, res);
    res.writeHead(404).end();
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(() => server.close());
  const base = `http://127.0.0.1:${server.address().port}`;

  const healthRes = await fetch(`${base}/api/health`);
  assert.equal(healthRes.status, 503);
  assert.equal((await healthRes.json()).code, 'CONFIG_MISSING');

  const detectRes = await fetch(`${base}/api/detect`, {
    method: 'POST',
    headers: { 'Content-Type': 'image/jpeg' },
    body: Buffer.from([1, 2, 3])
  });
  assert.equal(detectRes.status, 503);
  assert.equal((await detectRes.json()).code, 'CONFIG_MISSING');

  const shareRes = await fetch(`${base}/api/share`, {
    headers: { 'x-forwarded-host': 'demo.vercel.app', 'x-forwarded-proto': 'https' }
  });
  assert.equal(shareRes.status, 200);
  assert.deepEqual(await shareRes.json(), { urls: ['https://demo.vercel.app/'], available: true });
});
