import { Request, Response } from 'express';
import permissionService from '../services/permissionService.js';
import catchAsync from '../utils/helper/catchAsync.js';
import { CreatePermissionDto, UpdatePermissionDto } from '../utils/dtos/permission.dto.js';
import { ErrorCode } from '../utils/helper/constants/enum.js';
import { Messages } from '../utils/helper/constants/message.js';

const createPermission = catchAsync(async (req: Request, res: Response) => {
    const body: CreatePermissionDto = req.body;
    const result = await permissionService.createPermission(body);
    res.status(ErrorCode.CREATED).json({ message: Messages.MSG_PERMISSION_CREATED, data: result });
});

const getPermissions = catchAsync(async (req: Request, res: Response) => {
    const page = req.query.page ? Number(req.query.page) : 1;
    const limit = req.query.limit ? Number(req.query.limit) : 10;
    const result = await permissionService.getPermissions(page, limit);
    res.status(ErrorCode.SUCCESS).json({ message: Messages.MSG_PERMISSION_FETCHED, data: result });
});

const updatePermission = catchAsync(async (req: Request, res: Response) => {
    const body: UpdatePermissionDto = {
        id: String(req.params.id as string),
        permissionName: req.body.permissionName,
        permissionDescription: req.body.permissionDescription
    };
    const result = await permissionService.updatePermission(body);
    res.status(ErrorCode.SUCCESS).json({ message: Messages.MSG_PERMISSION_UPDATED, data: result });
});

const deletePermission = catchAsync(async (req: Request, res: Response) => {
    const result = await permissionService.deletePermission(String(req.params.id as string));
    res.status(ErrorCode.SUCCESS).json({ message: Messages.MSG_PERMISSION_DELETED, data: result });
});

export default {
    createPermission,
    getPermissions,
    updatePermission,
    deletePermission
};
