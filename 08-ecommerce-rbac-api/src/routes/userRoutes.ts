import { Router } from 'express';
import userController from '../controllers/userController.js';
import { protect } from '../middleware/authmiddleware.js';
import { requirePermission } from '../middleware/roleMiddleware.js';
import { Action } from '../utils/helper/constants/enum.js';

const router = Router();

router.post('/register', userController.registerUser);
router.post('/login',userController.loginUser);
router.post('/logout', protect, userController.logoutUser);
router.get('/', protect, requirePermission(Action.readUser), userController.getAllUsers);
router.get('/:id', protect, requirePermission(Action.readUser), userController.getUserById);
router.put('/:id', protect, requirePermission(Action.updateUser), userController.updateUser);
router.delete('/:id', protect, requirePermission(Action.deleteUser), userController.deleteUser);
router.patch('/:id/role', protect, requirePermission(Action.updateUser), userController.updateUserRole);

export default router;