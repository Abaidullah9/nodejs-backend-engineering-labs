import jwt from "jsonwebtoken"
import mongoose from "mongoose";
import { ErrorCode } from "./constants/enum";
import { Messages } from "./constants/message";
import { Request, Response } from "express";


const generateToken = (userId: string, roleId: string) => {
  const token = jwt.sign({
    userId: userId,
    roleId: roleId
  }, process.env.JWT_SECRET!, { expiresIn: '10h' });
  return token;
}

const HandleError = (res: Response, err: unknown) =>
  res.status(ErrorCode.BAD_REQUEST).json({ message: err instanceof Error ? err.message : Messages.MSG_INTERNAL_SERVER_ERROR });

const toObjectId = (id: string) => {
  return new mongoose.Types.ObjectId(id);
}

export default {
  generateToken,
  HandleError,
  toObjectId
}