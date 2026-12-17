const ApiError = require('../utils/ApiError');

function validateRequest(schema, property = 'body') {
  return function requestValidator(req, res, next) {
    const { error, value } = schema.validate(req[property], {
      abortEarly: false,
      stripUnknown: true
    });

    if (error) {
      return next(new ApiError(400, 'Request validation failed', error.details.map((item) => item.message)));
    }

    req[property] = value;
    return next();
  };
}

module.exports = validateRequest;
