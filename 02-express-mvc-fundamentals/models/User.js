const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        minlength: 3
    },

    age: {
        type: Number,
        required: true,
        min: 18,
        max: 60
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    city: {
        type: String,
        required: true,
        maxlength: 15
    },
    country: {
        type: String,
        required: true,
        maxlength: 25
    },
    role: {
        type: String,
        enum: ["Admin", "Student", "Teacher"],
        default: "Student"
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("User", userSchema);