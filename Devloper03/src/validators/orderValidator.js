const Joi = require('joi');

const orderIdParamsSchema = Joi.object({
  id: Joi.string().hex().length(24).required()
});

const updateStatusSchema = Joi.object({
  status: Joi.string().valid('processing', 'shipped', 'delivered', 'cancelled').required()
}).required();

const cancelOrderSchema = Joi.object({
  reason: Joi.string().trim().max(500).allow('')
}).required();

module.exports = { orderIdParamsSchema, updateStatusSchema, cancelOrderSchema };
