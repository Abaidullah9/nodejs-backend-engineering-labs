import mongoose, { Schema, Document } from 'mongoose';
import { Messages } from '../utils/helper/constants/message';

export interface IBrand extends Document {
  brandName: string;
  brandLogo: string;
  brandDescription?: string;
  brandWebsite?: string;
  brandCountry?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const brandSchema: Schema = new Schema(
  {
    brandName: { type: String, required: [true, Messages.MSG_BRAND_NAME_REQUIRED] },
    brandLogo: { type: String, required: [true, Messages.MSG_BRAND_LOGO_REQUIRED] },
    brandDescription: { type: String },
    brandWebsite: { type: String },
    brandCountry: { type: String },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const BrandModel = mongoose.models.Brand || mongoose.model<IBrand>('Brand', brandSchema);
export default BrandModel as mongoose.Model<IBrand>;
