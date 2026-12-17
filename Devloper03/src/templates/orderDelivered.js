module.exports = function orderDelivered(order) {
  return `<h1>Your order was delivered</h1><p>Order reference: ${order.id}</p>`;
};
