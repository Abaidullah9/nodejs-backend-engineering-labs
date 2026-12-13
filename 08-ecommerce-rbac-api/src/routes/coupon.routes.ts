import { Router } from 'express';
import couponController from '../controllers/coupon.controller';
import { asyncHandler } from '../middleware/asyncHandler';
import { protect } from '../middleware/authmiddleware';
import { requirePermission } from '../middleware/roleMiddleware';
import { Action } from '../utils/helper/constants/enum';

const router = Router();

// Require auth for all routes by default
router.use(protect);

router.post('/', asyncHandler(couponController.create));
router.get('/', asyncHandler(couponController.getAll));
router.get('/:id', asyncHandler(couponController.getById));
router.put('/:id', asyncHandler(couponController.update));
router.delete('/:id', asyncHandler(couponController.delete));

export default router;
