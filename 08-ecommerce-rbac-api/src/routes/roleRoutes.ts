import { Router } from 'express';
import roleController from '../controllers/roleController.js';
import { protect } from '../middleware/authmiddleware.js';
import { requirePermission } from '../middleware/roleMiddleware.js';
import { Action } from '../utils/helper/constants/enum.js';

const router = Router();

router.post('/', protect, requirePermission(Action.createRole), roleController.createRole);
router.get('/', protect, requirePermission(Action.readRole), roleController.getRoles);
router.put('/:id', protect, requirePermission(Action.updateRole), roleController.updateRole);
router.delete('/:id', protect, requirePermission(Action.deleteRole), roleController.deleteRole);

router.post('/:id/assign', protect, requirePermission(Action.updateRole), roleController.assignPermission);
router.delete('/:id/remove', protect, requirePermission(Action.updateRole), roleController.removePermission);

export default router;
