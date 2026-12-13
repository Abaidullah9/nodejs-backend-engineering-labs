const express = require('express');
const router = express.Router({ mergeParams: true });
const {
    createComment,
    getCommentsByTask,
    updateComment,
    deleteComment
} = require('../controllers/commentController');
const { protect } = require('../middlewares/authMiddleware');

router.use(protect);

router.route('/')
    .post(createComment);

router.route('/task/:taskId')
    .get(getCommentsByTask);

router.route('/:id')
    .put(updateComment)
    .delete(deleteComment);

export default router;
