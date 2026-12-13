import { Request, Response } from 'express';
import { post as postService, getAll as getAllService, get as getService, deleteByID as deleteByIDService } from '../service/action-service';
import { success, error, pagination, catchError, customErrorResponse } from '../utility/helper/common';
import { Messages } from '../utility/helper/constants/message';
import { HelperFunctions } from '../utility/helper/helper-function';
import * as Enums from "../utility/helper/constants/enum";
import { CustomError } from '../utility/helper/custom-errors';

const post = async (req: Request, res: Response): Promise<Response> => {
  try {
    const body = req.body;
    const result = await postService(body);

    if (result.errorCode === Enums.ErrorCode.updated) {
      const data = success(Messages.MSG_UPDATED, Enums.ErrorCode.success, result.result);
      return res.json(data);
    } else if (result.errorCode === Enums.ErrorCode.success) {
      const data = success(Messages.MSG_SUCCESS, Enums.ErrorCode.success, result.result);
      return res.json(data);
    } else {
      const data = error(Messages.MSG_INVALID_CRED, Enums.ErrorCode.bad_request);
      return res.json(data);
    }
  } catch (error: any) {
    if (error instanceof CustomError) return res.status(Enums.HttpStatus.ok).json(customErrorResponse(error.message, error.statusCode));

    const data = catchError(Messages.MSG_INTERNAL_SERVER_ERROR, Enums.ErrorCode.exception, error.message);
    return res.json(data);
  }
};

const getAll = async (req: Request, res: Response): Promise<Response> => {
  try {
    const body = req.query;
    if (!body.page || isNaN(Number(body.page)) || Number(body.page) < 0) {
      body.page = "1";
    }
    if (!body.limit || isNaN(Number(body.limit)) || Number(body.limit) < 0) {
      body.limit = "10";
    }

    const result = await getAllService(parseInt(body.page as string), parseInt(body.limit as string));

    if (!HelperFunctions.isNullOrEmptyArray(result.result)) {
      const data = pagination(result.result, result.totalCount ?? 0, Number(body.page), Number(body.limit));
      return res.json(data);
    } else {
      const data = error(Messages.MSG_NO_RECORD, Enums.ErrorCode.not_found);
      return res.json(data);
    }
  } catch (error: any) {
    if (error instanceof CustomError) return res.status(Enums.HttpStatus.ok).json(customErrorResponse(error.message, error.statusCode));

    const data = catchError(Messages.MSG_INTERNAL_SERVER_ERROR, Enums.ErrorCode.exception, error.message);
    return res.json(data);
  }
};

const get = async (req: Request, res: Response): Promise<Response> => {
  try {
    const _id = req.query._id;
    let result;
    if (_id) {
      result = await getService(_id.toString());
    }

    if (result) {
      const data = success(Messages.MSG_DATA_FOUND, Enums.ErrorCode.success, result);
      return res.json(data);
    } else {
      const data = error(Messages.MSG_NO_RECORD, Enums.ErrorCode.not_found);
      return res.json(data);
    }
  } catch (error: any) {
    if (error instanceof CustomError) return res.status(Enums.HttpStatus.ok).json(customErrorResponse(error.message, error.statusCode));

    const data = catchError(Messages.MSG_INTERNAL_SERVER_ERROR, Enums.ErrorCode.exception, error.message);
    return res.json(data);
  }
};

const deleteByID = async (req: Request, res: Response): Promise<Response> => {
  try {
    const _id = req.body._id;
    const result = await deleteByIDService(_id);

    if (result?.trueOrFalse == true) {
      const data = success(Messages.MSG_DELETE_SUCCESS, Enums.ErrorCode.success, result);
      return res.json(data);
    } else {
      const data = error(Messages.MSG_NO_RECORD, Enums.ErrorCode.not_found);
      return res.json(data);
    }
  } catch (error: any) {
    if (error instanceof CustomError) return res.status(Enums.HttpStatus.ok).json(customErrorResponse(error.message, error.statusCode));

    const data = catchError(Messages.MSG_INTERNAL_SERVER_ERROR, Enums.ErrorCode.exception, error);
    return res.json(data);
  }
};

export { post, getAll, get, deleteByID };
