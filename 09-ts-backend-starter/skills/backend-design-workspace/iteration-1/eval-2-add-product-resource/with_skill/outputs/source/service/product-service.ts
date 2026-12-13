import { productModel } from "../model/product-model";
import { ActivityFlag } from "../utility/helper/constants/enum";
import * as Enums from "../utility/helper/constants/enum";
import { productDTO } from '../utility/dtos/product-dto';
import { IResponse } from '../utility/interface/response-interface';
import { boolRM } from '../utility/interface/bool-rm';
import { Errors } from "../utility/helper/custom-errors";
import mongoose from "mongoose";

const NOT_DELETED = { action_type: { $ne: Enums.ActivityFlag.delete } };

const post = async (model: productDTO): Promise<IResponse<productDTO>> => {
  let data;
  let errorCode: number = Number.MIN_SAFE_INTEGER;

  if (!model._id) {
    data = await productModel.create(model);
    errorCode = Enums.ErrorCode.success;
  } else if (model._id) {
    model.action_type = ActivityFlag.edit;
    data = await productModel.findOneAndUpdate({ _id: model._id }, model, { new: true });
    errorCode = Enums.ErrorCode.updated;
  }

  if (data) {
    return { result: data, errorCode: errorCode };
  } else {
    return { result: null, errorCode: Enums.ErrorCode.exception };
  }
};

const getAll = async (page: number, limit: number): Promise<IResponse<productDTO[] | null>> => {
  const startIndex = (page - 1) * limit;
  const data: productDTO[] = await productModel
    .find(NOT_DELETED)
    .skip(startIndex)
    .limit(limit)
    .sort({ _id: -1 })
    .lean();

  const count = await productModel.countDocuments(NOT_DELETED);

  return {
    totalCount: count,
    result: data,
  };
};

const get = async (_id: string): Promise<productDTO | null> => {
  if (!_id || !mongoose.isValidObjectId(_id)) throw Errors.badRequest;
  const data = await productModel.findOne({ _id: _id, ...NOT_DELETED }).lean();
  if (!data) throw Errors.notFound;
  return data;
};

const deleteByID = async (_id: string): Promise<boolRM | null> => {
  if (!_id || !mongoose.isValidObjectId(_id)) throw Errors.badRequest;
  const data = await productModel.findOneAndUpdate(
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
