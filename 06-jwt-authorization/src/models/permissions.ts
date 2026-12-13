import mongoose from "mongoose";
export interface IPermissions extends mongoose.Document {
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
};
const PermissionsSchema = new mongoose.Schema<IPermissions>({
    name  : {
        type: String,
        required: true,
        unique: true
    },
    description: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
})
const permissionModel = mongoose.model<IPermissions>('permissionModel', PermissionsSchema);
export default permissionModel;