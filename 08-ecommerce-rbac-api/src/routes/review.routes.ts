import { Router } from 'express';
import reviewController from '../controllers/review.controller';
import { asyncHandler } from '../middleware/asyncHandler';
import { protect } from '../middleware/authmiddleware';
import { requirePermission } from '../middleware/roleMiddleware';
import { Action } from '../utils/helper/constants/enum';

const router = Router();

// Require auth for all routes by default
router.use(protect);

router.post('/', asyncHandler(reviewController.create));
router.get('/', asyncHandler(reviewController.getAll));
router.get('/:id', asyncHandler(reviewController.getById));
router.put('/:id', asyncHandler(reviewController.update));
router.delete('/:id', asyncHandler(reviewController.delete));

export default router;
