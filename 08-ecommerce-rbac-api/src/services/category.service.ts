import categoryModel from '../models/category';
import { ICreateCategoryDto, IUpdateCategoryDto } from '../utils/dtos/category.dto';
import { Messages } from '../utils/helper/constants/message';

const create = async (data: ICreateCategoryDto) => {
    if (!data) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    return await categoryModel.create(data);
}

const findAll = async (query = {}) => {
    return await categoryModel.find(query);
}

const findById = async (id: string) => {
    if (!id) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    const result = await categoryModel.findById(id);
    if (!result) throw new Error(Messages.MSG_CATEGORY_NOT_FOUND);
    return result;
}

const update = async (id: string, data: IUpdateCategoryDto) => {
    if (!id || !data) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    const result = await categoryModel.findByIdAndUpdate(id, data, { new: true });
    if (!result) throw new Error(Messages.MSG_CATEGORY_NOT_FOUND);
    return result;
}

const deleteItem = async (id: string) => {
    if (!id) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    const result = await categoryModel.findByIdAndDelete(id);
    if (!result) throw new Error(Messages.MSG_CATEGORY_NOT_FOUND);
    return result;
}

export default {
    create,
    findAll,
    findById,
    update,
    delete: deleteItem
};
