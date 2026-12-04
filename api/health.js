'use strict';

const { createHandler } = require('../server');

module.exports = async function health(req, res) {
  if (!req.url || !req.url.startsWith('/api/')) req.url = '/api/health';
  const handler = createHandler();
  await handler(req, res);
};
