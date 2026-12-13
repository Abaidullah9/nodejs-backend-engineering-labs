import { Router } from 'express';
import { post, getAll, get, deleteByID } from '../controller/room-controller';
import verifyToken from '../../middleware/auth';

const roomRoute = Router();

roomRoute
  .post('/post', verifyToken, post)
  .get('/get-all', verifyToken, getAll)
  .get('/get', verifyToken, get)
  .patch('/delete', verifyToken, deleteByID);

export default roomRoute;
