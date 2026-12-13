import { roomModel } from '../model/room-model';
import * as Enums from '../utility/helper/constants/enum';
import { roomDTO } from '../utility/dtos/room-dto';
import { IResponse } from '../utility/interface/response-interface';
import { Errors } from '../utility/helper/custom-errors';
import mongoose from 'mongoose';

const NOT_DELETED = { action_type: { $ne: Enums.ActivityFlag.delete } };

const post = async (model: roomDTO): Promise<IResponse<roomDTO>> => {
  let data;
  let errorCode: number = Enums.ErrorCode.success;

  if (!model._id) {
    data = await roomModel.create(model);
  } else {
    model.action_type = Enums.ActivityFlag.edit;
    data = await roomModel.findOneAndUpdate({ _id: model._id }, model, { new: true });
    errorCode = Enums.ErrorCode.success;
  }

  if (!data) throw Errors.exception;
  return { result: data, errorCode };
};

const getAll = async (page: number, limit: number): Promise<IResponse<roomDTO[] | null>> => {
  const filter = NOT_DELETED;
  const data: roomDTO[] = await roomModel
    .find(filter)
    .skip((page - 1) * limit)
    .limit(limit)
    .sort({ _id: -1 })
    .lean();

  const count = await roomModel.countDocuments(filter);
  return { totalCount: count, result: data };
};

const get = async (_id: string): Promise<roomDTO | null> => {
  if (!_id || !mongoose.isValidObjectId(_id)) throw Errors.badRequest;
  const data = await roomModel.findOne({ _id, ...NOT_DELETED }).lean();
  if (!data) throw Errors.notFound;
  return data;
};

const deleteByID = async (_id: string): Promise<{ trueOrFalse: boolean } | null> => {
  if (!_id || !mongoose.isValidObjectId(_id)) throw Errors.badRequest;
  const data = await roomModel.findOneAndUpdate(
    { _id },
    { $set: { action_type: Enums.ActivityFlag.delete } },
    { new: true, select: 'action_type' }
  );
  return { trueOrFalse: data != null };
};

export { post, getAll, get, deleteByID };
