const express = require('express');
const router = express.Router();
const {
    createLabel,
    getLabels,
    getLabelById,
    updateLabel,
    deleteLabel
} = require('../controllers/labelController');
const { protect } = require('../middlewares/authMiddleware');

router.use(protect);

router.route('/')
    .get(getLabels)
    .post(createLabel);

router.route('/:id')
    .get(getLabelById)
    .put(updateLabel)
    .delete(deleteLabel);

export default router;
