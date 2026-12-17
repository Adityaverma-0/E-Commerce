module.exports = function paymentSuccess(payment) {
  return `<h1>Payment received</h1><p>Payment reference: ${payment.id}</p>`;
};
