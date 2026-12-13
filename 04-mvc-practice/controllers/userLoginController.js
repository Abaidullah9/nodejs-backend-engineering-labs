const userLoginService = require('../services/userLoginService');
const createError = (msg, code) => Object.assign(new Error(msg), { statusCode: code });

const getUserLoginDetails = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      throw createError('Email and password are required', 400);
    }

    const user = await userLoginService.getUserLoginDetails(req.body);

    if (!user) {
      throw createError('Invalid email or password', 401);
    }

    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getUserLoginDetails,
};