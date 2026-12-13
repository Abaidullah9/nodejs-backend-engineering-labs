const express = require('express');
const router = express.Router();
const { getUserLoginDetails } = require('../controllers/userLoginController');

router.post('/login', getUserLoginDetails);

module.exports = router;