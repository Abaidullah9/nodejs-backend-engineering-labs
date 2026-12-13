import saleModel from '../models/sale';
import { ICreateSaleDto, IUpdateSaleDto } from '../utils/dtos/sale.dto';
import { Messages } from '../utils/helper/constants/message';

const create = async (data: ICreateSaleDto) => {
    if (!data) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    return await saleModel.create(data);
}

const findAll = async (query = {}) => {
    return await saleModel.find(query);
}

const findById = async (id: string) => {
    if (!id) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    const result = await saleModel.findById(id);
    if (!result) throw new Error(Messages.MSG_SALE_NOT_FOUND);
    return result;
}

const update = async (id: string, data: IUpdateSaleDto) => {
    if (!id || !data) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    const result = await saleModel.findByIdAndUpdate(id, data, { new: true });
    if (!result) throw new Error(Messages.MSG_SALE_NOT_FOUND);
    return result;
}

const deleteItem = async (id: string) => {
    if (!id) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    const result = await saleModel.findByIdAndDelete(id);
    if (!result) throw new Error(Messages.MSG_SALE_NOT_FOUND);
    return result;
}

export default {
    create,
    findAll,
    findById,
    update,
    delete: deleteItem
};
