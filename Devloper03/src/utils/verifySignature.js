const crypto = require('crypto');

function verifySignature(payload, signature, secret) {
  if (!Buffer.isBuffer(payload) || typeof signature !== 'string' || !secret) {
    return false;
  }

  const expected = crypto.createHmac('sha256', secret).update(payload).digest();
  let received;
  try {
    received = Buffer.from(signature, 'hex');
  } catch {
    return false;
  }

  return received.length === expected.length && crypto.timingSafeEqual(received, expected);
}

module.exports = verifySignature;
