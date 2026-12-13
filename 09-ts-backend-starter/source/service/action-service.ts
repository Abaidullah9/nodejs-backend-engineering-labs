import { ActivityFlag } from "../utility/helper/constants/enum";
import { actionModel } from "../model/action-model";
import * as Enums from "../utility/helper/constants/enum";
import { actionDTO } from '../utility/dtos/action-dto';
import { IResponse } from '../utility/interface/response-interface';
import { boolRM } from '../utility/interface/bool-rm';


const post = async (model: actionDTO): Promise<IResponse<actionDTO>> => {
  let data;
  let errorCode: number = Number.MIN_SAFE_INTEGER;

  if (!model._id) {
    data = await actionModel.create(model);
    errorCode = Enums.ErrorCode.success;
  } else if (model._id) {
    model.action_type = ActivityFlag.edit;
    data = await actionModel.findOneAndUpdate({ _id: model._id }, model, { new: true });
    errorCode = Enums.ErrorCode.updated;
  }

  if (data) {
    return { result: data, errorCode: errorCode };
  } else {
    return { result: null, errorCode: Enums.ErrorCode.exception };
  }
};

const getAll = async (page: number, limit: number): Promise<IResponse<actionDTO[] | null>> => {
  const startIndex = (page - 1) * limit;
  const data: actionDTO[] = await actionModel
    .find({ action_type: { $ne: Enums.ActivityFlag.delete } })
    .skip(startIndex)
    .limit(limit)
    .sort({ _id: -1 })
    .lean();

  const count = await actionModel.countDocuments({ action_type: { $ne: Enums.ActivityFlag.delete } });

  return {
    totalCount: count,
    result: data,
  };
};

const get = async (_id: string): Promise<actionDTO | null> => {
  const data = await actionModel.findOne({ _id: _id, action_type: { $ne: Enums.ActivityFlag.delete } }).lean();
  if (data)
    return data;
  else
    return null;

};

const deleteByID = async (_id: string): Promise<boolRM | null> => {
  const data = await actionModel.findOneAndUpdate(
    { _id },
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
