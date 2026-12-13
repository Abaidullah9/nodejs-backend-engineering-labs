const projectService = require('../services/projectService');

const createProject = async (req, res, next) => {
    try {
        const body = req.body;
        const userdata = req.user;
        const project = await projectService.createProject(body, userdata._id);
        res.status(201).json(project);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const getProjects = async (req, res, next) => {
    try {
        const userdata = req.user;
        const projects = await projectService.getProjects(userdata._id);
        res.status(200).json(projects);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const getProjectById = async (req, res, next) => {
    try {
        const params = req.params;
        const userdata = req.user;
        const project = await projectService.getProjectById(params.id, userdata._id);
        res.status(200).json(project);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const updateProject = async (req, res, next) => {
    try {
        const params = req.params;
        const body = req.body;
        const userdata = req.user;
        const project = await projectService.updateProject(params.id, body, userdata._id);
        res.status(200).json(project);
    } catch (error) {
        next(error);
    }
};

const deleteProject = async (req, res, next) => {
    try {
        const params = req.params;
        const userdata = req.user;
        const result = await projectService.deleteProject(params.id, userdata._id);
        res.status(200).json(result);
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createProject,
    getProjects,
    getProjectById,
    updateProject,
    deleteProject
};
