import mongoose, { Schema, Document } from 'mongoose';
import { Messages } from '../utils/helper/constants/message';
import { DiscountType, ApplyOnType } from '../utils/helper/constants/enum';

export interface ISale extends Document {
  saleName: string;
  saleDescription?: string;
  discountType: DiscountType;
  discountValue: number;
  applyOn: ApplyOnType;
  productIds?: mongoose.Types.ObjectId[];
  categoryIds?: mongoose.Types.ObjectId[];
  brandIds?: mongoose.Types.ObjectId[];
  startDate: Date;
  endDate: Date;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const saleSchema: Schema = new Schema(
  {
    saleName: { type: String, required: [true, Messages.MSG_SALE_NAME_REQUIRED] },
    saleDescription: { type: String },
    discountType: { type: String, enum: Object.values(DiscountType), required: true },
    discountValue: { type: Number, required: true },
    applyOn: { type: String, enum: Object.values(ApplyOnType), required: true },
    productIds: [{ type: Schema.Types.ObjectId, ref: 'Product' }],
    categoryIds: [{ type: Schema.Types.ObjectId, ref: 'Category' }],
    brandIds: [{ type: Schema.Types.ObjectId, ref: 'Brand' }],
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const SaleModel = mongoose.models.Sale || mongoose.model<ISale>('Sale', saleSchema);
export default SaleModel as mongoose.Model<ISale>;
