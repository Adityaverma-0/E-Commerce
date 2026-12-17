# Orders and Payments API

Base URL: `http://localhost:5000/api`

Protected endpoints require `Authorization: Bearer <JWT>`. The auth token must be issued by the application's auth service and include `sub` (user ID), `email`, and `role` claims.

| Method | Endpoint | Access | Scaffold behavior |
|---|---|---|---|
| POST | `/orders/checkout` | Customer | Validates address/idempotency key; returns 501 pending checkout implementation |
| POST | `/orders` | Customer | Validates item IDs/quantities; returns 501 pending order implementation |
| GET | `/orders/my-orders` | Customer | Returns 501 pending query implementation |
| GET | `/orders/:id` | Customer | Returns 501 pending ownership-aware retrieval |
| GET | `/orders` | Admin | Returns 501 pending admin listing |
| PATCH | `/orders/:id/status` | Admin | Returns 501 pending status transitions |
| POST | `/orders/:id/cancel` | Customer | Returns 501 pending cancellation/refund policy |
| POST | `/payments/create-order` | Customer | Returns 501 pending Razorpay order creation |
| POST | `/payments/verify` | Customer | Validates Razorpay response shape; returns 501 pending verification |
| GET | `/payments/:id` | Customer | Returns 501 pending ownership-aware retrieval |
| POST | `/payments/webhook` | Razorpay | Requires valid raw-body HMAC; processing returns 501 |
| GET | `/health` | Public | Returns API process health |

Unimplemented business operations deliberately return HTTP 501. Validation, bearer-token verification, admin role checks, error handling, and webhook signature checking are active.
