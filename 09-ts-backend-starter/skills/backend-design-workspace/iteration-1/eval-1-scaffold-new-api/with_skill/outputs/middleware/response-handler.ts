import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { JwtPayload } from 'jsonwebtoken';
import { HelperFunctions } from '../source/utility/helper/helper-function';
const interceptor = require('express-interceptor');

// Dumb interceptor: decode, re-sign, passthrough. Falls back to original body on any error.
export const responseHandler = interceptor((req: Request, res: Response) => {
  return {
    isInterceptable: () => true,
    intercept: (body: any, send: any) => {
      try {
        const parsedBody = JSON.parse(body);
        let token = req.headers.authorization;
        if (token) {
          token = token.replace('Bearer ', '');
          const TOKEN_KEY: string = process.env.TOKEN_KEY || '';
          const decoded = jwt.verify(token, TOKEN_KEY) as JwtPayload;
          if (TOKEN_KEY && decoded && decoded.user_id) {
            parsedBody.token = HelperFunctions.generateToken(decoded);
          }
        }
        res.send(parsedBody);
      } catch {
        send(body);
      }
    },
  };
});
