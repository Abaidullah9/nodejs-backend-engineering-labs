import sizeModel from '../models/size';
import { ICreateSizeDto, IUpdateSizeDto } from '../utils/dtos/size.dto';
import { Messages } from '../utils/helper/constants/message';

const create = async (data: ICreateSizeDto) => {
    if (!data) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    return await sizeModel.create(data);
}

const findAll = async (query = {}) => {
    return await sizeModel.find(query);
}

const findById = async (id: string) => {
    if (!id) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    const result = await sizeModel.findById(id);
    if (!result) throw new Error(Messages.MSG_SIZE_NOT_FOUND);
    return result;
}

const update = async (id: string, data: IUpdateSizeDto) => {
    if (!id || !data) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    const result = await sizeModel.findByIdAndUpdate(id, data, { new: true });
    if (!result) throw new Error(Messages.MSG_SIZE_NOT_FOUND);
    return result;
}

const deleteItem = async (id: string) => {
    if (!id) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    const result = await sizeModel.findByIdAndDelete(id);
    if (!result) throw new Error(Messages.MSG_SIZE_NOT_FOUND);
    return result;
}

export default {
    create,
    findAll,
    findById,
    update,
    delete: deleteItem
};
