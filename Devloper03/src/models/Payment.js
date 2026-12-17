const mongoose = require('mongoose');
const paymentStatus = require('../constants/paymentStatus');

const paymentSchema = new mongoose.Schema({
  orderId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'Order', index: true },
  userId: { type: mongoose.Schema.Types.ObjectId, required: true, index: true },
  amountPaise: { type: Number, required: true, min: 0 },
  currency: { type: String, required: true, default: 'INR', uppercase: true },
  status: { type: String, enum: Object.values(paymentStatus), default: paymentStatus.CREATED, index: true },
  razorpayOrderId: { type: String, sparse: true, unique: true },
  razorpayPaymentId: { type: String, sparse: true, unique: true },
  idempotencyKey: { type: String, required: true }
}, { timestamps: true });

paymentSchema.index({ userId: 1, idempotencyKey: 1 }, { unique: true });

module.exports = mongoose.models.Payment || mongoose.model('Payment', paymentSchema);
