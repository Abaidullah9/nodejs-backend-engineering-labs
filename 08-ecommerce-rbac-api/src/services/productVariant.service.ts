import productVariantModel from '../models/productVariant';
import { ICreateProductVariantDto, IUpdateProductVariantDto } from '../utils/dtos/productVariant.dto';
import { Messages } from '../utils/helper/constants/message';

const create = async (data: ICreateProductVariantDto) => {
    if (!data) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    return await productVariantModel.create(data);
}

const findAll = async (query = {}) => {
    return await productVariantModel.find(query);
}

const findById = async (id: string) => {
    if (!id) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    const result = await productVariantModel.findById(id);
    if (!result) throw new Error(Messages.MSG_PRODUCTVARIANT_NOT_FOUND);
    return result;
}

const update = async (id: string, data: IUpdateProductVariantDto) => {
    if (!id || !data) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    const result = await productVariantModel.findByIdAndUpdate(id, data, { new: true });
    if (!result) throw new Error(Messages.MSG_PRODUCTVARIANT_NOT_FOUND);
    return result;
}

const deleteItem = async (id: string) => {
    if (!id) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    const result = await productVariantModel.findByIdAndDelete(id);
    if (!result) throw new Error(Messages.MSG_PRODUCTVARIANT_NOT_FOUND);
    return result;
}

export default {
    create,
    findAll,
    findById,
    update,
    delete: deleteItem
};
