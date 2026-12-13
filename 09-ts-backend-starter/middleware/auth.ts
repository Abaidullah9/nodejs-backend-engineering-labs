import * as jwt from 'jsonwebtoken';
import { error } from '../source/utility/helper/common';
import * as messages from '../source/utility/helper/constants/message';
import * as Enums from '../source/utility/helper/constants/enum';
require('dotenv').config();
const verifyToken = (req: any, res: any, next: any): void => {
    let token: string | undefined = req.headers.authorization;
    if (!token) {
        return res.json(error(messages.Messages.MSG_TOKEN_REQUIRED, Enums.ErrorCode.unauthorized));
    } else {
        token = token.split(" ")[1];
    }
    try {
        const decoded: any = jwt.verify(token, process.env.TOKEN_KEY as string);
        req.user = decoded;
    } catch (err) {
        return res.json(error(messages.Messages.MSG_TOKEN_INVALID, Enums.ErrorCode.unauthorized));
    }
    req.headers.authorization = `Bearer ${token}`;
    return next();
};

export = verifyToken;
