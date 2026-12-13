import mongoose from 'mongoose';
import productModel from '../models/product';
import { ICreateProductDto, IUpdateProductDto } from '../utils/dtos/product.dto';
import { Messages } from '../utils/helper/constants/message';

export interface IProductFilters {
    keyword?: string | undefined;
    categoryId?: string | undefined;
    brandId?: string | undefined;
    colorId?: string | undefined;
    sizeId?: string | undefined;
    minPrice?: number | undefined;
    maxPrice?: number | undefined;
    sortBy?: 'popular' | 'newest' | 'price_asc' | 'price_desc' | undefined;
    page?: number | undefined;
    limit?: number | undefined;
}

const create = async (data: ICreateProductDto) => {
    if (!data) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    return await productModel.create(data);
}

const findAll = async (filters: IProductFilters = {}) => {
    const pipeline: any[] = [];
    const matchStage: any = { isActive: true };

    // 1. Text Search (Keyword)
    if (filters.keyword) {
        matchStage.$or = [
            { productName: { $regex: filters.keyword, $options: 'i' } },
            { productDescription: { $regex: filters.keyword, $options: 'i' } }
        ];
    }

    // 2. Exact Matches (Category, Brand)
    if (filters.categoryId) {
        matchStage.categoryId = new mongoose.Types.ObjectId(filters.categoryId);
    }
    if (filters.brandId) {
        matchStage.brandId = new mongoose.Types.ObjectId(filters.brandId);
    }
    pipeline.push({ $match: matchStage });

    // 3. Lookup Variants for Price, Size, Color filtering
    pipeline.push({
        $lookup: {
            from: 'productvariants', // MongoDB collection name for ProductVariant
            localField: '_id',
            foreignField: 'productId',
            as: 'variants'
        }
    });

    // 4. Variant Attributes Filter
    const variantMatchStage: any = {};
    if (filters.colorId) {
        variantMatchStage['variants.colorId'] = new mongoose.Types.ObjectId(filters.colorId);
    }
    if (filters.sizeId) {
        variantMatchStage['variants.sizeId'] = new mongoose.Types.ObjectId(filters.sizeId);
    }
    if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
        variantMatchStage['variants.variantPrice'] = {};
        if (filters.minPrice !== undefined) variantMatchStage['variants.variantPrice'].$gte = filters.minPrice;
        if (filters.maxPrice !== undefined) variantMatchStage['variants.variantPrice'].$lte = filters.maxPrice;
    }

    if (Object.keys(variantMatchStage).length > 0) {
        // If a variant filter is applied, only return products that have AT LEAST ONE variant matching the filter
        pipeline.push({ $match: variantMatchStage });
    }

    // 5. Sorting
    if (filters.sortBy === 'popular') {
        pipeline.push({ $sort: { totalSold: -1, averageRatings: -1 } });
    } else if (filters.sortBy === 'newest') {
        pipeline.push({ $sort: { createdAt: -1 } });
    } else if (filters.sortBy === 'price_asc') {
        pipeline.push({
            $addFields: { minVariantPrice: { $min: "$variants.variantPrice" } }
        });
        pipeline.push({ $sort: { minVariantPrice: 1 } });
    } else if (filters.sortBy === 'price_desc') {
        pipeline.push({
            $addFields: { maxVariantPrice: { $max: "$variants.variantPrice" } }
        });
        pipeline.push({ $sort: { maxVariantPrice: -1 } });
    } else {
        // Default sort by newest
        pipeline.push({ $sort: { createdAt: -1 } });
    }

    // 6. Pagination
    const page = filters.page || 1;
    const limit = filters.limit || 10;
    const skip = (page - 1) * limit;

    // We can use $facet to get both total count and paginated data if we want,
    // but for simplicity, we'll just paginate the results directly.
    pipeline.push({ $skip: skip });
    pipeline.push({ $limit: limit });

    // Optional: Hide the embedded variants array from the final output to keep payload small, 
    // unless the frontend needs them to display swatches immediately.
    // pipeline.push({ $project: { variants: 0 } });

    const results = await productModel.aggregate(pipeline);
    return results;
}

const findById = async (id: string) => {
    if (!id) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    const result = await productModel.findById(id);
    if (!result) throw new Error(Messages.MSG_PRODUCT_NOT_FOUND);
    return result;
}

const update = async (id: string, data: IUpdateProductDto) => {
    if (!id || !data) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    const result = await productModel.findByIdAndUpdate(id, data, { new: true });
    if (!result) throw new Error(Messages.MSG_PRODUCT_NOT_FOUND);
    return result;
}

const deleteItem = async (id: string) => {
    if (!id) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    const result = await productModel.findByIdAndDelete(id);
    if (!result) throw new Error(Messages.MSG_PRODUCT_NOT_FOUND);
    return result;
}

export default {
    create,
    findAll,
    findById,
    update,
    delete: deleteItem
};
