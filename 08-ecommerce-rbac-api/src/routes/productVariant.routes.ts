import { Router } from 'express';
import productVariantController from '../controllers/productVariant.controller';
import { asyncHandler } from '../middleware/asyncHandler';
import { protect } from '../middleware/authmiddleware';
import { requirePermission } from '../middleware/roleMiddleware';
import { Action } from '../utils/helper/constants/enum';

const router = Router();

// Require auth for all routes by default
router.use(protect);

router.post('/', asyncHandler(productVariantController.create));
router.get('/', asyncHandler(productVariantController.getAll));
router.get('/:id', asyncHandler(productVariantController.getById));
router.put('/:id', asyncHandler(productVariantController.update));
router.delete('/:id', asyncHandler(productVariantController.delete));

export default router;
