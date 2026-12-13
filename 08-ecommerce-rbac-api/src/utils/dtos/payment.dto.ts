import { PaymentStatus } from '../helper/constants/enum';

export interface ICreatePaymentDto {
  orderId: string;
  transactionId: string;
  paymentGateway: string;
  paymentMethod: string;
  currency?: string;
  paidAmount: number;
  paymentStatus?: PaymentStatus;
  paymentDate?: Date;
  gatewayResponse?: object;
}

export interface IUpdatePaymentDto {
  paymentStatus?: PaymentStatus;
  gatewayResponse?: object;
}

export interface IPaymentResponseDto {
  _id: string;
  orderId: string;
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
