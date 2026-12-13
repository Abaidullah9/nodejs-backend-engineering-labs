import { CouponType } from '../helper/constants/enum';

export interface ICreateCouponDto {
  couponCode: string;
  discount: number;
  couponType: CouponType;
  maxDiscount?: number;
  minAmount?: number;
  startDate: Date;
  expiryDate: Date;
  isActive?: boolean;
  usageLimit?: number;
}

export interface IUpdateCouponDto {
  couponCode?: string;
  discount?: number;
  couponType?: CouponType;
  maxDiscount?: number;
  minAmount?: number;
  startDate?: Date;
  expiryDate?: Date;
  isActive?: boolean;
  usageLimit?: number;
}

export interface ICouponResponseDto {
  _id: string;
  couponCode: string;
  discount: number;
  couponType: CouponType;
  maxDiscount?: number;
  minAmount: number;
  startDate: Date;
  expiryDate: Date;
  isActive: boolean;
  usageLimit?: number;
  usedCount: number;
  createdAt: Date;
  updatedAt: Date;
}
