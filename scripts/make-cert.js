'use strict';

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

function findOpenSsl() {
  const candidates = [
    'openssl',
    path.join(process.env.ProgramFiles || 'C:\\Program Files', 'Git', 'usr', 'bin', 'openssl.exe'),
    path.join(process.env.ProgramFiles || 'C:\\Program Files', 'Git', 'mingw64', 'bin', 'openssl.exe')
  ];
  for (const candidate of candidates) {
    const result = spawnSync(candidate, ['version'], { stdio: 'ignore', windowsHide: true });
    if (!result.error && result.status === 0) return candidate;
  }
  throw new Error('OpenSSL tidak ditemukan. Pasang Git for Windows atau OpenSSL, lalu coba lagi.');
}

function main() {
  const certDir = path.join(__dirname, '..', 'certs');
  fs.mkdirSync(certDir, { recursive: true });
  const ips = [];
  for (const entries of Object.values(os.networkInterfaces())) {
    for (const entry of entries || []) {
      if (entry.family === 'IPv4' && !entry.internal && !entry.address.startsWith('169.254.')) ips.push(entry.address);
    }
  }
  const san = ['DNS:localhost', 'IP:127.0.0.1', ...new Set(ips).values().map(ip => `IP:${ip}`)].join(',');
  const result = spawnSync(findOpenSsl(), [
    'req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-sha256', '-days', '825',
    '-keyout', path.join(certDir, 'key.pem'), '-out', path.join(certDir, 'cert.pem'),
    '-subj', '/CN=Pemburu Benda', '-addext', `subjectAltName=${san}`
  ], { stdio: 'inherit', windowsHide: true });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error('OpenSSL gagal membuat sertifikat.');
  console.log('Sertifikat lokal dibuat di certs/. Jalankan ulang npm start.');
}

try {
  main();
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
