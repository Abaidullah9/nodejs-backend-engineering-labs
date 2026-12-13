const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        trim: true,
        required: [true, 'Please provide name']
    },
    email: {
        type: String,
        trim: true,
        unique: true,
        required: [true, 'Please provide email']
    },
    password: {
        type: String,
        trim: true,
        required: [true, 'Please provide password']
    }
})
module.exports = mongoose.model('User', userSchema);