import { Router } from 'express';
import shippingAddressController from '../controllers/shippingAddress.controller';
import { asyncHandler } from '../middleware/asyncHandler';
import { protect } from '../middleware/authmiddleware';
import { requirePermission } from '../middleware/roleMiddleware';
import { Action } from '../utils/helper/constants/enum';

const router = Router();

// Require auth for all routes by default
router.use(protect);

router.post('/', asyncHandler(shippingAddressController.create));
router.get('/', asyncHandler(shippingAddressController.getAll));
router.get('/:id', asyncHandler(shippingAddressController.getById));
router.put('/:id', asyncHandler(shippingAddressController.update));
router.delete('/:id', asyncHandler(shippingAddressController.delete));

export default router;
