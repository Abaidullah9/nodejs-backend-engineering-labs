import roleModel from '../models/role.js';
import { ICreateRoleDto, IUpdateRoleDto, CreateRolePermissionDto } from '../utils/dtos/role.dto.js';
import { Messages } from '../utils/helper/constants/message.js';

const createRole = async (data: ICreateRoleDto) => {
    if (!data.roleName) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    return await roleModel.create(data);
};

const getRoles = async (page: number = 1, limit: number = 10) => {
    return await roleModel.find().skip((page - 1) * limit).limit(limit);
};

const updateRole = async (data: IUpdateRoleDto & { id: string }) => {
    if (!data.id) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    const result = await roleModel.findByIdAndUpdate(data.id, data, { new: true });
    if (!result) throw new Error(Messages.MSG_ROLE_NOT_FOUND);
    return result;
};

const deleteRole = async (id: string) => {
    if (!id) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    const result = await roleModel.findByIdAndDelete(id);
    if (!result) throw new Error(Messages.MSG_ROLE_NOT_FOUND);
    return result;
};

const assignPermission = async (data: CreateRolePermissionDto) => {
    if (!data.roleId || !data.permissions || !Array.isArray(data.permissions)) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    const result = await roleModel.findByIdAndUpdate(
        data.roleId,
        { $addToSet: { roleActions: { $each: data.permissions } } },
        { new: true }
    );
    if (!result) throw new Error(Messages.MSG_ROLE_NOT_FOUND);
    return result;
};

const removePermission = async (roleId: string, permissionId: string) => {
    if (!roleId || !permissionId) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    const result = await roleModel.findByIdAndUpdate(
        roleId,
        { $pull: { roleActions: permissionId } },
        { new: true }
    );
    if (!result) throw new Error(Messages.MSG_ROLE_NOT_FOUND);
    return result;
};

export default {
    createRole,
    getRoles,
    updateRole,
    deleteRole,
    assignPermission,
    removePermission
};
