const express = require('express');
const router = express.Router();

const {
    getusers,
    getAdmins,
    getuserdetails,
    getsortedusers,
    getuserpage,
    getusercount
} = require('../Controllers/userController');
router.get('/',getUsers);
router.get('/admin',getAdmins);
router.get('/search',getUserDetails);
router.get('/sort',getSortedUsers);
router.get('/page',getUserPage);
router.get('/count',getUserCount);
module.exports = router;