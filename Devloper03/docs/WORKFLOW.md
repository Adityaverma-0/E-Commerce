# Order and payment workflow

1. The authenticated customer requests checkout with a delivery address and idempotency key.
2. Checkout should load the customer's cart and product records from the existing modules, re-check stock and database prices, and atomically reserve inventory.
3. Persist an order snapshot with integer paise amounts and `pending_payment` status.
4. Create a Razorpay order using the server-calculated total, persist the payment, and return the Razorpay order ID plus public key ID.
5. The frontend completes Razorpay Checkout and posts its order/payment/signature values to payment verification.
6. Verify payment signatures server-side; update payment/order states idempotently. Also process signed webhooks because browser callbacks are not authoritative.
7. Release reserved stock on payment failure or permitted cancellation. Apply refunds through Razorpay and track each refund separately.
8. Send order and payment email notifications only after persisted state transitions.

Inventory reservations, state transitions, payment/refund API calls, retries, and notification delivery are intentionally not implemented in this scaffold.
