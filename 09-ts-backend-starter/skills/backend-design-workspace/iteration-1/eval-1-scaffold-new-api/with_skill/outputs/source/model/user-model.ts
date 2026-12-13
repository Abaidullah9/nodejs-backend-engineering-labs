import { Document, Schema, Model, model } from 'mongoose';
import { ActivityFlag } from '../utility/helper/constants/enum';

export interface IUserModel extends Document {
  email?: string | null;
  password?: string | null;
  action_type?: number;
}

const userSchema: Schema<IUserModel> = new Schema(
  {
    email: { type: String, required: true },
    password: { type: String, required: true },
    action_type: { type: Number, default: ActivityFlag.add },
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
    collection: 'user',
  }
);

export const userModel: Model<IUserModel> = model<IUserModel>('User', userSchema);
