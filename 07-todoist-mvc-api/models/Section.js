const mongoose = require('mongoose');
const sectionSchema = new mongoose.Schema({
    sectionName: {
        type: String,
        trim: true,
        required: [true, 'Please provide name']
    },
    projectId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Project',
        required: true
    }
}, { timestamps: true })

module.exports = mongoose.model('Section', sectionSchema);