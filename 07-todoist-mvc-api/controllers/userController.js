const userService = require('../services/userService');

const registerUser = async (req, res, next) => {
    try {
        const body = req.body;
        const user = await userService.registerUser(body);
        res.status(201).json(user);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const loginUser = async (req, res, next) => {
    try {
        const body = req.body;
        const user = await userService.loginUser(body);
        res.status(200).json(user);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const getUserProfile = async (req, res, next) => {
    try {
        const userdata = req.user;
        const user = await userService.getUserProfile(userdata._id);
        res.status(200).json(user);
    } catch (error) {
        next(error);
    }
};

module.exports = {
    registerUser,
    loginUser,
    getUserProfile
};