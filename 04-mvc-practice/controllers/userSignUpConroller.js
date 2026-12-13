const jwt = require('jsonwebtoken');
const userSignUpService = require("../services/userSignUpService");
const createError = (msg, code) => Object.assign(new Error(msg), { statusCode: code });
const getUsers = async (req, res, next) => {
  try {
    const allusers = await userSignUpService.getUsers();
    res.status(200).json(allusers);
  } catch (error) {
    next(error);
  }
};

const getUserDetails = async (req, res, next) => {
  try {
    const user = await userSignUpService.getUserDetails(req.params.email);

    if (!user) {
      throw createError('User not found', 404);
    }

    return res.status(200).json({
      name: user.name,
      email: user.email,
    });
  } catch (error) {
    next(error);
  }
};

const createUser = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      throw createError('Name, email and password are required', 400);
    }

    const existingUser = await userSignUpService.checkEmailExists(email);
    if (existingUser) {
      throw createError('Email already exists', 409);
    }

    const savedUser = await userSignUpService.createUser(req.body);
    res.status(201).json({
      id: savedUser._id,
      name: savedUser.name,
      email: savedUser.email,
      token: jwt.sign(
        { id: savedUser._id, email: savedUser.email, name: savedUser.name },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || '7d' },
      ),
    });
  } catch (error) {
    next(error);
  }
};

const updateUser = async (req, res, next) => {
  try {
    const updatedUser = await userSignUpService.updateUser(req.params.email, req.body);

    if (!updatedUser) {
      throw createError('User not found', 404);
    }

    res.status(200).json({
      id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
    });
  } catch (error) {
    next(error);
  }
};

const deleteUser = async (req, res, next) => {
  try {
    const deletedUser = await userSignUpService.deleteUser(req.params.email);

    if (!deletedUser) {
      throw createError('User not found', 404);
    }

    res.status(200).json({ message: 'User deleted successfully' });
  } catch (error) {
    next(error);
  }
};
module.exports = {
  getUsers,
  getUserDetails,
  createUser,
  updateUser,
  deleteUser,
};
