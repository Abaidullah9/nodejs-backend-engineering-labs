import { Document, Schema, Model, model } from 'mongoose';
import { ActivityFlag } from '../utility/helper/constants/enum';

export interface IRoomModel extends Document {
  name?: string | null;
  capacity?: number;
  action_type?: number;
  created_at?: Date;
  updated_at?: Date;
}

const roomSchema: Schema<IRoomModel> = new Schema(
  {
    name: { type: String, required: true },
    capacity: { type: Number, required: true },
    action_type: {
      type: Number,
      default: ActivityFlag.add,
      enum: [ActivityFlag.add, ActivityFlag.de_active, ActivityFlag.delete, ActivityFlag.edit],
    },
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
    collection: 'room',
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

export const roomModel: Model<IRoomModel> = model<IRoomModel>('Room', roomSchema);
