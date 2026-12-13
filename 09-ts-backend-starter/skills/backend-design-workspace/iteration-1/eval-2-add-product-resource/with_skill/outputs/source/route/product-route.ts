import { Router } from 'express';
import { post, getAll, get, deleteByID } from '../controller/product-controller';
import verifyToken from '../../middleware/auth';

const productRoute = Router();

productRoute
	.post('/post', verifyToken, post)
	.get('/get-all', verifyToken, getAll)
	.get('/get', verifyToken, get)
	.patch('/delete', verifyToken, deleteByID)

export default productRoute
