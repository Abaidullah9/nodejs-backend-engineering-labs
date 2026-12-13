import mongoose, { Schema, Document } from 'mongoose';
import { Messages } from '../utils/helper/constants/message';

export interface IProductVariant extends Document {
  productId: mongoose.Types.ObjectId;
  colorId: mongoose.Types.ObjectId;
  sizeId: mongoose.Types.ObjectId;
  sku: string;
  variantPrice: number;
  stockQuantity: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const productVariantSchema: Schema = new Schema(
  {
    productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
    colorId: { type: Schema.Types.ObjectId, ref: 'Color', required: true },
    sizeId: { type: Schema.Types.ObjectId, ref: 'Size', required: true },
    sku: { type: String, required: [true, Messages.MSG_SKU_REQUIRED], unique: true },
    variantPrice: { type: Number, required: true },
    stockQuantity: { type: Number, required: true, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const ProductVariantModel = mongoose.models.ProductVariant || mongoose.model<IProductVariant>('ProductVariant', productVariantSchema);
export default ProductVariantModel as mongoose.Model<IProductVariant>;
