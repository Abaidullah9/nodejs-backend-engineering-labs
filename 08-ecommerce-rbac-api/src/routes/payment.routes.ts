import { Router } from 'express';
import paymentController from '../controllers/payment.controller';
import { asyncHandler } from '../middleware/asyncHandler';
import { protect } from '../middleware/authmiddleware';
import { requirePermission } from '../middleware/roleMiddleware';
import { Action } from '../utils/helper/constants/enum';

const router = Router();

// Require auth for all routes by default
router.use(protect);

router.post('/', asyncHandler(paymentController.create));
router.get('/', asyncHandler(paymentController.getAll));
router.get('/:id', asyncHandler(paymentController.getById));
router.put('/:id', asyncHandler(paymentController.update));
router.delete('/:id', asyncHandler(paymentController.delete));

export default router;
