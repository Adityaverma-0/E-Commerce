const ApiError = require('../utils/ApiError');

async function createOrder(user, orderInput) {
  void user;
  void orderInput;
  throw new ApiError(501, 'Order creation is not implemented yet');
}

async function listMyOrders(user, query) {
  void user;
  void query;
  throw new ApiError(501, 'Customer order listing is not implemented yet');
}

async function getOrder(user, orderId) {
  void user;
  void orderId;
  throw new ApiError(501, 'Order retrieval is not implemented yet');
}

async function listOrders(query) {
  void query;
  throw new ApiError(501, 'Order administration is not implemented yet');
}

async function updateOrderStatus(orderId, status) {
  void orderId;
  void status;
  throw new ApiError(501, 'Order status management is not implemented yet');
}

async function cancelOrder(user, orderId, reason) {
  void user;
  void orderId;
  void reason;
  throw new ApiError(501, 'Order cancellation is not implemented yet');
}

module.exports = {
  createOrder,
  listMyOrders,
  getOrder,
  listOrders,
  updateOrderStatus,
  cancelOrder
};
