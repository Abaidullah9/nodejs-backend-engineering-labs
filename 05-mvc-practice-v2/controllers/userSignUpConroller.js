const userSignUp = require("../models/userSignUp");
const userSignUpService = require("../services/userSignUpService");
const getUsers = async (req, res) => {
  try {
    const allusers = await userSignUpService.getUsers();
    res.status(200).json(allusers);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

const getUserDetails = async (req, res) => {
  try {
    const user = await userSignUp
      .find({
        email: req.params.email,
      })
      .select("name email");
    return res.status(200).json(user);
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};
const createUser = async (req, res) => {
  try {
    const existingUser = await userSignUpService.checkEmailExists(
      req.body.email,
    );
    if (existingUser) {
      return res.status(409).json({ message: "Email already exists" });
    }

    const savedUser = await userSignUpService.createUser(req.body);
    res.status(201).json(savedUser);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};
const updateUser = async (req, res) => {
  try {
    const updatedUser = await userSignUpService.updateUser(
      req.params.email,
      req.body,
    );
    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json(updatedUser);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};
const deleteUser = async (req, res) => {
  try {
    const deletedUser = await userSignUpService.deleteUser(req.params.email);
    if (!deletedUser) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};
module.exports = {
  getUsers,
  getUserDetails,
  createUser,
  updateUser,
  deleteUser,
};
