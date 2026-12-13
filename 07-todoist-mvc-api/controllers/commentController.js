const commentService = require('../services/commentService');

const createComment = async (req, res) => {
    try {
        const body = req.body;
        const userdata = req.user;
        const comment = await commentService.createComment(body, userdata._id);
        res.status(201).json(comment);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const getCommentsByTask = async (req, res) => {
    try {
        const params = req.params;
        const userdata = req.user;
        const comments = await commentService.getCommentsByTask(params.taskId, userdata._id);
        res.status(200).json(comments);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const updateComment = async (req, res) => {
    try {
        const params = req.params;
        const body = req.body;
        const userdata = req.user;
        const comment = await commentService.updateComment(params.id, body, userdata._id);
        res.status(200).json(comment);
    } catch (err) {
        res.status(400).json({ message: err.message });c
    }
};

const deleteComment = async (req, res) => {
    try {
        const params = req.params;
        const userdata = req.user;
        const result = await commentService.deleteComment(params.id, userdata._id);
        res.status(200).json(result);
    } catch (err) {
        
    }
};

module.exports = {
    createComment,
    getCommentsByTask,
    updateComment,
    deleteComment
};
