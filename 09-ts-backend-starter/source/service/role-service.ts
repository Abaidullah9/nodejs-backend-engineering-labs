// import mongoose from 'mongoose';
import { ActivityFlag } from "../utility/helper/constants/enum";
import { roleModel } from "../model/role-model";
import * as Enums from "../utility/helper/constants/enum";
import { roleDTO } from '../utility/dtos/role-dto';
import { IResponse } from '../utility/interface/response-interface';
import { boolRM } from '../utility/interface/bool-rm';


const post = async (model: roleDTO): Promise<IResponse<roleDTO>> => {
  let data;
  let errorCode: number = Number.MIN_SAFE_INTEGER;

  if (!model._id) {
    // model._id = new mongoose.Types.ObjectId();
    data = await roleModel.create(model);
    errorCode = Enums.ErrorCode.success;
  } else if (model._id) {
    model.action_type = ActivityFlag.edit;
    data = await roleModel.findOneAndUpdate({ _id: model._id }, model, { new: true });
    errorCode = Enums.ErrorCode.updated;
  }

  if (data) {
    return { result: data, errorCode: errorCode };
  } else {
    return { result: null, errorCode: Enums.ErrorCode.exception };
  }
};

const getAll = async (page: number, limit: number): Promise<IResponse<roleDTO[] | null>> => {
  const startIndex = (page - 1) * limit;
  const data: roleDTO[] = await roleModel
    .find({ action_type: { $ne: Enums.ActivityFlag.delete } })
    .skip(startIndex)
    .limit(limit)
    .sort({ _id: -1 })
    .lean();

  const count = await roleModel.countDocuments({ action_type: { $ne: Enums.ActivityFlag.delete } });

  return {
    totalCount: count,
    result: data,
  };
};

const get = async (_id: string): Promise<roleDTO | null> => {
  const data = await roleModel.findOne({ _id: _id, action_type: { $ne: Enums.ActivityFlag.delete } }).lean();
  if (data)
    return data;
  else
    return null;

};

const deleteByID = async (_id: string): Promise<boolRM | null> => {
  const data = await roleModel.findOneAndUpdate(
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

export { post, getAll, get, deleteByID };
