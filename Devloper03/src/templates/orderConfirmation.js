module.exports = function orderConfirmation(order) {
  return `<h1>Order confirmed</h1><p>Order reference: ${order.id}</p>`;
};
