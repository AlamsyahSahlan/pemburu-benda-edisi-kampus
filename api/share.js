'use strict';

module.exports = function share(req, res) {
  const rawHost = req.headers['x-forwarded-host'] || req.headers.host || '';
  const host = String(rawHost).split(',')[0].trim();
  const rawProto = req.headers['x-forwarded-proto'] || 'https';
  const proto = String(rawProto).split(',')[0].trim() || 'https';
  const body = host
    ? { urls: [`${proto}://${host}/`], available: true }
    : { urls: [], available: false, reason: 'NO_LAN_ADDRESS' };
  res.writeHead(200, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff'
  });
  res.end(JSON.stringify(body));
};
