import actionModel from '../models/action.js';
import { CreatePermissionDto, UpdatePermissionDto } from '../utils/dtos/permission.dto.js';
import { Messages } from '../utils/helper/constants/message.js';

const createPermission = async (data: CreatePermissionDto) => {
    if (!data.permissionName || !data.permissionDescription) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    const result = await actionModel.create({
        actionName: data.permissionName,
        actionDescription: data.permissionDescription
    });

    if (!result) throw new Error(Messages.MSG_PERMISSION_NOT_CREATED);
    return result;

};

const getPermissions = async (page: number = 1, limit: number = 10) => {
    return await actionModel.find().skip((page - 1) * limit).limit(limit);
};

const updatePermission = async (data: UpdatePermissionDto) => {
    if (!data.id) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    const result = await actionModel.findByIdAndUpdate(
        data.id,
        { actionName: data.permissionName, actionDescription: data.permissionDescription },
        { new: true }
    );
    if (!result) throw new Error(Messages.MSG_PERMISSION_NOT_FOUND);
    return result;
};

const deletePermission = async (id: string) => {
    if (!id) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    const result = await actionModel.findByIdAndDelete(id);
    if (!result) throw new Error(Messages.MSG_PERMISSION_NOT_FOUND);
    return result;
};

export default {
    createPermission,
    getPermissions,
    updatePermission,
    deletePermission
};
