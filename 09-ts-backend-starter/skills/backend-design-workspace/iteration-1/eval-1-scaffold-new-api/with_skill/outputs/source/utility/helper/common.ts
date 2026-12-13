import { HttpStatus, ErrorCode } from './constants/enum';
import * as message from './constants/message';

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

const base = (): ApiResponse => ({
  error_code: null, success: null, status: null,
  total_records: null, page_number: null, total_pages: null,
  message: null, error_message: null, error: null, result: null,
});

const success = <T>(msg: string, error_code: ErrorCode, data?: T): ApiResponse => {
  const r = base();
  r.error_code = error_code; r.success = true; r.status = HttpStatus.ok;
  r.message = msg; r.result = data || null;
  return r;
};

const error = (msg: string, error_code: ErrorCode, err?: any): ApiResponse => {
  const r = base();
  r.error_code = error_code; r.success = false; r.status = HttpStatus.ok;
  r.message = msg; r.error_message = err || null;
  return r;
};

const pagination = <T>(data: T, total_records: number, page: number, limit: number): ApiResponse => {
  const r = base();
  r.error_code = ErrorCode.success; r.success = true; r.status = HttpStatus.ok;
  r.message = message.Messages.MSG_DATA_FOUND;
  r.total_records = total_records; r.page_number = page;
  r.total_pages = Math.ceil(total_records / limit); r.result = data;
  return r;
};

const catchError = (msg: string, error_code: ErrorCode, err?: any): ApiResponse => {
  const r = base();
  r.error_code = error_code; r.success = false; r.status = HttpStatus.internal_server_error;
  r.message = msg; r.error = err || null;
  return r;
};

const customErrorResponse = (msg: string, error_code: ErrorCode, data?: any, err?: any): ApiResponse => {
  const r = base();
  r.error_code = error_code; r.message = msg; r.error = err || null; r.result = data || null;
  return r;
};

export { success, error, pagination, catchError, customErrorResponse };
