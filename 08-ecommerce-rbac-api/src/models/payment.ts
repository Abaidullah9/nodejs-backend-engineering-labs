import mongoose, { Schema, Document } from 'mongoose';
import { Messages } from '../utils/helper/constants/message';
import { PaymentStatus } from '../utils/helper/constants/enum';

export interface IPayment extends Document {
  orderId: mongoose.Types.ObjectId;
  transactionId: string;
  paymentGateway: string;
  paymentMethod: string;
  paymentStatus: PaymentStatus;
  currency: string;
  paidAmount: number;
  paymentDate: Date;
  gatewayResponse?: object;
  createdAt: Date;
  updatedAt: Date;
}

const paymentSchema: Schema = new Schema(
  {
    orderId: { type: Schema.Types.ObjectId, ref: 'Order', required: true },
    transactionId: { type: String, required: true },
    paymentGateway: { type: String, required: true },
    paymentMethod: { type: String, required: [true, Messages.MSG_PAYMENT_METHOD_REQUIRED] },
    paymentStatus: { type: String, enum: Object.values(PaymentStatus), default: PaymentStatus.PENDING },
    currency: { type: String, required: true, default: 'USD' },
    paidAmount: { type: Number, required: true },
    paymentDate: { type: Date, required: true, default: Date.now },
    gatewayResponse: { type: Schema.Types.Mixed },
  },
  { timestamps: true }
);

const PaymentModel = mongoose.models.Payment || mongoose.model<IPayment>('Payment', paymentSchema);
export default PaymentModel as mongoose.Model<IPayment>;
