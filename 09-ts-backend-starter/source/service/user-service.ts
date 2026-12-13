import jwt, { SignOptions } from "jsonwebtoken";
import { ActivityFlag } from "../utility/helper/constants/enum";
import { userModel } from "../model/user-model";
import * as Enums from "../utility/helper/constants/enum";
import bcrypt from "bcrypt";
import { userDTO } from '../utility/dtos/user-dto';
import { IResponse } from '../utility/interface/response-interface';
import { boolRM } from '../utility/interface/bool-rm';
import { createDataCustomError, Errors } from "../utility/helper/custom-errors";
import { HelperFunctions } from "../utility/helper/helper-function";
import { Messages } from "../utility/helper/constants/message";
import mongoose from "mongoose";


const post = async (model: userDTO): Promise<IResponse<userDTO>> => {
  let data;
  let errorCode: number = Number.MIN_SAFE_INTEGER;

  //to save password in incripted form
  let hashPassword = bcrypt.hashSync(model.password as string, 8);
  model.password = hashPassword;

  if (!model._id) {
    data = await userModel.create(model);
    errorCode = Enums.ErrorCode.success;
  } else if (model._id) {
    model.action_type = ActivityFlag.edit;
    data = await userModel.findOneAndUpdate({ _id: model._id }, model, { new: true });
    errorCode = Enums.ErrorCode.updated;
  }

  if (data) {
    return { result: data, errorCode: errorCode };
  } else {
    return { result: null, errorCode: Enums.ErrorCode.exception };
  }
};

const getAll = async (page: number, limit: number): Promise<IResponse<userDTO[] | null>> => {
  const startIndex = (page - 1) * limit;
  const data: userDTO[] = await userModel
    .find({ action_type: { $ne: Enums.ActivityFlag.delete } })
    .skip(startIndex)
    .limit(limit)
    .sort({ _id: -1 })
    .lean();

  const count = await userModel.countDocuments({ action_type: { $ne: Enums.ActivityFlag.delete } });

  return {
    totalCount: count,
    result: data,
  };
};

const get = async (_id: string): Promise<userDTO | null> => {
  if (!_id || !mongoose.isValidObjectId(_id)) throw Errors.badRequest;
  const data = await userModel.findOne({ _id: _id, action_type: { $ne: Enums.ActivityFlag.delete } }).lean();
  return data;
};

const deleteByID = async (_id: string): Promise<boolRM | null> => {
  const data = await userModel.findOneAndUpdate(
    { _id: _id },
    { $set: { action_type: ActivityFlag.delete } },
    { new: true, select: 'action_type' }
  );

  const result: boolRM = { trueOrFalse: false };
  if (data) {
    result.trueOrFalse = true;
  }
  return result;
};


// const signup = async (model: userDTO, file?: any): Promise<IResponse<userDTO>> => {
//   let data;
//   let errorCode: number = Number.MIN_SAFE_INTEGER;

//   if (model.email && model.password) {
//     if (file) model.profile_image = Path.USER_IMAGE + "/" + file.filename;

//     //to save password in incripted form
//     let hashPassword = bcrypt.hashSync(model.password as string, 8);
//     model.password = hashPassword;

//     const isAlreadyExist: userDTO | null = await userModel.findOne({ email: model.email, password: { $ne: null }, action_type: { $ne: Enums.ActivityFlag.delete } }).lean();
//     if (isAlreadyExist && isAlreadyExist?.is_verified == Enums.IsVerified.verified) {
//       HelperFunctions.deleteFileIfExists(model.profile_image ?? "");
//       return { result: null, errorCode: Enums.ErrorCode.conflict }
//     }

//     model.code = HelperFunctions.generateCode();
//     model.code_generation_time = new Date();

//     if (isAlreadyExist) { //if email already exist but not verified
//       HelperFunctions.deleteFileIfExists(isAlreadyExist.profile_image ?? ""); //dlete the prev image file if the user is unverified but exists
//       // const updatedData: Partial<userDTO> = { password: model.password, code: model.code, code_generation_time: model.code_generation_time, action_type: Enums.ActivityFlag.edit };
//       const { email, ...restData } = model;
//       data = await userModel.findOneAndUpdate({ email: email }, restData, { new: true }).lean();
//       errorCode = Enums.ErrorCode.not_verified;
//     }
//     else {
//       //creating stripe customer
//       const stripeCustomerObj = { name: model?.name, email: model?.email };
//       const stripeCustomerRes = await createStripeCustomer(stripeCustomerObj);
//       model.stripe_customer_id = stripeCustomerRes?.result?.id;

//       data = await userModel.create(model as userDTO);
//       errorCode = Enums.ErrorCode.success;
//     }

//     await HelperFunctions.sendEmail({ email: model.email, code: model.code });
//   }

//   return { result: data ?? null, errorCode: errorCode ?? Enums.ErrorCode.exception };
// };


const login = async (email: string, password: string): Promise<IResponse<userDTO | any>> => {
  if (!email || !password) throw Errors.badRequest;

  const user = await userModel
    .findOne({ email, action_type: { $ne: Enums.ActivityFlag.delete } }, { __v: 0 })
    .populate("role_id", "")
    .lean();

  if (!user) throw Errors.notFound;

  const isMatch = await bcrypt.compare(password, user.password ?? "");
  if (!isMatch) throw Errors.unauthorized;

  const TOKEN_KEY = process.env.TOKEN_KEY!;
  const expiresIn: SignOptions["expiresIn"] = (process.env.TOKEN_TIME ?? "120m") as SignOptions["expiresIn"];

  const token = jwt.sign({ user_id: user._id }, TOKEN_KEY, { expiresIn });

  return { result: user, token };
};

const verifyOtp = async (email: string, otp: string): Promise<IResponse<any>> => {
  if (!email || !otp) throw Errors.badRequest;

  const data: userDTO | null = await userModel.findOne({ email, code: { $ne: null }, action_type: { $ne: Enums.ActivityFlag.delete } }).lean();
  if (!data) throw Errors.notFound;

  const timeDiff = HelperFunctions.timeDifference(new Date(), new Date(data.code_generation_time ?? 0));
  if (timeDiff > 3) {
    await generateOtp(email);
    throw createDataCustomError(Messages.MSG_EXPIRED_CODE_AND_NEW_GENERATED, Enums.ErrorCode.not_verified, { email })
    // return { result: null, errorCode: Enums.ErrorCode.not_verified }
  }
  else if (data.code != otp) throw Errors.User.invalidCode;

  const updatedData: userDTO | null = await userModel.findOneAndUpdate({ email: email }, { is_verified: Enums.IsVerified.verified, code: null, code_generation_time: null }, { new: true }).lean();

  // Generate a JWT token
  let token;
  const TOKEN_KEY = process.env.TOKEN_KEY as string;
  const expiresIn: SignOptions['expiresIn'] = (process.env.TOKEN_TIME || '120m') as SignOptions['expiresIn'];

  if (!TOKEN_KEY) {
    throw new Error('TOKEN_KEY error in environment variables');
  }
  if (TOKEN_KEY && expiresIn) {
    token = jwt?.sign({ user_id: updatedData?._id }, TOKEN_KEY, {
      expiresIn: expiresIn,
    });
  };

  return { result: { token }, errorCode: Enums.ErrorCode.success };
};


const generateOtp = async (email: string, isForgetPsswordFlow: boolean = false): Promise<IResponse<any>> => {
  const data: userDTO | null = await userModel.findOne({ email, action_type: { $ne: Enums.ActivityFlag.delete } }).lean();

  if (!data) throw Errors.notFound; //return { result: null, errorCode: Enums.ErrorCode.not_found };

  let updateCodeData = { code: HelperFunctions.generateCode(), code_generation_time: new Date() };
  await userModel.findOneAndUpdate({ email }, updateCodeData, { new: true });
  await HelperFunctions.sendEmail({ email, code: updateCodeData.code }, isForgetPsswordFlow || false);
  return { result: null, errorCode: Enums.ErrorCode.success }
};

const changePassword = async (model: { _id: string, old_password: string, new_password: string }): Promise<IResponse<userDTO | null>> => {

  const data: userDTO | null = await userModel.findOne({ _id: model._id, action_type: { $ne: Enums.ActivityFlag.delete } }).lean();

  if (!data) throw Errors.notFound;

  const checkOldPass = await bcrypt.compare(model.old_password, data?.password as string);
  if (!checkOldPass) throw Errors.User.invalidDataMatch;


  let hashPassword = bcrypt.hashSync(model.new_password as string, 8);
  model.new_password = hashPassword;
  const updatedData = await userModel.findOneAndUpdate({ _id: model._id }, { password: model.new_password }, { new: true }).lean();

  return { result: updatedData, errorCode: Enums.ErrorCode.success }
};


const forgetPassword = async (email: string): Promise<IResponse<userDTO | null>> => {
  const data: userDTO | null = await userModel.findOne({ email: email, action_type: { $ne: Enums.ActivityFlag.delete } }).lean();
  if (!data) throw Errors.notFound;

  const otp = await generateOtp(email, true);
  return { result: otp.result, errorCode: otp.errorCode }
};


const resetPassword = async (model: { user_id: string, new_password: string }): Promise<IResponse<userDTO | null>> => {
  let hashPassword = bcrypt.hashSync(model.new_password as string, 8);
  model.new_password = hashPassword;
  const data: userDTO | null = await userModel.findOneAndUpdate({ _id: model.user_id, action_type: { $ne: Enums.ActivityFlag.delete } }, { password: model.new_password }, { new: true }).lean();

  if (!data) throw Errors.notFound;
  return { result: data as any, errorCode: Enums.ErrorCode.success }
};


export {
  post,
  getAll,
  get,
  deleteByID,
  // signup, 
  login,
  verifyOtp,
  generateOtp,
  changePassword,
  forgetPassword,
  resetPassword,
};
