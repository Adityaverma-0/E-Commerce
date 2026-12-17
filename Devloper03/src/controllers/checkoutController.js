const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
const checkoutService = require('../services/checkoutService');

const createCheckout = asyncHandler(async (req, res) => {
  const checkout = await checkoutService.createCheckout(req.user, req.body);
  res.status(201).json(new ApiResponse(201, checkout, 'Checkout created'));
});

module.exports = { createCheckout };
