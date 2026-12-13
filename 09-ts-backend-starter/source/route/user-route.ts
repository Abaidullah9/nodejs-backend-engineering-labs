import { Router } from 'express';
import { post, getAll, get, deleteByID, login } from '../controller/user-controller';
import verifyToken from '../../middleware/auth';

const userRoute = Router();

userRoute
	.post('/post', verifyToken, post)
	.get('/get-all', verifyToken, getAll)
	.get('/get', verifyToken, get)
	.patch('/delete', verifyToken, deleteByID)
	.get('/login', login);


export default userRoute 
