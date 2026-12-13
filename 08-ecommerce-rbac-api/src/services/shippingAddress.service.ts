import shippingAddressModel from '../models/shippingAddress';
import { ICreateShippingAddressDto, IUpdateShippingAddressDto } from '../utils/dtos/shippingAddress.dto';
import { Messages } from '../utils/helper/constants/message';

const create = async (data: ICreateShippingAddressDto) => {
    if (!data) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    return await shippingAddressModel.create(data);
}

const findAll = async (query = {}) => {
    return await shippingAddressModel.find(query);
}

const findById = async (id: string) => {
    if (!id) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    const result = await shippingAddressModel.findById(id);
    if (!result) throw new Error(Messages.MSG_SHIPPINGADDRESS_NOT_FOUND);
    return result;
}

const update = async (id: string, data: IUpdateShippingAddressDto) => {
    if (!id || !data) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    const result = await shippingAddressModel.findByIdAndUpdate(id, data, { new: true });
    if (!result) throw new Error(Messages.MSG_SHIPPINGADDRESS_NOT_FOUND);
    return result;
}

const deleteItem = async (id: string) => {
    if (!id) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    const result = await shippingAddressModel.findByIdAndDelete(id);
    if (!result) throw new Error(Messages.MSG_SHIPPINGADDRESS_NOT_FOUND);
    return result;
}

export default {
    create,
    findAll,
    findById,
    update,
    delete: deleteItem
};
