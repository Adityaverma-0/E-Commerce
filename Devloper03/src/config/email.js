const nodemailer = require('nodemailer');

function getEmailTransport() {
  const { EMAIL_HOST, EMAIL_PORT, EMAIL_USER, EMAIL_PASS } = process.env;
  if (!EMAIL_HOST || !EMAIL_USER || !EMAIL_PASS) {
    const error = new Error('Email transport is not configured');
    error.statusCode = 503;
    throw error;
  }

  return nodemailer.createTransport({
    host: EMAIL_HOST,
    port: Number(EMAIL_PORT || 587),
    secure: Number(EMAIL_PORT || 587) === 465,
    auth: { user: EMAIL_USER, pass: EMAIL_PASS }
  });
}

module.exports = { getEmailTransport };
