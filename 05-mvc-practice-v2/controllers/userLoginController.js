const userLoginService = require('../services/userLoginService');
const getUserLoginDetails= async (req, res) => {
  try {
    const user = await userLoginService.getUserLoginDetails(req.body);
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    res.status(200).json(user);
  }
    catch (err) {
    res.status(500).json({
        message: err.message,
    });
  }
};

module.exports = {
  getUserLoginDetails,
};