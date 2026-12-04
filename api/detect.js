'use strict';

const { createHandler } = require('../server');

async function detect(req, res) {
  if (!req.url || !req.url.startsWith('/api/')) req.url = '/api/detect';
  const handler = createHandler();
  await handler(req, res);
}

detect.config = {
  api: {
    bodyParser: false
  }
};

module.exports = detect;
