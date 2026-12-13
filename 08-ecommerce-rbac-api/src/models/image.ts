import mongoose from 'mongoose';
export interface Image extends mongoose.Document{
    name: string;
    imagepath : string;
    userId: mongoose.Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
}
const imageSchema = new mongoose.Schema<Image>({
    name: { type: String, required: true },
    imagepath: { type: String, required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true });
const imageModel = mongoose.model<Image>('Image', imageSchema);
export default imageModel;
