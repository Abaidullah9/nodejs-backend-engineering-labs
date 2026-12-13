const Project = require('../models/Project');

const createProject = async (projectData, userId) => {
    try {
        const project = new Project({
            name: projectData.name,
            userId
        });
        return await project.save();
    } catch (err) {
        throw new Error(err.message);
    }
};

const getProjects = async (userId) => {
    try {
        return await Project.find({ userId }).populate('userId', 'name email');
    } catch (err) {
        throw new Error(err.message);
    }
};

const getProjectById = async (projectId, userId) => {
    try {
        const project = await Project.findById(projectId).populate('userId', 'name email');
        if (!project) {
            throw new Error('project not found');
        }
        if (project.userId._id.toString() !== userId.toString() && project.userId.toString() !== userId.toString()) {
            throw new Error('not authorized');
        }
        return project;
    } catch (err) {
        throw new Error(err.message);
    }
};

const updateProject = async (projectId, projectData, userId) => {
    try {
        const project = await Project.findById(projectId);
        if (!project) {
            throw new Error('project not found');
        }
        if (project.userId.toString() !== userId.toString()) {
            throw new Error('not authorized');
        }
        return await Project.findByIdAndUpdate(projectId, projectData, { new: true });
    } catch (err) {
        throw new Error(err.message);
    }
};

const deleteProject = async (projectId, userId) => {
    try {
        const project = await Project.findById(projectId);
        if (!project) {
            throw new Error('project not found');
        }
        if (project.userId.toString() !== userId.toString()) {
            throw new Error('not authorized');
        }
        await project.deleteOne();
        return { id: projectId };
    } catch (err) {
        throw new Error(err.message);
    }
};

module.exports = {
    createProject,
    getProjects,
    getProjectById,
    updateProject,
    deleteProject
};
