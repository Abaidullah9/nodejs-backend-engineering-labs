import { Router } from 'express';
import sizeController from '../controllers/size.controller';
import { asyncHandler } from '../middleware/asyncHandler';
import { protect } from '../middleware/authmiddleware';
import { requirePermission } from '../middleware/roleMiddleware';
import { Action } from '../utils/helper/constants/enum';

const router = Router();

// Require auth for all routes by default
router.use(protect);

router.post('/', asyncHandler(sizeController.create));
router.get('/', asyncHandler(sizeController.getAll));
router.get('/:id', asyncHandler(sizeController.getById));
router.put('/:id', asyncHandler(sizeController.update));
router.delete('/:id', asyncHandler(sizeController.delete));

export default router;
