const express = require('express');
const paymentController = require('../controllers/paymentController');
const { requireAuth } = require('../middleware/authMiddleware');
const validateRequest = require('../middleware/validateRequest');
const {
  createPaymentOrderSchema,
  verifyPaymentSchema,
  paymentIdParamsSchema
} = require('../validators/paymentValidator');

const router = express.Router();
router.post('/create-order', requireAuth, validateRequest(createPaymentOrderSchema), paymentController.createPaymentOrder);
router.post('/verify', requireAuth, validateRequest(verifyPaymentSchema), paymentController.verifyPayment);
router.get('/:id', requireAuth, validateRequest(paymentIdParamsSchema, 'params'), paymentController.getPayment);

module.exports = router;
