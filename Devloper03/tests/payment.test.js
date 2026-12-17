const crypto = require('crypto');
const request = require('supertest');
const jwt = require('jsonwebtoken');
const app = require('../src/app');

describe('payments API scaffold', () => {
  beforeAll(() => {
    process.env.JWT_SECRET = 'test-secret';
    process.env.RAZORPAY_WEBHOOK_SECRET = 'webhook-test-secret';
  });

  it('returns 501 after validating a payment verification request', async () => {
    const token = jwt.sign({ sub: '507f1f77bcf86cd799439011', role: 'customer' }, process.env.JWT_SECRET);
    const response = await request(app)
      .post('/api/payments/verify')
      .set('Authorization', `Bearer ${token}`)
      .send({
        razorpay_order_id: 'order_test',
        razorpay_payment_id: 'pay_test',
        razorpay_signature: 'a'.repeat(64)
      });

    expect(response.status).toBe(501);
  });

  it('serves the health check without external service configuration', async () => {
    const response = await request(app).get('/api/health');
    expect(response.status).toBe(200);
    expect(response.body.data.status).toBe('ok');
  });

  it('validates the webhook signature against raw request bytes', async () => {
    const payload = JSON.stringify({ event: 'payment.captured' });
    const signature = crypto
      .createHmac('sha256', process.env.RAZORPAY_WEBHOOK_SECRET)
      .update(payload)
      .digest('hex');
    const response = await request(app)
      .post('/api/payments/webhook')
      .set('Content-Type', 'application/json')
      .set('x-razorpay-signature', signature)
      .send(payload);

    expect(response.status).toBe(501);
  });
});
