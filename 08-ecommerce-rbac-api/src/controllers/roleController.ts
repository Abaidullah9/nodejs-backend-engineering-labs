import { Request, Response } from 'express';
import roleService from '../services/roleService.js';
import catchAsync from '../utils/helper/catchAsync.js';
import { ICreateRoleDto, IUpdateRoleDto, CreateRolePermissionDto } from '../utils/dtos/role.dto.js';
import { ErrorCode } from '../utils/helper/constants/enum.js';
import { Messages } from '../utils/helper/constants/message.js';

const createRole = catchAsync(async (req: Request, res: Response) => {
    const body: ICreateRoleDto = req.body;
    const result = await roleService.createRole(body);
    res.status(ErrorCode.CREATED).json({ message: Messages.MSG_ROLE_CREATED, data: result });
});

const getRoles = catchAsync(async (req: Request, res: Response) => {
    const page = req.query.page ? Number(req.query.page) : 1;
    const limit = req.query.limit ? Number(req.query.limit) : 10;
    const result = await roleService.getRoles(page, limit);
    res.status(ErrorCode.SUCCESS).json({ message: Messages.MSG_ROLE_FETCHED, data: result });
});

const updateRole = catchAsync(async (req: Request, res: Response) => {
    const body = {
        id: String(req.params.id as string),
        roleName: req.body.roleName,
        roleDescription: req.body.roleDescription
    } as IUpdateRoleDto & { id: string };
    const result = await roleService.updateRole(body);
    res.status(ErrorCode.SUCCESS).json({ message: Messages.MSG_ROLE_UPDATED, data: result });
});

const deleteRole = catchAsync(async (req: Request, res: Response) => {
    const result = await roleService.deleteRole(String(req.params.id as string));
    res.status(ErrorCode.SUCCESS).json({ message: Messages.MSG_ROLE_DELETED, data: result });
});

const assignPermission = catchAsync(async (req: Request, res: Response) => {
    const body: CreateRolePermissionDto = {
        roleId: String(req.params.id as string),
        permissions: req.body.permissions
    };
    const result = await roleService.assignPermission(body);
    res.status(ErrorCode.CREATED).json({ message: Messages.MSG_ROLE_PERMISSION_ASSIGNED, data: result });
});

const removePermission = catchAsync(async (req: Request, res: Response) => {
    const roleId = String(req.params.id as string);
    const permissionId = String(req.params.permissionId);
    const result = await roleService.removePermission(roleId, permissionId);
    res.status(ErrorCode.SUCCESS).json({ message: Messages.MSG_ROLE_PERMISSION_REMOVED, data: result });
});

export default {
    createRole,
    getRoles,
    updateRole,
    deleteRole,
    assignPermission,
    removePermission
};
