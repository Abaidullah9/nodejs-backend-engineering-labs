import { Router } from 'express';
import userRoutes from './userRoutes.js';
import imageRouttes from './imageRoute.js';
import roleRoutes from './roleRoutes.js';
import permissionRoutes from './permissionRoutes.js';

import actionRoutes from './action.routes';
import brandRoutes from './brand.routes';
import categoryRoutes from './category.routes';
import colorRoutes from './color.routes';
import sizeRoutes from './size.routes';
import productRoutes from './product.routes';
import productVariantRoutes from './productVariant.routes';
import saleRoutes from './sale.routes';
import couponRoutes from './coupon.routes';
import shippingAddressRoutes from './shippingAddress.routes';
import cartRoutes from './cart.routes';
import orderRoutes from './order.routes';
import paymentRoutes from './payment.routes';
import reviewRoutes from './review.routes';

const router = Router();

// Existing Routes
router.use('/user', userRoutes);
router.use('/image', imageRouttes);
router.use('/role', roleRoutes);
router.use('/permission', permissionRoutes);

// New Routes
router.use('/action', actionRoutes);
router.use('/brand', brandRoutes);
router.use('/category', categoryRoutes);
router.use('/color', colorRoutes);
router.use('/size', sizeRoutes);
router.use('/product', productRoutes);
router.use('/productVariant', productVariantRoutes);
router.use('/sale', saleRoutes);
router.use('/coupon', couponRoutes);
router.use('/shippingAddress', shippingAddressRoutes);
router.use('/cart', cartRoutes);
router.use('/order', orderRoutes);
router.use('/payment', paymentRoutes);
router.use('/review', reviewRoutes);

export default router;
