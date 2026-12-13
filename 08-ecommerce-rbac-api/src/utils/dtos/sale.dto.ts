import { DiscountType, ApplyOnType } from '../helper/constants/enum';

export interface ICreateSaleDto {
  saleName: string;
  saleDescription?: string;
  discountType: DiscountType;
  discountValue: number;
  applyOn: ApplyOnType;
  productIds?: string[];
  categoryIds?: string[];
  brandIds?: string[];
  startDate: Date;
  endDate: Date;
  isActive?: boolean;
}

export interface IUpdateSaleDto {
  saleName?: string;
  saleDescription?: string;
  discountType?: DiscountType;
  discountValue?: number;
  applyOn?: ApplyOnType;
  productIds?: string[];
  categoryIds?: string[];
  brandIds?: string[];
  startDate?: Date;
  endDate?: Date;
  isActive?: boolean;
}

export interface ISaleResponseDto {
  _id: string;
  saleName: string;
  saleDescription?: string;
  discountType: DiscountType;
  discountValue: number;
  applyOn: ApplyOnType;
  productIds?: string[];
  categoryIds?: string[];
  brandIds?: string[];
  startDate: Date;
  endDate: Date;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}
