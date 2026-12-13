const express = require('express');
const router = express.Router();
const userRoutes = require("./userrouter");
router.use('/users',userRoutes);
module.exports = router;