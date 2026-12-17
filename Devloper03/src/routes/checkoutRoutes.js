const express = require('express');
const checkoutController = require('../controllers/checkoutController');
const { requireAuth } = require('../middleware/authMiddleware');
const validateRequest = require('../middleware/validateRequest');
const { checkoutSchema } = require('../validators/checkoutValidator');

const router = express.Router();
router.post('/', requireAuth, validateRequest(checkoutSchema), checkoutController.createCheckout);

module.exports = router;
