import mongoose, { Schema, Document } from 'mongoose';
import { Messages } from '../utils/helper/constants/message';
import { CouponType } from '../utils/helper/constants/enum';

export interface ICoupon extends Document {
  couponCode: string;
  discount: number;
  couponType: CouponType;
  maxDiscount?: number;
  minAmount?: number;
  startDate: Date;
  expiryDate: Date;
  isActive: boolean;
  usageLimit?: number;
  usedCount: number;
  createdAt: Date;
  updatedAt: Date;
}

const couponSchema: Schema = new Schema(
  {
    couponCode: { type: String, required: [true, Messages.MSG_COUPON_CODE_REQUIRED], unique: true },
    discount: { type: Number, required: true },
    couponType: { type: String, enum: Object.values(CouponType), required: true },
    maxDiscount: { type: Number },
    minAmount: { type: Number, default: 0 },
    startDate: { type: Date, required: true },
    expiryDate: { type: Date, required: true },
    isActive: { type: Boolean, default: true },
    usageLimit: { type: Number },
    usedCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const CouponModel = mongoose.models.Coupon || mongoose.model<ICoupon>('Coupon', couponSchema);
export default CouponModel as mongoose.Model<ICoupon>;
