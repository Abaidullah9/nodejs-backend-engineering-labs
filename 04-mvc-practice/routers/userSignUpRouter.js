const express = require('express');
const router = express.Router();
const {
    getUserDetails,
    createUser,
    updateUser,
    deleteUser,
    getUsers,
} = require('../controllers/userSignUpConroller');

router.get('/', getUsers);
router.get('/search', getUserDetails);
router.post('/', createUser);
router.put('/:email', updateUser);
router.delete('/:email', deleteUser);
module.exports = router;