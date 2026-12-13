import { Router } from 'express';
import permissionController from '../controllers/permissionController.js';
import { protect } from '../middleware/authmiddleware.js';
import { requirePermission } from '../middleware/roleMiddleware.js';
import { Action } from '../utils/helper/constants/enum.js';

const router = Router();

router.post('/', protect, requirePermission(Action.createPermission), permissionController.createPermission);
router.get('/', protect, requirePermission(Action.readPermission), permissionController.getPermissions);
router.put('/:id', protect, requirePermission(Action.updatePermission), permissionController.updatePermission);
router.delete('/:id', protect, requirePermission(Action.deletePermission), permissionController.deletePermission);

export default router;
