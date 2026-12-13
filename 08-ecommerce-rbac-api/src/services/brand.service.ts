import brandModel from '../models/brand';
import { ICreateBrandDto, IUpdateBrandDto } from '../utils/dtos/brand.dto';
import { Messages } from '../utils/helper/constants/message';

const create = async (data: ICreateBrandDto) => {
    if (!data) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    return await brandModel.create(data);
}

const findAll = async (query = {}) => {
    return await brandModel.find(query);
}

const findById = async (id: string) => {
    if (!id) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    const result = await brandModel.findById(id);
    if (!result) throw new Error(Messages.MSG_BRAND_NOT_FOUND);
    return result;
}

const update = async (id: string, data: IUpdateBrandDto) => {
    if (!id || !data) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    const result = await brandModel.findByIdAndUpdate(id, data, { new: true });
    if (!result) throw new Error(Messages.MSG_BRAND_NOT_FOUND);
    return result;
}

const deleteItem = async (id: string) => {
    if (!id) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    const result = await brandModel.findByIdAndDelete(id);
    if (!result) throw new Error(Messages.MSG_BRAND_NOT_FOUND);
    return result;
}

export default {
    create,
    findAll,
    findById,
    update,
    delete: deleteItem
};
