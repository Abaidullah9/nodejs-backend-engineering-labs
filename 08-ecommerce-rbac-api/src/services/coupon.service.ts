import couponModel from '../models/coupon';
import { ICreateCouponDto, IUpdateCouponDto } from '../utils/dtos/coupon.dto';
import { Messages } from '../utils/helper/constants/message';

const create = async (data: ICreateCouponDto) => {
    if (!data) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    return await couponModel.create(data);
}

const findAll = async (query = {}) => {
    return await couponModel.find(query);
}

const findById = async (id: string) => {
    if (!id) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    const result = await couponModel.findById(id);
    if (!result) throw new Error(Messages.MSG_COUPON_NOT_FOUND);
    return result;
}

const update = async (id: string, data: IUpdateCouponDto) => {
    if (!id || !data) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    const result = await couponModel.findByIdAndUpdate(id, data, { new: true });
    if (!result) throw new Error(Messages.MSG_COUPON_NOT_FOUND);
    return result;
}

const deleteItem = async (id: string) => {
    if (!id) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    const result = await couponModel.findByIdAndDelete(id);
    if (!result) throw new Error(Messages.MSG_COUPON_NOT_FOUND);
    return result;
}

export default {
    create,
    findAll,
    findById,
    update,
    delete: deleteItem
};
