const ApiError = require('../utils/ApiError');

async function sendOrderNotification(recipient, subject, html) {
  void recipient;
  void subject;
  void html;
  throw new ApiError(501, 'Order email notifications are not implemented yet');
}

module.exports = { sendOrderNotification };
