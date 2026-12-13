const express = require('express');
const router = express.Router();

router.use('/users', require('./userRoutes'));
router.use('/projects', require('./projectRoutes'));
router.use('/tasks', require('./taskRoutes'));
router.use('/sections', require('./sectionRoutes'));
router.use('/labels', require('./labelRoutes'));
router.use('/comments', require('./commentRoutes'));

export default router;