module.exports = function orderShipped(order) {
  return `<h1>Your order has shipped</h1><p>Order reference: ${order.id}</p>`;
};
