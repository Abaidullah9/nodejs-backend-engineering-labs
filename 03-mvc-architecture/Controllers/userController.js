const users = require("../models/User");
const userservice = require("../services/userservices");
const getUsers = async (req, res) => {
  try {
    const allusers = await userservice.getUsers();
    res.status(200).json(allusers);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};
const getAdmins = async (req, res) => {
  try {
    const adminUser = await userservice.getAdmins();
    res.status(200).json(adminUser);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};
const getUserDetails = async (req, res) => {
  try {
    const name = req.query.name || "";
    const User = await userservice.getUserDetails(name);
    res.status(200).json(User);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};
const getSortedUsers = async (req, res) => {
  try {
    const sortedUser = await userservice.getSortedUsers();
    res.status(200).json(sortedUser);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};
const getUserPage = async (req, res) => {
  try {
    const { page = 1, limit = 2 } = req.query;

    const User = await userservice.getUserPage(Number(page), Number(limit));
    res.status(200).json(User);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};
const getUserCount = async (req, res) => {
  try {
    const totalUser = await userservice.getUserCount();
    res.status(200).json(totalUser);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};
const createUser = async (req, res) => {
  try {
    const existingUser = await users.findOne({ email: req.body.email });
    if (existingUser) {
      return res.status(409).json({ message: "Email already exists" });
    }

    const savedUser = await userservice.createUser(req.body);
    res.status(201).json(savedUser);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};
const updateUser = async (req, res) => {
  try {
    const updatedUser = await userservice.updateUser(req.params.email, req.body);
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
    const deletedUser = await userservice.deleteUser(req.params.email);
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
  getAdmins,
  getUserDetails,
  getSortedUsers,
  getUserPage,
  getUserCount,
  createUser,
  updateUser,
  deleteUser,
};
