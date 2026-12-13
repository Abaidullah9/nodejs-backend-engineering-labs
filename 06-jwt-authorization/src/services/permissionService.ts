import permissionModel from '../models/permissions';
const createPermission = async (name : string, description : string) => {
    const permission = await permissionModel.create({ name, description });
    return permission;
}
const getPermissionByName = async (name : string) => {
    const permission = await permissionModel.findOne({ name });
    return permission;
}
export default { createPermission, getPermissionByName };
