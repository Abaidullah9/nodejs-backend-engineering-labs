import mongoose, { Schema, Document } from 'mongoose';
import { Messages } from '../utils/helper/constants/message';

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  roleId?: mongoose.Types.ObjectId;
  isVerified: boolean;
  isBlocked: boolean;
  lastLogin?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema: Schema = new Schema(
  {
    name: { type: String, required: [true, Messages.MSG_USER_NAME_REQUIRED] },
    email: { type: String, required: [true, Messages.MSG_USER_EMAIL_REQUIRED], unique: true },
    password: { type: String, required: [true, Messages.MSG_USER_PASSWORD_REQUIRED] },
    roleId: { type: Schema.Types.ObjectId, ref: 'Role' },
    isVerified: { type: Boolean, default: false },
    isBlocked: { type: Boolean, default: false },
    lastLogin: { type: Date },
  },
  { timestamps: true }
);

const UserModel = mongoose.models.User || mongoose.model<IUser>('User', userSchema);
export default UserModel as mongoose.Model<IUser>;
