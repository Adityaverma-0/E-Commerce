const Joi = require('joi');

const objectId = Joi.string().hex().length(24);
const deliveryAddress = Joi.object({
  fullName: Joi.string().trim().min(1).max(120).required(),
  phone: Joi.string().trim().min(7).max(20).required(),
  addressLine1: Joi.string().trim().min(1).max(200).required(),
  addressLine2: Joi.string().trim().max(200).allow(''),
  city: Joi.string().trim().min(1).max(100).required(),
  state: Joi.string().trim().min(1).max(100).required(),
  postalCode: Joi.string().trim().min(3).max(20).required(),
  country: Joi.string().trim().min(2).max(100).required()
}).required();

const checkoutSchema = Joi.object({
  deliveryAddress,
  idempotencyKey: Joi.string().trim().min(8).max(128).required()
}).required();

const createOrderSchema = Joi.object({
  items: Joi.array().items(Joi.object({
    productId: objectId.required(),
    quantity: Joi.number().integer().min(1).max(1000).required()
  }).required()).min(1).required(),
  deliveryAddress,
  idempotencyKey: Joi.string().trim().min(8).max(128).required()
}).required();

module.exports = { checkoutSchema, createOrderSchema };
