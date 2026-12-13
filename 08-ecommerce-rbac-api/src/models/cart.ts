import mongoose, { Schema, Document } from 'mongoose';

export interface ICart extends Document {
  userId?: mongoose.Types.ObjectId | null;
  deviceId?: string | null;
  products: {
    productId: mongoose.Types.ObjectId;
    productVariantStockId: mongoose.Types.ObjectId;
    productName: string;
    productImage: string;
    colorName: string;
    sizeName: string;
    variantPrice: number;
    quantityOrderedByUser: number;
    subtotal: number;
  }[];
  createdAt: Date;
  updatedAt: Date;
}

const cartSchema: Schema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    deviceId: { type: String, default: null },
    products: [
      {
        productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
        productVariantStockId: { type: Schema.Types.ObjectId, ref: 'ProductVariant', required: true },
        productName: { type: String, required: true },
        productImage: { type: String, required: true },
        colorName: { type: String, required: true },
        sizeName: { type: String, required: true },
        variantPrice: { type: Number, required: true },
        quantityOrderedByUser: { type: Number, required: true },
        subtotal: { type: Number, required: true },
      },
    ],
  },
  { timestamps: true }
);

const CartModel = mongoose.models.Cart || mongoose.model<ICart>('Cart', cartSchema);
export default CartModel as mongoose.Model<ICart>;
