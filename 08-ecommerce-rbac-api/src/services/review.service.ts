import reviewModel from '../models/review';
import { ICreateReviewDto, IUpdateReviewDto } from '../utils/dtos/review.dto';
import { Messages } from '../utils/helper/constants/message';

const create = async (data: ICreateReviewDto) => {
    if (!data) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    return await reviewModel.create(data);
}

const findAll = async (query = {}) => {
    return await reviewModel.find(query);
}

const findById = async (id: string) => {
    if (!id) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    const result = await reviewModel.findById(id);
    if (!result) throw new Error(Messages.MSG_REVIEW_NOT_FOUND);
    return result;
}

const update = async (id: string, data: IUpdateReviewDto) => {
    if (!id || !data) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    const result = await reviewModel.findByIdAndUpdate(id, data, { new: true });
    if (!result) throw new Error(Messages.MSG_REVIEW_NOT_FOUND);
    return result;
}

const deleteItem = async (id: string) => {
    if (!id) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    const result = await reviewModel.findByIdAndDelete(id);
    if (!result) throw new Error(Messages.MSG_REVIEW_NOT_FOUND);
    return result;
}

export default {
    create,
    findAll,
    findById,
    update,
    delete: deleteItem
};
