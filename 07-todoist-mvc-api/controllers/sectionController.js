const sectionService = require('../services/sectionService');

const createSection = async (req, res, next) => {
    try {
        const body = req.body;
        const userdata = req.user;
        const section = await sectionService.createSection(body, userdata._id);
        res.status(201).json(section);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const getSectionsByProject = async (req, res, next) => {
    try {
        const params = req.params;
        const userdata = req.user;
        const sections = await sectionService.getSectionsByProject(params.projectId, userdata._id);
        res.status(200).json(sections);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const updateSection = async (req, res, next) => {
    try {
        const params = req.params;
        const body = req.body;
        const userdata = req.user;
        const section = await sectionService.updateSection(params.id, body, userdata._id);
        res.status(200).json(section);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const deleteSection = async (req, res, next) => {
    try {
        const params = req.params;
        const userdata = req.user;
        const result = await sectionService.deleteSection(params.id, userdata._id);
        res.status(200).json(result);
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createSection,
    getSectionsByProject,
    updateSection,
    deleteSection
};
