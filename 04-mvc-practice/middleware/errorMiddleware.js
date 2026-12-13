const createError = (msg, code) => Object.assign(new Error(msg), { statusCode: code });


const notFound = (req, res, next) => {
  next(createError(`Route not found: ${req.originalUrl}`, 404));
};

const errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;

  if (err.name === 'CastError') {
    error = createError(`Invalid ${err.path}: ${err.value}`, 400);
  }

  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || 'field';
    error = createError(`${field} already exists`, 409);
  }

  if (err.name === 'ValidationError') {
    error = createError(Object.values(err.errors).map((item) => item.message).join(', '), 400);
  }

  if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    error = createError('Invalid or expired token', 401);
  }

  res.status(error.statusCode || 500).json({
    message: error.message || 'Internal server error',
  });
};

module.exports = {
  notFound,
  errorHandler,
};