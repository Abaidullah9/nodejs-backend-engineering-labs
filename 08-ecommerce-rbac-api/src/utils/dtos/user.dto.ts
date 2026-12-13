export interface RegisterUserDto {
  name: string;
  email: string;
  password?: string;
}

export interface LoginUserDto {
  email: string;
  password?: string;
}

export interface ICreateUserDto {
  name: string;
  email: string;
  password?: string;
  roleId?: string;
}

export interface IUpdateUserDto {
  name?: string;
  email?: string;
  password?: string;
  roleId?: string;
  isVerified?: boolean;
  isBlocked?: boolean;
}

export interface IUpdateRoleDto {
  roleId: string;
}

export interface IUserResponseDto {
  _id: string;
  name: string;
  email: string;
  roleId: string;
  isVerified: boolean;
  isBlocked: boolean;
  lastLogin?: Date;
  createdAt: Date;
  updatedAt: Date;
}
