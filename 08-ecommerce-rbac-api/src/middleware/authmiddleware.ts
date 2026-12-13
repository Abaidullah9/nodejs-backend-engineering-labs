import jwt from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';
import { ErrorCode } from '../utils/helper/constants/enum';
import { Messages } from '../utils/helper/constants/message';

export const protect = async (req: Request, res: Response, next: NextFunction) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];
    }

    if (token) {
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET!);
            res.locals.user = decoded;
            next();
        } catch (error) {
            console.error(error);
            res.status(ErrorCode.UNAUTHORIZED).json({ message: Messages.MSG_UNAUTHORIZED });
        }
    } else {
        res.status(ErrorCode.UNAUTHORIZED).json({ message: Messages.MSG_UNAUTHORIZED });
    }
};