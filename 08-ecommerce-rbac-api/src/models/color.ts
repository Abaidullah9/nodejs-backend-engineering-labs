import mongoose, { Schema, Document } from 'mongoose';
import { Messages } from '../utils/helper/constants/message';

export interface IColor extends Document {
  productColorName: string;
  hexCode: string;
  createdAt: Date;
  updatedAt: Date;
}

const colorSchema: Schema = new Schema(
  {
    productColorName: { type: String, required: [true, Messages.MSG_COLOR_NAME_REQUIRED] },
    hexCode: { type: String, required: [true, Messages.MSG_COLOR_HEX_REQUIRED] },
  },
  { timestamps: true }
);

const ColorModel = mongoose.models.Color || mongoose.model<IColor>('Color', colorSchema);
export default ColorModel as mongoose.Model<IColor>;
