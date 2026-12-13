import { ErrorCode } from './constants/enum';
import { Messages } from './constants/message';

export class CustomError extends Error {
  public statusCode: number;
  public data: any;

  constructor(message: string, statusCode: number, data: any = null) {
    super(message);
    this.statusCode = statusCode;
    this.data = data;
    Object.setPrototypeOf(this, CustomError.prototype);
  }
}

export const Errors = {
  badRequest: new CustomError('Bad request: Invalid argument/invalid request payload', ErrorCode.bad_request),
  notFound: new CustomError('Id/record not found', ErrorCode.not_found),
  unauthorized: new CustomError('Invalid credentials', ErrorCode.unauthorized),
  conflict: new CustomError('Record Already Exist', ErrorCode.conflict),
  exception: new CustomError('Exception occured', ErrorCode.exception),
  Room: {
    notAvailable: new CustomError(Messages.MSG_ROOM_NOT_AVAILABLE, ErrorCode.conflict),
  },
};

export function createDataCustomError(msg: string, statusCode: number, data: any) {
  return new CustomError(msg, statusCode, data);
}
