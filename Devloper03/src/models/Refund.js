const mongoose = require('mongoose');

const refundSchema = new mongoose.Schema({
  paymentId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'Payment', index: true },
  orderId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'Order', index: true },
  amountPaise: { type: Number, required: true, min: 1 },
  status: {
    type: String,
    enum: ['pending', 'processed', 'failed'],
    default: 'pending',
    index: true
  },
  razorpayRefundId: { type: String, sparse: true, unique: true },
  idempotencyKey: { type: String, required: true }
}, { timestamps: true });

refundSchema.index({ paymentId: 1, idempotencyKey: 1 }, { unique: true });

module.exports = mongoose.models.Refund || mongoose.model('Refund', refundSchema);
