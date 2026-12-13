import mongoose, { Schema, Document } from 'mongoose';
import { Messages } from '../utils/helper/constants/message';

export interface ISize extends Document {
  productSize: string;
  displayOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

const sizeSchema: Schema = new Schema(
  {
    productSize: { type: String, required: [true, Messages.MSG_SIZE_NAME_REQUIRED] },
    displayOrder: { type: Number, required: true, default: 0 },
  },
  { timestamps: true }
);

const SizeModel = mongoose.models.Size || mongoose.model<ISize>('Size', sizeSchema);
export default SizeModel as mongoose.Model<ISize>;
