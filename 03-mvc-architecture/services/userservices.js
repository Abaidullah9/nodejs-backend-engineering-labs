const users = require("../models/User");

const getUsers = async () => {
  return await users.find();
};

const getAdmins = async () => {
  const adminUser = await users.find({
    role: "Admin",
  });
  return adminUser;
};

const getUserDetails = async (name) => {
  const User = await users
    .find({
      name: {
        $regex: name,
        $options: "i",
      },
    })
    .select("name age email");
  return User;
};

const getSortedUsers = async () => {
  const sortedUser = await users.find().sort({
    age: -1,
  });
  return sortedUser;
};

const getUserPage = async (page, limit) => {
  const User = await users
    .find()
    .skip((page - 1) * limit)
    .limit(limit);
  return User;
};

const getUserCount = async () => {
  const totalUser = await users.countDocuments();
  return totalUser; 
};
const createUser = async (userData) => {
  return await users.create(userData);
};
const updateUser = async (email, userData) => {
        const updatedUser = await users.findOneAndUpdate({ email }, userData, { new: true });
        return updatedUser;
};
const deleteUser = async (email) => {
    const deletedUser = await users.findOneAndDelete({ email });
    return deletedUser;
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
  deleteUser
};
