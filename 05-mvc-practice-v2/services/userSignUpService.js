const userSignUp = require("../models/userSignUp");
const checkEmailExists = async (email) => {
  try {
    const existingUser = await userSignUp.findOne({ email: email });
    return existingUser ? true : false;
  } catch (err) {
    throw new Error(err.message);
  }
};
const getUsers = async () => {
  return await userSignUp.find();
};
const getUserDetails= async (email) => {
  try {
    const user = await userSignUp.findOne({ email: email });
    return user;
  }
  catch (err) {
    throw new Error(err.message);
  }
}


const createUser = async (userData) => {
  try {
    const existingUser = await userSignUp.findOne({ email: userData.email });
    if (existingUser) {
      throw new Error("Email already exists");
    }
    const newUser ={
        name: userData.name,
        email: userData.email,
        password: userData.password

    }
    return await userSignUp.create(newUser);
  } catch (err) {
    throw new Error(err.message);
  }
};
const updateUser = async (email, userData) => {
        const updatedUser = await userSignUp.findOneAndUpdate({ email }, userData, { new: true });
        return updatedUser;
};
const deleteUser = async (email) => {
    const deletedUser = await userSignUp.findOneAndDelete({ email });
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