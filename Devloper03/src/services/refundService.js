const ApiError = require('../utils/ApiError');

async function createRefund(paymentId, amountPaise, idempotencyKey) {
  void paymentId;
  void amountPaise;
  void idempotencyKey;
  throw new ApiError(501, 'Refund processing is not implemented yet');
}

module.exports = { createRefund };
