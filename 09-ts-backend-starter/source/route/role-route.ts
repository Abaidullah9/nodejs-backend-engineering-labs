import { Router } from 'express';
import { post, getAll, get, deleteByID } from '../controller/role-controller';
import verifyToken from '../../middleware/auth';

const roleRoute = Router();

roleRoute
	.post('/post', verifyToken, post)
	.get('/get-all', verifyToken, getAll)
	.get('/get', verifyToken, get)
	.patch('/delete', verifyToken, deleteByID)



export default roleRoute 
