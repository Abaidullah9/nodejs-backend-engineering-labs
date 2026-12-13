export interface CreatePermissionDto {
  permissionName: string;
  permissionDescription: string;
}

export interface UpdatePermissionDto {
  id: string;
  permissionName?: string;
  permissionDescription?: string;
}
