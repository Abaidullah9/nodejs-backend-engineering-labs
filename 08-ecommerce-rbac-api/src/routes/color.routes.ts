import { Router } from 'express';
import colorController from '../controllers/color.controller';
import { asyncHandler } from '../middleware/asyncHandler';
import { protect } from '../middleware/authmiddleware';
import { requirePermission } from '../middleware/roleMiddleware';
import { Action } from '../utils/helper/constants/enum';

const router = Router();

// Require auth for all routes by default
router.use(protect);

router.post('/', asyncHandler(colorController.create));
router.get('/', asyncHandler(colorController.getAll));
router.get('/:id', asyncHandler(colorController.getById));
router.put('/:id', asyncHandler(colorController.update));
router.delete('/:id', asyncHandler(colorController.delete));

export default router;
