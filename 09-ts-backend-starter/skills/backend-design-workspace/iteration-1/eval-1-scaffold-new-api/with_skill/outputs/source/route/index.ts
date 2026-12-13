import express from 'express';
import roomRoute from './room-route';
import authRoute from './auth-route';

const router = express.Router();

router.use('/room', roomRoute);
router.use('/auth', authRoute);

export default router;
