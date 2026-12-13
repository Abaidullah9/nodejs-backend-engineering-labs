import { Router } from 'express';
import saleController from '../controllers/sale.controller';
import { asyncHandler } from '../middleware/asyncHandler';
import { protect } from '../middleware/authmiddleware';
import { requirePermission } from '../middleware/roleMiddleware';
import { Action } from '../utils/helper/constants/enum';

const router = Router();

// Require auth for all routes by default
router.use(protect);

router.post('/', asyncHandler(saleController.create));
router.get('/', asyncHandler(saleController.getAll));
router.get('/:id', asyncHandler(saleController.getById));
router.put('/:id', asyncHandler(saleController.update));
router.delete('/:id', asyncHandler(saleController.delete));

export default router;
