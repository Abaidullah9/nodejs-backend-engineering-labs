import { Router } from 'express';
import cartController from '../controllers/cart.controller';
import { asyncHandler } from '../middleware/asyncHandler';
import { protect } from '../middleware/authmiddleware';
import { requirePermission } from '../middleware/roleMiddleware';
import { Action } from '../utils/helper/constants/enum';

const router = Router();

// Require auth for all routes by default
router.use(protect);

router.post('/', asyncHandler(cartController.create));
router.get('/', asyncHandler(cartController.getAll));
router.get('/:id', asyncHandler(cartController.getById));
router.put('/:id', asyncHandler(cartController.update));
router.delete('/:id', asyncHandler(cartController.delete));

export default router;
