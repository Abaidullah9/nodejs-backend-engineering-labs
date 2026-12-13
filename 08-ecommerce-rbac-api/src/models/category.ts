import mongoose, { Schema, Document } from 'mongoose';
import { Messages } from '../utils/helper/constants/message';

export interface ICategory extends Document {
  categoryName: string;
  parentCategoryId?: mongoose.Types.ObjectId | null;
  categoryImage: string;
  categoryDescription?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const categorySchema: Schema = new Schema(
  {
    categoryName: { type: String, required: [true, Messages.MSG_CATEGORY_NAME_REQUIRED] },
    parentCategoryId: { type: Schema.Types.ObjectId, ref: 'Category', default: null },
    categoryImage: { type: String, required: [true, Messages.MSG_CATEGORY_IMAGE_REQUIRED] },
    categoryDescription: { type: String },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const CategoryModel = mongoose.models.Category || mongoose.model<ICategory>('Category', categorySchema);
export default CategoryModel as mongoose.Model<ICategory>;
