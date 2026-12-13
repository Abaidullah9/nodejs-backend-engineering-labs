import { Router } from 'express';
import imageController from '../controllers/imageController.js';
import { upload } from '../middleware/imageMiddleware.js';
import { protect } from '../middleware/authmiddleware.js';
import { requirePermission } from '../middleware/roleMiddleware.js';

import { Action } from '../utils/helper/constants/enum.js';

const router = Router();
router.post('/', protect, requirePermission(Action.createImage), upload.single('images'), imageController.saveImage);
router.get('/:name', protect, requirePermission(Action.readImage), imageController.getImageByName);
router.delete('/:name', protect, requirePermission(Action.deleteImage), imageController.deleteImage);
export default router;