module.exports = function refundConfirmation(refund) {
  return `<h1>Refund processed</h1><p>Refund reference: ${refund.id}</p>`;
};
