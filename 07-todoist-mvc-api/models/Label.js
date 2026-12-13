const mongoose = require('mongoose');
const labelSchema = new mongoose.Schema({
    label: {
        type: String,
        minlength: [3, 'Name must be at least 3 characters long'],
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
}, { timestamps: true })

module.exports = mongoose.model('Label', labelSchema);