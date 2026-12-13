import mongoose from 'mongoose';

export interface roomDTO {
  _id?: string | mongoose.Types.ObjectId;
  name?: string | null;
  capacity?: number;
  action_type?: number;
}
