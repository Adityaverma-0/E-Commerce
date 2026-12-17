const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
const orderService = require('../services/orderService');

const createOrder = asyncHandler(async (req, res) => {
  const order = await orderService.createOrder(req.user, req.body);
  res.status(201).json(new ApiResponse(201, order, 'Order created'));
});

const listMyOrders = asyncHandler(async (req, res) => {
  const orders = await orderService.listMyOrders(req.user, req.query);
  res.status(200).json(new ApiResponse(200, orders, 'Orders retrieved'));
});

const getOrder = asyncHandler(async (req, res) => {
  const order = await orderService.getOrder(req.user, req.params.id);
  res.status(200).json(new ApiResponse(200, order, 'Order retrieved'));
});

const listOrders = asyncHandler(async (req, res) => {
  const orders = await orderService.listOrders(req.query);
  res.status(200).json(new ApiResponse(200, orders, 'Orders retrieved'));
});

const updateOrderStatus = asyncHandler(async (req, res) => {
  const order = await orderService.updateOrderStatus(req.params.id, req.body.status);
  res.status(200).json(new ApiResponse(200, order, 'Order status updated'));
});

const cancelOrder = asyncHandler(async (req, res) => {
  const order = await orderService.cancelOrder(req.user, req.params.id, req.body.reason);
  res.status(200).json(new ApiResponse(200, order, 'Order cancelled'));
});

module.exports = { createOrder, listMyOrders, getOrder, listOrders, updateOrderStatus, cancelOrder };
