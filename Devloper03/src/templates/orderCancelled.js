module.exports = function orderCancelled(order) {
  return `<h1>Your order was cancelled</h1><p>Order reference: ${order.id}</p>`;
};
