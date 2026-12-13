import { Request, Response } from 'express';
import { login as loginService } from '../service/auth-service';
import { success, catchError, customErrorResponse } from '../utility/helper/common';
import { Messages } from '../utility/helper/constants/message';
import * as Enums from '../utility/helper/constants/enum';
import { CustomError } from '../utility/helper/custom-errors';

const login = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { email, password } = req.body as { email: string; password: string };
    const response = await loginService(email, password);
    return res.json(success(Messages.MSG_DATA_FOUND, Enums.ErrorCode.success, { ...response.result, token: response.token }));
  } catch (err: any) {
    if (err instanceof CustomError) return res.status(Enums.HttpStatus.ok).json(customErrorResponse(err.message, err.statusCode, err.data));
    return res.json(catchError(Messages.MSG_INTERNAL_SERVER_ERROR, Enums.ErrorCode.exception, err.message));
  }
};

export { login };
