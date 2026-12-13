export enum ActivityFlag {
  add = 1,
  edit = 2,
  delete = 3,
  de_active = 4,
}

export enum ErrorCode {
  success = 200,
  created = 201,
  bad_request = 400,
  unauthorized = 401,
  forbidden = 403,
  not_found = 404,
  conflict = 409,
  exception = 500,
}

export enum HttpStatus {
  ok = 200,
  bad_request = 400,
  not_found = 404,
  internal_server_error = 500,
}
