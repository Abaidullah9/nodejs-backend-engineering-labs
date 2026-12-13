import { Router } from 'express';
import productController from '../controllers/product.controller';
import { asyncHandler } from '../middleware/asyncHandler';
import { protect } from '../middleware/authmiddleware';
import { requirePermission } from '../middleware/roleMiddleware';
import { Action } from '../utils/helper/constants/enum';

const router = Router();

// Require auth for all routes by default
router.use(protect);

router.post('/', asyncHandler(productController.create));
router.get('/', asyncHandler(productController.getAll));
router.get('/:id', asyncHandler(productController.getById));
router.put('/:id', asyncHandler(productController.update));
router.delete('/:id', asyncHandler(productController.delete));

export default router;
