import mongoose, { Schema, Document } from 'mongoose';
import { Messages } from '../utils/helper/constants/message';

export interface IReview extends Document {
  userId: mongoose.Types.ObjectId;
  productId: mongoose.Types.ObjectId;
  orderId?: mongoose.Types.ObjectId | null;
  rating: number;
  reviewDetail: string;
  reviewCreatedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const reviewSchema: Schema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
    orderId: { type: Schema.Types.ObjectId, ref: 'Order', default: null },
    rating: { type: Number, required: [true, Messages.MSG_RATING_REQUIRED], min: 1, max: 5 },
    reviewDetail: { type: String, required: [true, Messages.MSG_REVIEW_DETAIL_REQUIRED] },
    reviewCreatedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const ReviewModel = mongoose.models.Review || mongoose.model<IReview>('Review', reviewSchema);
export default ReviewModel as mongoose.Model<IReview>;
