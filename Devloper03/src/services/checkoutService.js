const ApiError = require('../utils/ApiError');

async function createCheckout(user, checkoutInput) {
  void user;
  void checkoutInput;
  throw new ApiError(501, 'Checkout orchestration is not implemented yet');
}

module.exports = { createCheckout };
