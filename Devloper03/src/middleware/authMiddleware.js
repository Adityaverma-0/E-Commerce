const jwt = require('jsonwebtoken');
const ApiError = require('../utils/ApiError');

function requireAuth(req, res, next) {
  const authorization = req.get('authorization');
  const [scheme, token] = authorization ? authorization.split(' ') : [];
  if (scheme !== 'Bearer' || !token) {
    return next(new ApiError(401, 'A bearer token is required'));
  }

  if (!process.env.JWT_SECRET) {
    return next(new ApiError(503, 'Authentication is not configured'));
  }

  try {
    const claims = jwt.verify(token, process.env.JWT_SECRET);
    if (!claims.sub) {
      return next(new ApiError(401, 'Token does not identify a user'));
    }

    req.user = {
      id: claims.sub,
      email: claims.email,
      role: claims.role
    };
    return next();
  } catch {
    return next(new ApiError(401, 'Invalid or expired token'));
  }
}

module.exports = { requireAuth };
