const mongoose = require('mongoose');
const userLoginSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        minlength: 2
    },
    email: {
        type: String,
        required: true,
        unique: true
    }
});
module.exports = mongoose.model('UserLogin', userLoginSchema);