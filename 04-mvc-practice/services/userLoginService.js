const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const userSignUp = require('../models/user');
const getUserLoginDetails = async (userData) => {
  try {
    const user = await userSignUp.findOne({ email: userData.email.toLowerCase() }).select('+password');

    if (!user) {
      return null;
    }

    const isPasswordValid = await bcrypt.compare(userData.password, user.password);

    if (!isPasswordValid) {
      return null;
    }

    const token = jwt.sign(
      { id: user._id, email: user.email, name: user.name },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' },
    );

    return {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
      token,
    };
  } catch (err) {
    throw new Error(err.message);
  }
};

module.exports = {
  getUserLoginDetails
};