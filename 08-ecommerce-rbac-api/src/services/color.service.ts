import colorModel from '../models/color';
import { ICreateColorDto, IUpdateColorDto } from '../utils/dtos/color.dto';
import { Messages } from '../utils/helper/constants/message';

const create = async (data: ICreateColorDto) => {
    if (!data) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    return await colorModel.create(data);
}

const findAll = async (query = {}) => {
    return await colorModel.find(query);
}

const findById = async (id: string) => {
    if (!id) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    const result = await colorModel.findById(id);
    if (!result) throw new Error(Messages.MSG_COLOR_NOT_FOUND);
    return result;
}

const update = async (id: string, data: IUpdateColorDto) => {
    if (!id || !data) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    const result = await colorModel.findByIdAndUpdate(id, data, { new: true });
    if (!result) throw new Error(Messages.MSG_COLOR_NOT_FOUND);
    return result;
}

const deleteItem = async (id: string) => {
    if (!id) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    const result = await colorModel.findByIdAndDelete(id);
    if (!result) throw new Error(Messages.MSG_COLOR_NOT_FOUND);
    return result;
}

export default {
    create,
    findAll,
    findById,
    update,
    delete: deleteItem
};
