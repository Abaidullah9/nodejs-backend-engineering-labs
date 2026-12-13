const jwt = require('jsonwebtoken');
const createError = (msg, code) => Object.assign(new Error(msg), { statusCode: code });

const protect = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next(createError('Not authorized, token missing', 401));
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    return next();
  } catch (error) {
    return next(createError('Not authorized, token invalid', 401));
  }
};

module.exports = protect;