const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
const ApiError = require('../utils/ApiError');
const verifySignature = require('../utils/verifySignature');
const paymentService = require('../services/paymentService');

const handleWebhook = asyncHandler(async (req, res) => {
  const signature = req.get('x-razorpay-signature');
  if (!process.env.RAZORPAY_WEBHOOK_SECRET) {
    throw new ApiError(503, 'Razorpay webhook secret is not configured');
  }
  if (!verifySignature(req.body, signature, process.env.RAZORPAY_WEBHOOK_SECRET)) {
    throw new ApiError(401, 'Invalid Razorpay webhook signature');
  }

  const result = await paymentService.handleWebhook(req.body, signature);
  res.status(200).json(new ApiResponse(200, result, 'Webhook processed'));
});

module.exports = { handleWebhook };
