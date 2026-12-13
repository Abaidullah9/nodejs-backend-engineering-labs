const Task = require('../models/Task');
const Project = require('../models/Project');

const createTask = async (taskData, userId) => {
    const project = await Project.findById(taskData.projectId);
    if (!project) {
        throw new Error('project not found');
    }
    if (project.userId.toString() !== userId.toString()) {
        throw new Error('not authorized');
    }

    const task = new Task({
        title: taskData.title,
        description: taskData.description,
        priority: taskData.priority,
        dueDate: taskData.dueDate,
        dueTime: taskData.dueTime,
        projectId: taskData.projectId,
        sectionId: taskData.sectionId,
        labels: taskData.labels,
        userId
    });
    return await task.save();
};

const getTasks = async (userId) => {
    return await Task.find({ userId })
        .populate('projectId', 'name')
        .populate('sectionId')
        .populate('labels');
};

const getTasksByProject = async (projectId, userId) => {
    return await Task.find({ projectId, userId })
        .populate('projectId', 'name')
        .populate('sectionId')
        .populate('labels');
};

const getTaskById = async (taskId, userId) => {
    const task = await Task.findById(taskId)
        .populate('projectId', 'name')
        .populate('sectionId')
        .populate('labels');

    if (!task) {
        throw new Error('task not found');
    }
    if (task.userId.toString() !== userId.toString()) {
        throw new Error('not authorized');
    }
    return task;
};

const updateTask = async (taskId, taskData, userId) => {
    const task = await Task.findById(taskId);
    if (!task) {
        throw new Error('task not found');
    }
    if (task.userId.toString() !== userId.toString()) {
        throw new Error('not authorized');
    }
    return await Task.findByIdAndUpdate(taskId, taskData, { new: true });
};

const deleteTask = async (taskId, userId) => {
    const task = await Task.findById(taskId);
    if (!task) {
        throw new Error('task not found');
    }
    if (task.userId.toString() !== userId.toString()) {
        throw new Error('not authorized');
    }
    return await Task.deleteOne({ _id: taskId });
};

module.exports = {
    createTask,
    getTasks,
    getTasksByProject,
    getTaskById,
    updateTask,
    deleteTask
};
