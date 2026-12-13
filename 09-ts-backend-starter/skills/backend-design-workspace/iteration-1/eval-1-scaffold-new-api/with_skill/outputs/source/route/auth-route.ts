import { Router, Request, Response } from 'express';
import { login } from '../controller/auth-controller';

const authRoute = Router();

// Public: login must stay unauthenticated
authRoute.post('/login', login);

export default authRoute;
