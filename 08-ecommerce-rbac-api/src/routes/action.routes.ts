import { Router } from 'express';
import actionController from '../controllers/action.controller';
import { asyncHandler } from '../middleware/asyncHandler';
import { protect } from '../middleware/authmiddleware';
import { requirePermission } from '../middleware/roleMiddleware';
import { Action } from '../utils/helper/constants/enum';

const router = Router();

// Require auth for all routes by default
router.use(protect);

router.post('/', asyncHandler(actionController.create));
router.get('/', asyncHandler(actionController.getAll));
router.get('/:id', asyncHandler(actionController.getById));
router.put('/:id', asyncHandler(actionController.update));
router.delete('/:id', asyncHandler(actionController.delete));

export default router;
