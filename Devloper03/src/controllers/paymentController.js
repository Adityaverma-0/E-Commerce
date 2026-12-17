const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
const paymentService = require('../services/paymentService');

const createPaymentOrder = asyncHandler(async (req, res) => {
  const payment = await paymentService.createPaymentOrder(req.user, req.body);
  res.status(201).json(new ApiResponse(201, payment, 'Payment order created'));
});

const verifyPayment = asyncHandler(async (req, res) => {
  const payment = await paymentService.verifyPayment(req.user, req.body);
  res.status(200).json(new ApiResponse(200, payment, 'Payment verified'));
});

const getPayment = asyncHandler(async (req, res) => {
  const payment = await paymentService.getPayment(req.user, req.params.id);
  res.status(200).json(new ApiResponse(200, payment, 'Payment retrieved'));
});

module.exports = { createPaymentOrder, verifyPayment, getPayment };
