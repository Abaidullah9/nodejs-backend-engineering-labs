import mongoose, { Schema, Document } from 'mongoose';
import { Messages } from '../utils/helper/constants/message';

export interface IAction extends Document {
  actionName: string;
  actionDescription: string;
  createdAt: Date;
  updatedAt: Date;
}

const actionSchema: Schema = new Schema(
  {
    actionName: { type: String, required: [true, Messages.MSG_ACTION_NAME_REQUIRED] },
    actionDescription: { type: String, required: [true, Messages.MSG_ACTION_DESC_REQUIRED] },
  },
  { timestamps: true }
);

const ActionModel = mongoose.models.Action || mongoose.model<IAction>('Action', actionSchema);
export default ActionModel as mongoose.Model<IAction>;
