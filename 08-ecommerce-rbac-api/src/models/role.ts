import mongoose, { Schema, Document } from 'mongoose';
import { Messages } from '../utils/helper/constants/message';

export interface IRole extends Document {
  roleName: string;
  roleActions: mongoose.Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

const roleSchema: Schema = new Schema(
  {
    roleName: { type: String, required: [true, Messages.MSG_ROLE_NAME_REQUIRED] },
    roleActions: [{ type: Schema.Types.ObjectId, ref: 'Action' }],
  },
  { timestamps: true }
);

const RoleModel = mongoose.models.Role || mongoose.model<IRole>('Role', roleSchema);
export default RoleModel as mongoose.Model<IRole>;