const ApiError = require('../utils/ApiError');

async function createPaymentOrder(user, input) {
  void user;
  void input;
  throw new ApiError(501, 'Payment order creation is not implemented yet');
}

async function verifyPayment(user, input) {
  void user;
  void input;
  throw new ApiError(501, 'Payment verification is not implemented yet');
}

async function getPayment(user, paymentId) {
  void user;
  void paymentId;
  throw new ApiError(501, 'Payment retrieval is not implemented yet');
}

async function handleWebhook(payload, signature) {
  void payload;
  void signature;
  throw new ApiError(501, 'Razorpay webhook processing is not implemented yet');
}

module.exports = { createPaymentOrder, verifyPayment, getPayment, handleWebhook };
