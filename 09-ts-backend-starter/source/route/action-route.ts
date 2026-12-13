import { Router } from 'express';
import { post, getAll, get, deleteByID } from '../controller/action-controller';
import verifyToken from '../../middleware/auth';

const actionRoute = Router();

actionRoute
	.post('/post', verifyToken, post)
	.get('/get-all', verifyToken, getAll)
	.get('/get', verifyToken, get)
	.patch('/delete', verifyToken, deleteByID)



export default actionRoute 
