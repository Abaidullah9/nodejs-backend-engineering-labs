import { Router } from 'express';
import brandController from '../controllers/brand.controller';
import { asyncHandler } from '../middleware/asyncHandler';
import { protect } from '../middleware/authmiddleware';
import { requirePermission } from '../middleware/roleMiddleware';
import { Action } from '../utils/helper/constants/enum';

const router = Router();

// Require auth for all routes by default
router.use(protect);

router.post('/', asyncHandler(brandController.create));
router.get('/', asyncHandler(brandController.getAll));
router.get('/:id', asyncHandler(brandController.getById));
router.put('/:id', asyncHandler(brandController.update));
router.delete('/:id', asyncHandler(brandController.delete));

export default router;
