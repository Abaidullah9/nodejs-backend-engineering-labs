import mongoose, { Schema, Document } from 'mongoose';
import { Messages } from '../utils/helper/constants/message';
import { OrderPaymentStatus, OrderStatus } from '../utils/helper/constants/enum';

export interface IOrder extends Document {
  userId: mongoose.Types.ObjectId;
  products: {
    productId: mongoose.Types.ObjectId;
    productVariantStockId: mongoose.Types.ObjectId;
    productName: string;
    productImage: string;
    colorName: string;
    sizeName: string;
    originalPrice: number;
    saleDiscount: number;
    variantPrice: number;
    quantityOrderedByUser: number;
    subtotal: number;
  }[];
  shippingAddress: {
    userName: string;
    phone: string;
    street: string;
    city: string;
    state: string;
    country: string;
    zipcode: string;
  };
  subtotal: number;
  coupon?: {
    couponId?: mongoose.Types.ObjectId | null;
    couponCode?: string;
    couponDiscount?: number;
  };
  tax: number;
  shippingFee: number;
  discountFromSales: number;
  totalDiscount: number;
  total: number;
  paymentMethod: string;
  paymentStatus: OrderPaymentStatus;
  orderStatus: OrderStatus;
  createdAt: Date;
  updatedAt: Date;
}

const orderSchema: Schema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    products: [
      {
        productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
        productVariantStockId: { type: Schema.Types.ObjectId, ref: 'ProductVariant', required: true },
        productName: { type: String, required: true },
        productImage: { type: String, required: true },
        colorName: { type: String, required: true },
        sizeName: { type: String, required: true },
        originalPrice: { type: Number, required: true },
        saleDiscount: { type: Number, default: 0 },
        variantPrice: { type: Number, required: true },
        quantityOrderedByUser: { type: Number, required: true },
        subtotal: { type: Number, required: true },
      },
    ],
    shippingAddress: {
      userName: { type: String, required: true },
      phone: { type: String, required: true },
      street: { type: String, required: true },
      city: { type: String, required: true },
      state: { type: String, required: true },
      country: { type: String, required: true },
      zipcode: { type: String, required: true },
    },
    subtotal: { type: Number, required: true },
    coupon: {
      couponId: { type: Schema.Types.ObjectId, ref: 'Coupon', default: null },
      couponCode: { type: String },
      couponDiscount: { type: Number, default: 0 },
    },
    tax: { type: Number, required: true, default: 0 },
    shippingFee: { type: Number, required: true, default: 0 },
    discountFromSales: { type: Number, default: 0 },
    totalDiscount: { type: Number, default: 0 },
    total: { type: Number, required: true },
    paymentMethod: { type: String, required: [true, Messages.MSG_PAYMENT_METHOD_REQUIRED] },
    paymentStatus: { type: String, enum: Object.values(OrderPaymentStatus), default: OrderPaymentStatus.PENDING },
    orderStatus: { type: String, enum: Object.values(OrderStatus), default: OrderStatus.PENDING },
  },
  { timestamps: true }
);

const OrderModel = mongoose.models.Order || mongoose.model<IOrder>('Order', orderSchema);
export default OrderModel as mongoose.Model<IOrder>;
