const mongoose = require('mongoose');
const commentSchema = new mongoose.Schema({
    comment: {
        type: String,
        minlength: [3, 'Name must be at least 3 characters long'],
    },
    userId : {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    taskId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Task',
        required: true
    }
}, { timestamps: true })

module.exports = mongoose.model('Comment', commentSchema);