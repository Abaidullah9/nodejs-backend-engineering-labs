const userSignUp = require("../models/userSignUp");
const getUserLoginDetails = async (userData) => {
  try {
    const existingUser = await userSignUp.findOne({ email: userData.email });
    return existingUser ? existingUser : null;
  } catch (err) {
    throw new Error(err.message);
  }
};

module.exports = {
        getUserLoginDetails
};