const bcrypt = require('bcryptjs');
const userSignUp = require('../models/user');
const checkEmailExists = async (email) => {
  try {
    const existingUser = await userSignUp.findOne({ email: email.toLowerCase() });
    return existingUser ? true : false;
  } catch (err) {
    throw new Error(err.message);
  }
};
const getUsers = async () => {
  return await userSignUp.find();
};
const getUserDetails = async (email) => {
  try {
    const user = await userSignUp.findOne({ email: email.toLowerCase() });
    return user;
  }
  catch (err) {
    throw new Error(err.message);
  }
}


const createUser = async (userData) => {
  try {
    const normalizedEmail = userData.email.toLowerCase();
    const existingUser = await userSignUp.findOne({ email: normalizedEmail });
    if (existingUser) {
      throw new Error("Email already exists");
    }
    const hashedPassword = await bcrypt.hash(userData.password, 10);
    const newUser = {
      name: userData.name.trim(),
      email: normalizedEmail,
      password: hashedPassword

    }
    return await userSignUp.create(newUser);
  } catch (err) {
    throw new Error(err.message);
  }
};
const updateUser = async (email, userData) => {
  const updates = { ...userData };

  if (updates.name) {
    updates.name = updates.name.trim();
  }

  if (updates.email) {
    updates.email = updates.email.toLowerCase();
  }

  if (updates.password) {
    updates.password = await bcrypt.hash(updates.password, 10);
  }

  const updatedUser = await userSignUp.findOneAndUpdate({ email: email.toLowerCase() }, updates, { new: true, runValidators: true });
  return updatedUser;
};
const deleteUser = async (email) => {
  const deletedUser = await userSignUp.findOneAndDelete({ email: email.toLowerCase() });
  return deletedUser;
};
module.exports = {
  checkEmailExists,
  getUsers,
  getUserDetails,
  createUser,
  updateUser,
  deleteUser
};