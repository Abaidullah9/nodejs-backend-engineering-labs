const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET || 'secret', {
        expiresIn: '120m',
    });
};

const registerUser = async (userData) => {
    try {
        const { name, email, password } = userData;

        if (!name || !email || !password) {
            throw new Error('please provide all fields');
        }

        const userExists = await User.findOne({ email });

        if (userExists) {
            throw new Error('user already exists');
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
        });

        if (user) {
            return {
                _id: user.id,
                name: user.name,
                email: user.email,
                token: generateToken(user._id),
            };
        } else {
            throw new Error('invalid user data');
        }
    } catch (err) {
        throw new Error(err.message);
    }
};

const loginUser = async (userData) => {
    try {
        const { email, password } = userData;

        const user = await User.findOne({ email });

        if (user && (await bcrypt.compare(password, user.password))) {
            return {
                _id: user.id,
                name: user.name,
                email: user.email,
                token: generateToken(user._id),
            };
        } else {
            throw new Error('invalid credentials');
        }
    } catch (err) {
        throw new Error(err.message);
    }
};

const getUserProfile = async (userId) => {
    try {
        const user = await User.findById(userId).select('-password');
        if (user) {
            return user;
        } else {
            throw new Error('user not found');
        }
    } catch (err) {
        throw new Error(err.message);
    }
};

module.exports = {
    registerUser,
    loginUser,
    getUserProfile
};