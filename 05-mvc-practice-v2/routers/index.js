const express = require('express');
const router = express.Router();
const userSignUpRoutes = require("./userSignUpRouter");
const userLoginRoutes = require("./userLoginRouter");
const todoRoutes = require('./todoRouter');
router.use('/users',userLoginRoutes);
router.use('/users',userSignUpRoutes);
router.use('/todos', todoRoutes);
module.exports = router;