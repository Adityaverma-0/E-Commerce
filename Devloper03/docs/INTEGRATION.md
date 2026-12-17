# Team integration contracts

## Authentication

The existing authentication module should issue a signed JWT accepted by `JWT_SECRET`. Include `sub` as the MongoDB user ID and include `email` and `role`. The orders module verifies tokens but does not issue them or create users.

## Product and cart modules

- Product records must expose a stable product ID, authoritative database price, currency, and available stock.
- Cart integration must expose product IDs and positive integer quantities for the authenticated user.
- The order service must read prices and stock from trusted server-side records; frontend prices are never accepted.
- The order item snapshot stores product ID, product name, quantity, and unit price in paise.
- The product team should provide atomic stock-reserve and stock-release operations or a shared MongoDB transaction contract.

## Delivery address and frontend

The frontend supplies delivery contact/address fields to checkout. The server validates and snapshots the address. It should submit an idempotency key per checkout attempt. Once payment creation is implemented, frontend checkout uses Razorpay's public key and server-created Razorpay order; frontend callback data must be sent to `/payments/verify` but is not trusted until server verification.

## Admin order management

Admin JWTs must carry `role: "admin"`. Admin listing and status routes enforce this role. The team should agree on allowed status transitions and shipping/tracking metadata before implementing them.

## Persistence, retries, and events

Use the shared MongoDB deployment and compatible `mongoose` models/connection. Order, payment, webhook, and refund writes need idempotent handling; use persisted unique keys/provider IDs and reconcile asynchronous Razorpay events. Never store card data.
