import userService from "../services/userService";
import type { Request, Response } from "express";
import { RegisterUserDto, LoginUserDto } from '../utils/dtos/user.dto';
import { ErrorCode } from "../utils/helper/constants/enum";
import { Messages } from "../utils/helper/constants/message";
import catchAsync from "../utils/helper/catchAsync";

const registerUser = catchAsync(async (req: Request, res: Response) => {
  const body: RegisterUserDto = req.body;
  const result = await userService.registerUser(body);
  res.status(ErrorCode.CREATED).json({ message: Messages.MSG_USER_REGISTER_SUCCESS, data: result });
});

const loginUser = catchAsync(async (req: Request, res: Response) => {
  const body: LoginUserDto = req.body;
  const result = await userService.loginUser(body, res);
  if (result === ErrorCode.UNAUTHORIZED) {
    return res.status(ErrorCode.UNAUTHORIZED).json({ success: false, message: Messages.MSG_INVALID_CREDENTIALS });
  }
  res.status(ErrorCode.SUCCESS).json({ message: Messages.MSG_LOGIN_SUCCESS, data: result });
});
const logoutUser = catchAsync(async (req: Request, res: Response) => {
  const result = await userService.logoutUser(res);
  res.status(ErrorCode.SUCCESS).json({ message: Messages.MSG_LOGOUT_SUCCESS, data: result });
});

const getAllUsers = catchAsync(async (req: Request, res: Response) => {
  const page = req.query.page ? Number(req.query.page) : 1;
  const limit = req.query.limit ? Number(req.query.limit) : 10;
  const result = await userService.getAllUsers(page, limit);
  res.status(ErrorCode.SUCCESS).json({ message: Messages.MSG_USER_FETCHED, data: result });
});

const getUserById = catchAsync(async (req: Request, res: Response) => {
  const result = await userService.getUserById(String(req.params.id as string));
  res.status(ErrorCode.SUCCESS).json({ message: Messages.MSG_USER_FETCHED, data: result });
});

const updateUser = catchAsync(async (req: Request, res: Response) => {
  const result = await userService.updateUser(String(req.params.id as string), req.body);
  res.status(ErrorCode.SUCCESS).json({ message: Messages.MSG_USER_UPDATED, data: result });
});

const deleteUser = catchAsync(async (req: Request, res: Response) => {
  const result = await userService.deleteUser(String(req.params.id as string));
  res.status(ErrorCode.SUCCESS).json({ message: Messages.MSG_USER_DELETED, data: result });
});

const updateUserRole = catchAsync(async (req: Request, res: Response) => {
  const result = await userService.updateUserRole(String(req.params.id as string), req.body);
  res.status(ErrorCode.SUCCESS).json({ message: Messages.MSG_USER_UPDATED, data: result });
});

const userController = {
  registerUser,
  loginUser,
  getAllUsers,
  getUserById,
  logoutUser,
  updateUser,
  deleteUser,
  updateUserRole
};

export default userController;