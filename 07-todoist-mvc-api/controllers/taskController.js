const taskService = require('../services/taskService');

const createTask = async (req, res, next) => {
    try {
        const body = req.body;
        const userdata = req.user;
        const task = await taskService.createTask(body, userdata._id);
        res.status(201).json(task);
    } catch (error) {
        next(error);
    }
};

const getTasks = async (req, res, next) => {
    try {
        const userdata = req.user;
        if (req.query.projectId) {
            const tasks = await taskService.getTasksByProject(req.query.projectId, userdata._id);
            return res.status(200).json(tasks);
        }
        const tasks = await taskService.getTasks(userdata._id);
        res.status(200).json(tasks);
    } catch (error) {
        next(error);
    }
};

const getTaskById = async (req, res, next) => {
    try {
        const params = req.params;
        const userdata = req.user;
        const task = await taskService.getTaskById(params.id, userdata._id);
        res.status(200).json(task);
    } catch (error) {
        next(error);
    }
};

const updateTask = async (req, res, next) => {
    try {
        const params = req.params;
        const body = req.body;
        const userdata = req.user;
        const task = await taskService.updateTask(params.id, body, userdata._id);
        res.status(200).json(task);
    } catch (error) {
        next(error);
    }
};

const deleteTask = async (req, res, next) => {
    try {
        const params = req.params;
        const userdata = req.user;
        const result = await taskService.deleteTask(params.id, userdata._id);
        res.status(200).json(result);
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask
};
