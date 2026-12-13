const express = require('express');
const router = express.Router({ mergeParams: true }); // Enable merging params to access projectId from parent route if needed
const {
    createSection,
    getSectionsByProject,
    updateSection,
    deleteSection
} = require('../controllers/sectionController');
const { protect } = require('../middlewares/authMiddleware');

router.use(protect);

router.route('/')
    .post(createSection);

router.route('/project/:projectId')
    .get(getSectionsByProject);

router.route('/:id')
    .put(updateSection)
    .delete(deleteSection);

export default router;
