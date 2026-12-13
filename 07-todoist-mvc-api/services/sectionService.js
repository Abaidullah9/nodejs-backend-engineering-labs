const Section = require('../models/Section');
const Project = require('../models/Project');

const createSection = async (sectionData, userId) => {
    try {
        const project = await Project.findById(sectionData.projectId);
        if (!project) {
            throw new Error('project not found');
        }
        if (project.userId.toString() !== userId.toString()) {
            throw new Error('not authorized');
        }
        const section = new Section({
            sectionName: sectionData.sectionName,
            projectId: sectionData.projectId
        });
        return await section.save();
    } catch (err) {
        throw new Error(err.message);
    }
};

const getSectionsByProject = async (projectId, userId) => {
    try {
        const project = await Project.findById(projectId);
        if (!project) {
            throw new Error('project not found');
        }
        if (project.userId.toString() !== userId.toString()) {
            throw new Error('not authorized');
        }
        return await Section.find({ projectId }).populate('projectId', 'name');
    } catch (err) {
        throw new Error(err.message);
    }
};

const updateSection = async (sectionId, sectionData, userId) => {
    try {
        const section = await Section.findById(sectionId).populate('projectId');
        if (!section) {
            throw new Error('section not found');
        }
        if (section.projectId.userId.toString() !== userId.toString()) {
            throw new Error('not authorized');
        }
        return await Section.findByIdAndUpdate(sectionId, sectionData, { new: true });
    } catch (err) {
        throw new Error(err.message);
    }
};

const deleteSection = async (sectionId, userId) => {
    try {
        const section = await Section.findById(sectionId).populate('projectId');
        if (!section) {
            throw new Error('section not found');
        }
        if (section.projectId.userId.toString() !== userId.toString()) {
            throw new Error('not authorized');
        }
        await section.deleteOne();
        return { id: sectionId };
    } catch (err) {
        throw new Error(err.message);
    }
};

module.exports = {
    createSection,
    getSectionsByProject,
    updateSection,
    deleteSection
};
