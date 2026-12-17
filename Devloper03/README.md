# Orders and Payments Backend

Scaffold for the e-commerce Orders and Payments REST API. It is designed to integrate with the application's existing authentication, product, and cart modules; it does not recreate them.

## Technology

Node.js (20.19+), Express, MongoDB/Mongoose, Razorpay SDK, Nodemailer, JWT, Node.js Crypto, Dotenv, Joi, Helmet, CORS, Jest, Supertest, and Nodemon. Source uses CommonJS JavaScript.

## Structure

```text
src/
  config/       MongoDB, Razorpay, and email configuration
  constants/    Order and payment states
  controllers/  Thin HTTP handlers
  middleware/   JWT auth, role checks, validation, and errors
  models/       Order, payment, and refund schemas
  routes/       Checkout, order, payment, and raw-body webhook routes
  services/     Business-operation boundaries
  templates/    Starter email templates
  utils/        API response/error, async, and signature helpers
  validators/   Joi request schemas
  app.js        Express middleware and route registration
  server.js     Optional database connection and HTTP startup
tests/          Jest/Supertest scaffold checks
docs/           API, workflow, and team integration contracts
postman/        Importable Postman collection
```

## Install and run

```sh
cd backend
npm install
cp .env.example .env
# Set the required environment variables described below.
npm run dev
```

`npm start` starts the production process. If `MONGO_URI` is supplied, the server connects to MongoDB before listening; without it, the API can start for health/scaffold checks and logs that it is database-disconnected. Production business operations need configured dependencies.

## Environment

Copy `.env.example` to `.env`. Set `PORT`, `NODE_ENV`, `MONGO_URI`, `JWT_SECRET`, Razorpay credentials/separate webhook secret, and email SMTP values. Configure `FRONTEND_URL` to the permitted browser origin. Never commit `.env` or use live Razorpay keys for development.

## API overview

All endpoints are under `/api`. See [docs/API.md](./docs/API.md) for access and current response behavior.

- `GET /health`
- `POST /orders/checkout`, `POST /orders`
- `GET /orders/my-orders`, `GET /orders/:id`, `GET /orders`
- `PATCH /orders/:id/status`, `POST /orders/:id/cancel`
- `POST /payments/create-order`, `POST /payments/verify`, `GET /payments/:id`
- `POST /payments/webhook`

Authenticated routes require a bearer JWT from the existing authentication service. Admin order routes require `role: "admin"`. Unimplemented business operations return 501; no fake order or payment success is returned.

## Razorpay test mode and Postman

Create Razorpay test credentials in the Razorpay dashboard and set `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, and a configured webhook secret in `.env`. Configure the Razorpay webhook URL as `https://<public-host>/api/payments/webhook` and subscribe to the payment/order events selected by the team. The webhook route verifies HMAC against the exact raw request bytes. A public HTTPS tunnel is needed for local webhook delivery.

Import `postman/Orders-Payments.postman_collection.json`, set `baseUrl`, and provide a JWT from the authentication module in `token`. The valid checkout and payment examples currently return 501 by design. Health should return 200.

## Integration requirements

See [docs/INTEGRATION.md](./docs/INTEGRATION.md) for contracts with the authentication, product, cart, and frontend teams. Prices and stock must be resolved from server-side records; all stored amounts are integer paise; card details must never be stored.

## Implemented and pending

**Implemented:** project setup, Express security middleware, health endpoint, optional Mongo connection, JWT validation, role guard, Joi schemas, centralized errors, Mongoose order/payment/refund schemas, raw-body webhook mounting and HMAC signature check, route/controller/service boundaries, and documentation/Postman scaffolding.

**Pending:** checkout/cart coordination, authoritative price/stock validation, atomic inventory reservation/release, order and payment persistence flows, Razorpay order creation and payment verification, webhook event processing/idempotency, ownership-aware reads, admin state transitions, cancellation/refund workflows, and email delivery. These operations intentionally return 501.

## Next development phase

Start with checkout: agree on the cart/product service contracts, implement a transactional checkout service that reads database prices and reserves stock, persist an idempotent order snapshot, then add focused tests for duplicate checkout requests and stock contention. Implement Razorpay order creation and payment verification after that foundation is in place.
