const Comment = require('../models/Comment');
const Task = require('../models/Task');

const createComment = async (commentData, userId) => {
    try {
        const task = await Task.findById(commentData.taskId);
        if (!task) {
            throw new Error('task not found');
        }
        if (task.userId.toString() !== userId.toString()) {
            throw new Error('not authorized');
        }
        const comment = new Comment({
            comment: commentData.comment,
            taskId: commentData.taskId,
            userId
        });
        return await comment.save();
    } catch (err) {
        throw new Error(err.message);
    }
};

const getCommentsByTask = async (taskId, userId) => {
    try {
        const task = await Task.findById(taskId);
        if (!task) {
            throw new Error('task not found');
        }
        if (task.userId.toString() !== userId.toString()) {
            throw new Error('not authorized');
        }
        return await Comment.find({ taskId }).populate('userId', 'name email').populate('taskId', 'title');
    } catch (err) {
        throw new Error(err.message);
    }
};

const updateComment = async (commentId, commentData, userId) => {
    try {
        const comment = await Comment.findById(commentId);
        if (!comment) {
            throw new Error('comment not found');
        }
        if (comment.userId.toString() !== userId.toString()) {
            throw new Error('not authorized');
        }
        return await Comment.findByIdAndUpdate(commentId, commentData, { new: true });
    } catch (err) {
        throw new Error(err.message);
    }
};

const deleteComment = async (commentId, userId) => {
    try {
        const comment = await Comment.findById(commentId);
        if (!comment) {
            throw new Error('comment not found');
        }
        if (comment.userId.toString() !== userId.toString()) {
            throw new Error('not authorized');
        }
        await comment.deleteOne();
        return { id: commentId };
    } catch (err) {
        throw new Error(err.message);
    }
};

module.exports = {
    createComment,
    getCommentsByTask,
    updateComment,
    deleteComment
};
