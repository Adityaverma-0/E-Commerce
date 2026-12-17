const request = require('supertest');
const jwt = require('jsonwebtoken');
const app = require('../src/app');

describe('orders API scaffold', () => {
  beforeAll(() => {
    process.env.JWT_SECRET = 'test-secret';
  });

  it('protects customer order history', async () => {
    const response = await request(app).get('/api/orders/my-orders');
    expect(response.status).toBe(401);
  });

  it('restricts admin order listing to admin roles', async () => {
    const token = jwt.sign({ sub: '507f1f77bcf86cd799439011', role: 'customer' }, process.env.JWT_SECRET);
    const response = await request(app)
      .get('/api/orders')
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(403);
  });
});
