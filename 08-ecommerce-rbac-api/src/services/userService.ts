import userModel from '../models/user.js';
import roleModel from '../models/role.js';
import bcrypt from 'bcrypt';
import { RegisterUserDto, LoginUserDto, IUpdateUserDto, IUpdateRoleDto } from '../utils/dtos/user.dto.js';
import generateToken from '../utils/helper/helper-functions.js';
import { ErrorCode } from '../utils/helper/constants/enum.js';
import { Response } from 'express';
import { Messages } from '../utils/helper/constants/message.js';
const getAllUsers = async (page: number = 1, limit: number = 10) => {
    return await userModel.find().skip((page - 1) * limit).limit(limit);
}
const getUserById = async (id: string) => {
    if (!id) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    const user = await userModel.findById(id);
    return user;
}


const registerUser = async (userData: RegisterUserDto) => {
    const { name, email, password } = userData;
    if (!name || !email || !password) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    const user = await userModel.findOne({ email: email });
    if (user) {
        throw new Error(Messages.MSG_USER_ALREADY_EXISTS);
    }
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const defaultRole = await roleModel.findOne({ roleName: 'user' }).populate<{ roleActions: { actionName: string }[] }>({
        path: 'roleActions',
        model: 'Actions'
    });
    if (!defaultRole) {
        throw new Error(Messages.MSG_ROLE_DEFAULT_NOT_FOUND);
    }
    const newUser = {
        name: name,
        email: email,
        password: hashedPassword,
        roleId: defaultRole._id
    };

    const createdUser = await userModel.create(newUser);

    const actions = defaultRole.roleActions.map((action) => action.actionName);

    return {
        _id: createdUser._id,
        name: createdUser.name,
        email: createdUser.email,
        token: generateToken.generateToken(createdUser._id.toString(), defaultRole._id.toString())
    };
}
const loginUser = async (userData: LoginUserDto, res: Response) => {
    if (!userData.email || !userData.password) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    const user = await userModel.findOne({ email: userData.email }).populate<{ roleId: { roleName: string, roleActions: { actionName: string }[] } }>({
        path: 'roleId',
        populate: {
            path: 'roleActions',
            model: 'Actions'
        }
    });
    if (!user) {
        return ErrorCode.UNAUTHORIZED;
    }
    const isPasswordValid = await bcrypt.compare(userData.password, user.password);
    if (!isPasswordValid) {
        return ErrorCode.UNAUTHORIZED;
    }
    else {
        const actions = (user.roleId.roleActions || []).map((action) => action.actionName);
        const roleNameStr = (user.roleId).roleName || 'user';
        const token = generateToken.generateToken(user._id.toString(), user.roleId.toString());
        return {
            _id: user._id,
            name: user.name,
            email: user.email,
            token: token
        }

    }
}
const logoutUser = async (res: Response) => {
    return {
        message: Messages.MSG_LOGOUT_SUCCESS
    }
}
const updateUser = async (id: string, data: IUpdateUserDto) => {
    if (!id) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    
    if (data.password) {
        const salt = await bcrypt.genSalt(10);
        data.password = await bcrypt.hash(data.password, salt);
    }
    
    const result = await userModel.findByIdAndUpdate(id, data, { new: true });
    if (!result) throw new Error(Messages.MSG_USER_NOT_FOUND);
    return result;
}

const deleteUser = async (id: string) => {
    if (!id) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    const result = await userModel.findByIdAndDelete(id);
    if (!result) throw new Error(Messages.MSG_USER_NOT_FOUND);
    return result;
}

const updateUserRole = async (id: string, roleData: IUpdateRoleDto) => {
    if (!id || !roleData.roleId) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    
    // Verify the role actually exists
    const roleExists = await roleModel.findById(roleData.roleId);
    if (!roleExists) throw new Error(Messages.MSG_ROLE_DEFAULT_NOT_FOUND);

    const result = await userModel.findByIdAndUpdate(id, { roleId: roleData.roleId }, { new: true });
    if (!result) throw new Error(Messages.MSG_USER_NOT_FOUND);
    return result;
}

export default {
    getAllUsers,
    getUserById,
    registerUser,
    loginUser,
    logoutUser,
    updateUser,
    deleteUser,
    updateUserRole
}