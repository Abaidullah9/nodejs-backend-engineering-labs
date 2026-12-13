const { error } = require("node:console");
const users = require("../models/User");
const getUsers = async (req, res) => {
  try {
    const allusers = await users.find();
    res.json(allusers);
  } catch (err) {
    res.json({
      message: err.message,
    });
  }
};
const getAdmins = async (req, res) => {
  const adminUser = await users.find({
    role: "Admin",
  });
  res.json(adminUser);
};
const getUserDetails = async (req, res) => {
  const User = await users
    .find({
      name: {
        $regex: req.query.name,
        $options: "i",
      },
    })
    .select("name age email");
  res.json(User);
};
const getSortedUsers = async (req, res) => {
  const sortedUser = await users.find().sort({
    age: -1,
  });
  res.json(sortedUser);
};
const getUserPage = async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 2;

  const User = await users
    .find()
    .skip((page - 1) * limit)
    .limit(limit);
  res.json(User);
};
const getUserCount = async (req, res) => {
  const totalUser = await users.countDocuments();
  res.json(totalUser);
};
module.exports = {
    getUsers,
    getAdmins,
    getUserDetails,
    getSortedUsers,
    getUserPage,
    getUserCount
};