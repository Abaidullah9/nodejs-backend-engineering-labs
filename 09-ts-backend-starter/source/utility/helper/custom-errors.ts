import { ErrorCode } from "./constants/enum";
import { Messages } from "./constants/message";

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
  //client errors
  badRequest: new CustomError("Bad request: Invalid argument/invalid request payload", ErrorCode.bad_request),
  notFound: new CustomError("Id/record not found", ErrorCode.not_found),
  conflict: new CustomError("Record Already Exist", ErrorCode.conflict),
  idRequired: new CustomError("A valid Id required", ErrorCode.bad_request),
  exception: new CustomError("Exception occured", ErrorCode.exception),
  unauthorized: new CustomError("Invalid credentials", ErrorCode.unauthorized),
  notVerified: new CustomError("Validation failed! user email/profile not verified or missing", ErrorCode.not_verified),
  paymentRequired: new CustomError("Payment required!", ErrorCode.payment_required),
  forbidden: new CustomError("Access restricted! not authorized", ErrorCode.forbidden),
  limitExceed: new CustomError("Available limit has exceeded", ErrorCode.limit_exceed),
  locked: new CustomError("Resource locked", ErrorCode.locked),
  failedDependency: new CustomError("Failed dependency/Incomplete_profile", ErrorCode.failed_dependency),
  //server errors
  internalServerError: new CustomError("Internal Server Error", ErrorCode.internal_server_error),
  notImplemented: new CustomError("Feature not implemented", ErrorCode.not_implemented),
  serviceUnavailable: new CustomError("Service temporarily unavailable", ErrorCode.service_unavailable),
  gatewayTimeout: new CustomError("Upstream service timeout", ErrorCode.gateway_timeout),

  //specified errors
  User: {
    notFound: new CustomError("User not exist", ErrorCode.not_found),
    IdNotFound: new CustomError("A valid Id User required", ErrorCode.not_found),
    invalidCode: new CustomError(Messages.MSG_INVALID_CODE, ErrorCode.invalid_data),
    invalidDataMatch: new CustomError("Given data/information is not valid", ErrorCode.not_verified),
  },
};

export function createDataCustomError(msg: string, statusCode: number, data: any) {
  return new CustomError(msg, statusCode, data);
}
