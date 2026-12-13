import { HttpStatus, ErrorCode } from "./constants/enum";
import * as message from "./constants/message";

interface ApiResponse {
  error_code?: number | null;
  success?: boolean | null;
  status?: HttpStatus | null;
  total_records?: number | null;
  page_number?: number | null;
  total_pages?: number | null;
  message?: string | null;
  error_message?: any | null;
  error?: any | null;
  result?: any | null;
}

interface CustomErrorApiResponse {
  message?: string | null;
  error_code?: number | null;
  error?: any | null;
  data?: any | null;
}

const createApiResponse = (): ApiResponse => ({
  error_code: null,
  success: null,
  status: null,
  total_records: null,
  page_number: null,
  total_pages: null,
  message: null,
  error_message: null,
  result: null,
});

const createCustomErrorApiResponse = (): CustomErrorApiResponse => ({
  error_code: null,
  message: null,
  error: null,
  data: null,
});

const success = <T>(message: string, error_code: ErrorCode, data?: T): ApiResponse => {
  const response: ApiResponse = createApiResponse();
  response.error_code = error_code;
  response.success = true;
  response.status = HttpStatus.ok;
  response.message = message;
  response.result = data || null;
  return response;
};

const pagination = <T>(data: T, total_records: number, page: number, limit: number): ApiResponse => {
  const response: ApiResponse = createApiResponse();
  response.error_code = ErrorCode.success;
  response.success = true;
  response.status = HttpStatus.ok;
  response.message = message.Messages.MSG_DATA_FOUND;
  response.total_records = total_records;
  response.page_number = page;
  response.total_pages = Math.ceil(total_records / limit);
  response.result = data;
  return response;
};

const successList = <T>(list: T[] = [], message: string, error_code: ErrorCode): ApiResponse => {
  const response: ApiResponse = createApiResponse();
  response.error_code = error_code;
  response.success = true;
  response.status = HttpStatus.ok;
  response.message = message;
  response.result = list;
  return response;
};

const error = (message: string, error_code: ErrorCode, error?: any, result?: any): ApiResponse => {
  const response: ApiResponse = createApiResponse();
  response.error_code = error_code;
  response.success = false;
  response.status = HttpStatus.ok;
  response.message = message;
  response.result = result || null;
  response.error_message = error || null;
  return response;
};


const catchError = (message: string, error_code: ErrorCode, error?: any): ApiResponse => {
  const response: ApiResponse = createApiResponse();
  response.error_code = error_code;
  response.success = false;
  response.status = HttpStatus.internal_server_error;
  response.message = message;
  response.error = error || null;
  return response;
};

const customErrorResponse = (message: string, error_code: ErrorCode, data?: any, err?: any): ApiResponse => {
  const response: CustomErrorApiResponse = createCustomErrorApiResponse();
  response.error_code = error_code;
  response.message = message;
  response.error = err || null;
  response.data = data || null;
  return response;
};


export { success, pagination, successList, error, catchError, customErrorResponse };
