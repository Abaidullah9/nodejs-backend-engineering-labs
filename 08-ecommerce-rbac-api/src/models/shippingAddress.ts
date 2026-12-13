import mongoose, { Schema, Document } from 'mongoose';
import { Messages } from '../utils/helper/constants/message';

export interface IShippingAddress extends Document {
  userId: mongoose.Types.ObjectId;
  phone: string;
  street: string;
  city: string;
  state: string;
  country: string;
  zipcode: string;
  isDefault: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const shippingAddressSchema: Schema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    phone: { type: String, required: [true, Messages.MSG_PHONE_REQUIRED] },
    street: { type: String, required: [true, Messages.MSG_STREET_REQUIRED] },
    city: { type: String, required: [true, Messages.MSG_CITY_REQUIRED] },
    state: { type: String, required: [true, Messages.MSG_STATE_REQUIRED] },
    country: { type: String, required: [true, Messages.MSG_COUNTRY_REQUIRED] },
    zipcode: { type: String, required: [true, Messages.MSG_ZIPCODE_REQUIRED] },
    isDefault: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const ShippingAddressModel = mongoose.models.ShippingAddress || mongoose.model<IShippingAddress>('ShippingAddress', shippingAddressSchema);
export default ShippingAddressModel as mongoose.Model<IShippingAddress>;
