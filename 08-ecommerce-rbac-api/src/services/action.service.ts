import actionModel from '../models/action';
import { ICreateActionDto, IUpdateActionDto } from '../utils/dtos/action.dto';
import { Messages } from '../utils/helper/constants/message';

const create = async (data: ICreateActionDto) => {
    if (!data) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    return await actionModel.create(data);
}

const findAll = async (query = {}) => {
    return await actionModel.find(query);
}

const findById = async (id: string) => {
    if (!id) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    const result = await actionModel.findById(id);
    if (!result) throw new Error(Messages.MSG_ACTION_NOT_FOUND);
    return result;
}

const update = async (id: string, data: IUpdateActionDto) => {
    if (!id || !data) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    const result = await actionModel.findByIdAndUpdate(id, data, { new: true });
    if (!result) throw new Error(Messages.MSG_ACTION_NOT_FOUND);
    return result;
}

const deleteItem = async (id: string) => {
    if (!id) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    const result = await actionModel.findByIdAndDelete(id);
    if (!result) throw new Error(Messages.MSG_ACTION_NOT_FOUND);
    return result;
}

export default {
    create,
    findAll,
    findById,
    update,
    delete: deleteItem
};
