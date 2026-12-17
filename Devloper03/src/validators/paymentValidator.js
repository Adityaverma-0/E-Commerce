const Joi = require('joi');

const createPaymentOrderSchema = Joi.object({
  orderId: Joi.string().hex().length(24).required(),
  idempotencyKey: Joi.string().trim().min(8).max(128).required()
}).required();

const verifyPaymentSchema = Joi.object({
  razorpay_order_id: Joi.string().trim().required(),
  razorpay_payment_id: Joi.string().trim().required(),
  razorpay_signature: Joi.string().hex().length(64).required()
}).required();

const paymentIdParamsSchema = Joi.object({
  id: Joi.string().hex().length(24).required()
});

module.exports = {
  createPaymentOrderSchema,
  verifyPaymentSchema,
  paymentIdParamsSchema
};
