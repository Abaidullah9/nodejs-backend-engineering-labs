const Label = require('../models/Label');

const createLabel = async (labelData, userId) => {
    try {
        const label = new Label({
            label: labelData.label,
            userId
        });
        return await label.save();
    } catch (err) {
        throw new Error(err.message);
    }
};

const getLabels = async (userId) => {
    try {
        return await Label.find({ userId }).populate('userId', 'name email');
    } catch (err) {
        throw new Error(err.message);
    }
};

const getLabelById = async (labelId, userId) => {
    try {
        const label = await Label.findById(labelId).populate('userId', 'name email');
        if (!label) {
            throw new Error('label not found');
        }
        if (label.userId._id.toString() !== userId.toString() && label.userId.toString() !== userId.toString()) {
            throw new Error('not authorized');
        }
        return label;
    } catch (err) {
        throw new Error(err.message);
    }
};

const updateLabel = async (labelId, labelData, userId) => {
    try {
        const label = await Label.findById(labelId);
        if (!label) {
            throw new Error('label not found');
        }
        if (label.userId.toString() !== userId.toString()) {
            throw new Error('not authorized');
        }
        return await Label.findByIdAndUpdate(labelId, labelData, { new: true });
    } catch (err) {
        throw new Error(err.message);
    }
};

const deleteLabel = async (labelId, userId) => {
    try {
        const label = await Label.findById(labelId);
        if (!label) {
            throw new Error('label not found');
        }
        if (label.userId.toString() !== userId.toString()) {
            throw new Error('not authorized');
        }
        await label.deleteOne();
        return { id: labelId };
    } catch (err) {
        throw new Error(err.message);
    }
};

module.exports = {
    createLabel,
    getLabels,
    getLabelById,
    updateLabel,
    deleteLabel
};
