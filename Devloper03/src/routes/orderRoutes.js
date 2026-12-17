const express = require('express');
const orderController = require('../controllers/orderController');
const { requireAuth } = require('../middleware/authMiddleware');
const { requireRole } = require('../middleware/roleMiddleware');
const validateRequest = require('../middleware/validateRequest');
const { createOrderSchema } = require('../validators/checkoutValidator');
const {
  orderIdParamsSchema,
  updateStatusSchema,
  cancelOrderSchema
} = require('../validators/orderValidator');

const router = express.Router();
router.post('/', requireAuth, validateRequest(createOrderSchema), orderController.createOrder);
router.get('/my-orders', requireAuth, orderController.listMyOrders);
router.get('/', requireAuth, requireRole('admin'), orderController.listOrders);
router.get('/:id', requireAuth, validateRequest(orderIdParamsSchema, 'params'), orderController.getOrder);
router.patch(
  '/:id/status',
  requireAuth,
  requireRole('admin'),
  validateRequest(orderIdParamsSchema, 'params'),
  validateRequest(updateStatusSchema),
  orderController.updateOrderStatus
);
router.post(
  '/:id/cancel',
  requireAuth,
  validateRequest(orderIdParamsSchema, 'params'),
  validateRequest(cancelOrderSchema),
  orderController.cancelOrder
);

module.exports = router;
