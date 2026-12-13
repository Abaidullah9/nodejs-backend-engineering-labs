export interface ICreateRoleDto {
  roleName: string;
  roleActions: string[]; // Array of Action ObjectIds as strings
}

export interface IUpdateRoleDto {
  roleName?: string;
  roleActions?: string[];
}

export interface IRoleResponseDto {
  _id: string;
  roleName: string;
  roleActions: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateRolePermissionDto {
  roleId: string;
  permissions: string[];
}
