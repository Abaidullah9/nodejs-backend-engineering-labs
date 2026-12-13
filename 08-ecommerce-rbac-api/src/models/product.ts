import mongoose, { Schema, Document } from 'mongoose';
import { Messages } from '../utils/helper/constants/message';

export interface IProduct extends Document {
  productName: string;
  productImages: { url: string; isPrimary: boolean }[];
  categoryId: mongoose.Types.ObjectId;
  brandId: mongoose.Types.ObjectId;
  averageRatings: number;
  ratingCount: number;
  productDescription: string;
  isActive: boolean;
  totalSold: number;
  createdAt: Date;
  updatedAt: Date;
}

const productSchema: Schema = new Schema(
  {
    productName: { type: String, required: [true, Messages.MSG_PRODUCT_NAME_REQUIRED] },
    productImages: [
      {
        url: { type: String, required: true },
        isPrimary: { type: Boolean, default: false },
      },
    ],
    categoryId: { type: Schema.Types.ObjectId, ref: 'Category', required: true },
    brandId: { type: Schema.Types.ObjectId, ref: 'Brand', required: true },
    averageRatings: { type: Number, default: 0 },
    ratingCount: { type: Number, default: 0 },
    productDescription: { type: String, required: [true, Messages.MSG_PRODUCT_DESC_REQUIRED] },
    isActive: { type: Boolean, default: true },
    totalSold: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const ProductModel = mongoose.models.Product || mongoose.model<IProduct>('Product', productSchema);
export default ProductModel as mongoose.Model<IProduct>;
