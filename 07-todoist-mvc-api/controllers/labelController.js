const labelService = require('../services/labelService');

const createLabel = async (req, res, next) => {
    try {
        const body = req.body;
        const userdata = req.user;
        const label = await labelService.createLabel(body, userdata._id);
        res.status(201).json(label);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const getLabels = async (req, res, next) => {
    try {
        const userdata = req.user;
        const labels = await labelService.getLabels(userdata._id);
        res.status(200).json(labels);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const getLabelById = async (req, res, next) => {
    try {
        const params = req.params;
        const userdata = req.user;
        const label = await labelService.getLabelById(params.id, userdata._id);
        res.status(200).json(label);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const updateLabel = async (req, res, next) => {
    try {
        const params = req.params;
        const body = req.body;
        const userdata = req.user;
        const label = await labelService.updateLabel(params.id, body, userdata._id);
        res.status(200).json(label);
    } catch (error) {
        next(error);
    }
};

const deleteLabel = async (req, res, next) => {
    try {
        const params = req.params;
        const userdata = req.user;
        const result = await labelService.deleteLabel(params.id, userdata._id);
        res.status(200).json(result);
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createLabel,
    getLabels,
    getLabelById,
    updateLabel,
    deleteLabel
};
