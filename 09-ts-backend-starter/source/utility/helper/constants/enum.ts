export enum ActivityFlag {
  add = 1,
  edit = 2,
  delete = 3,
  de_active = 4,
}

export enum ResponseCode {
  success = 0,
  updated = 1,
  failed = 2,
  exist = 3,
  not_exist = 4,
  exception = 5,
  not_verified = 6,
  token_required = 7,
  token_invalid = 8,
  bad_request = 8,
}

export enum ErrorCode {
  //Success codes
  success = 200, //OK(standard successful HTTP request)
  created = 201, //Resource created successfully
  accepted = 202, //Request accepted for processing
  updated = 204, //Success but no content to return ('updated')

  //Client error codes
  bad_request = 400, //General client error('failed')
  unauthorized = 401, //Authentication needed('token_required' and 'token_invalid')
  payment_required = 402,
  forbidden = 403, //Authenticated but not authorized('access_restricted')
  not_found = 404, //Resource not found('not_exist')
  conflict = 409, //Resource conflict('exist')
  not_verified = 422, //Validation errors (can't proccess request - user email/profile not verified or missing)
  limit_exceed = 429, //Rate limiting('limit_exceed')
  locked = 423, //Resource locked
  failed_dependency = 424, //Failed dependency('incomplete_profile')

  //Server error codes
  internal_server_error = 500,
  not_implemented = 501, //Feature not implemented
  service_unavailable = 503, //Service temporarily unavailable
  gateway_timeout = 504, //Upstream service timeout

  //Custom logic codes
  exception = 500,
  invalid_data = 400,
  duplicate = 409, //Duplicate data
}

export enum ResponseType {
  nothing = 0,
  single = 1,
  list = 2,
}

export enum FeaturedType {
  featured = 0,
  not_featured = 1,
}

export enum RoleType {
  customer = 0,
  employee = 1,
  receptionist = 2,
  system_user = 3,
}

export enum HttpStatus {
  ok = 200,
  bad_request = 400,
  not_found = 404,
  internal_server_error = 500,
}

export enum NotFound {
  Id = 20,
  Code = 21,
  Time = 22,
  Email = 23,
  Password = 24,
}

export enum IsVerified {
  verified = "verified",
  unVerified = "un-verified",
}

export enum Gender {
  male = "Male",
  female = "Female",
  other = "Other",
}

export enum YesNo {
  no = 0,
  yes = 1,
}
