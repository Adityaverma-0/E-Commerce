const request = require('supertest');
const jwt = require('jsonwebtoken');
const app = require('../src/app');

describe('checkout API scaffold', () => {
  beforeAll(() => {
    process.env.JWT_SECRET = 'test-secret';
  });

  it('requires authentication', async () => {
    const response = await request(app).post('/api/orders/checkout').send({});
    expect(response.status).toBe(401);
  });

  it('returns 501 for valid checkout until orchestration is implemented', async () => {
    const token = jwt.sign({ sub: '507f1f77bcf86cd799439011', role: 'customer' }, process.env.JWT_SECRET);
    const response = await request(app)
      .post('/api/orders/checkout')
      .set('Authorization', `Bearer ${token}`)
      .send({
        idempotencyKey: 'checkout-test-001',
        deliveryAddress: {
          fullName: 'Test Customer',
          phone: '1234567890',
          addressLine1: '1 Main Street',
          city: 'Test City',
          state: 'Test State',
          postalCode: '12345',
          country: 'IN'
        }
      });

    expect(response.status).toBe(501);
  });
});
