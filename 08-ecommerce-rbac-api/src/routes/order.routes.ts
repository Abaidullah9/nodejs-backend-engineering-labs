import { Router } from 'express';
import orderController from '../controllers/order.controller';
import { asyncHandler } from '../middleware/asyncHandler';
import { protect } from '../middleware/authmiddleware';
import { requirePermission } from '../middleware/roleMiddleware';
import { Action } from '../utils/helper/constants/enum';

const router = Router();

// Require auth for all routes by default
router.use(protect);

router.post('/', asyncHandler(orderController.create));
router.get('/', asyncHandler(orderController.getAll));
router.get('/:id', asyncHandler(orderController.getById));
router.put('/:id', asyncHandler(orderController.update));
router.delete('/:id', asyncHandler(orderController.delete));

export default router;
