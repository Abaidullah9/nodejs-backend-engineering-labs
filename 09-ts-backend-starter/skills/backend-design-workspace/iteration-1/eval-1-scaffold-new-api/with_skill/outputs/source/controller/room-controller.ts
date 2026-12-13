import { Request, Response } from 'express';
import { post as postService, getAll as getAllService, get as getService, deleteByID as deleteByIDService } from '../service/room-service';
import { success, error, pagination, catchError, customErrorResponse } from '../utility/helper/common';
import { Messages } from '../utility/helper/constants/message';
import * as Enums from '../utility/helper/constants/enum';
import { CustomError } from '../utility/helper/custom-errors';
import { HelperFunctions } from '../utility/helper/helper-function';

const post = async (req: Request, res: Response): Promise<Response> => {
  try {
    const result = await postService(req.body);
    return res.json(success(Messages.MSG_SUCCESS, Enums.ErrorCode.success, result.result));
  } catch (err: any) {
    if (err instanceof CustomError) return res.status(Enums.HttpStatus.ok).json(customErrorResponse(err.message, err.statusCode, err.data));
    return res.json(catchError(Messages.MSG_INTERNAL_SERVER_ERROR, Enums.ErrorCode.exception, err.message));
  }
};

const getAll = async (req: Request, res: Response): Promise<Response> => {
  try {
    const body = req.query;
    if (!body.page || isNaN(Number(body.page)) || Number(body.page) < 0) body.page = '1';
    if (!body.limit || isNaN(Number(body.limit)) || Number(body.limit) < 0) body.limit = '10';

    const result = await getAllService(parseInt(body.page as string), parseInt(body.limit as string));

    if (!HelperFunctions.isNullOrEmptyArray(result.result)) {
      return res.json(pagination(result.result, result.totalCount ?? 0, Number(body.page), Number(body.limit)));
    }
    return res.json(error(Messages.MSG_NO_RECORD, Enums.ErrorCode.not_found));
  } catch (err: any) {
    if (err instanceof CustomError) return res.status(Enums.HttpStatus.ok).json(customErrorResponse(err.message, err.statusCode, err.data));
    return res.json(catchError(Messages.MSG_INTERNAL_SERVER_ERROR, Enums.ErrorCode.exception, err.message));
  }
};

const get = async (req: Request, res: Response): Promise<Response> => {
  try {
    const result = await getService(String(req.query._id));
    return res.json(success(Messages.MSG_DATA_FOUND, Enums.ErrorCode.success, result));
  } catch (err: any) {
    if (err instanceof CustomError) return res.status(Enums.HttpStatus.ok).json(customErrorResponse(err.message, err.statusCode, err.data));
    return res.json(catchError(Messages.MSG_INTERNAL_SERVER_ERROR, Enums.ErrorCode.exception, err.message));
  }
};

const deleteByID = async (req: Request, res: Response): Promise<Response> => {
  try {
    const result = await deleteByIDService(req.body._id);
    if (result?.trueOrFalse) {
      return res.json(success(Messages.MSG_DELETE_SUCCESS, Enums.ErrorCode.success, result));
    }
    return res.json(error(Messages.MSG_NO_RECORD, Enums.ErrorCode.not_found));
  } catch (err: any) {
    if (err instanceof CustomError) return res.status(Enums.HttpStatus.ok).json(customErrorResponse(err.message, err.statusCode, err.data));
    return res.json(catchError(Messages.MSG_INTERNAL_SERVER_ERROR, Enums.ErrorCode.exception, err.message));
  }
};

export { post, getAll, get, deleteByID };
