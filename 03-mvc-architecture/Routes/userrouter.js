const express = require('express');
const router = express.Router();
const userController = require('../Controllers/userController');

const {
    getUsers,
    getAdmins,
    getUserDetails,
    getSortedUsers,
    getUserPage,
    getUserCount,
    createUser,
    updateUser,
    deleteUser
} = require('../Controllers/userController');
router.get('/',userController.getUsers);
router.get('/admin',userController.getAdmins);
router.get('/search',userController.getUserDetails);
router.get('/sort',userController.getSortedUsers);
router.get('/page',userController.getUserPage);
router.get('/count',userController.getUserCount);
router.post('/',userController.createUser);
router.put('/:email',userController.updateUser);
router.delete('/:email',userController.deleteUser);
module.exports = router;