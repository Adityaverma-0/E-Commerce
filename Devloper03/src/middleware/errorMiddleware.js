const ApiError = require('../utils/ApiError');

function notFoundHandler(req, res, next) {
  next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`));
}

function errorHandler(error, req, res, next) {
  if (res.headersSent) {
    return next(error);
  }

  const statusCode = Number.isInteger(error.statusCode) ? error.statusCode : 500;
  const message = statusCode === 500 ? 'Internal server error' : error.message;
  const response = { success: false, message };
  if (error.details) response.details = error.details;

  if (statusCode === 500) {
    console.error(error);
  }
  return res.status(statusCode).json(response);
}

module.exports = { notFoundHandler, errorHandler };
