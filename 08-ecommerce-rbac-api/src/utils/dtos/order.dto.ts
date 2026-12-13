import { OrderPaymentStatus, OrderStatus } from '../helper/constants/enum';

export interface IOrderProductDto {
  productId: string;
  productVariantStockId: string;
  productName: string;
  productImage: string;
  colorName: string;
  sizeName: string;
  originalPrice: number;
  saleDiscount?: number;
  variantPrice: number;
  quantityOrderedByUser: number;
  subtotal: number;
}

export interface IOrderShippingAddressDto {
  userName: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  country: string;
  zipcode: string;
}

export interface IOrderCouponDto {
  couponId?: string | null;
  couponCode?: string;
  couponDiscount?: number;
}

export interface ICreateOrderDto {
  userId: string;
  products: IOrderProductDto[];
  shippingAddress: IOrderShippingAddressDto;
  subtotal: number;
  coupon?: IOrderCouponDto;
  tax: number;
  shippingFee: number;
  discountFromSales?: number;
  totalDiscount?: number;
  total: number;
  paymentMethod: string;
}

export interface IUpdateOrderDto {
  paymentStatus?: OrderPaymentStatus;
  orderStatus?: OrderStatus;
}

export interface IOrderResponseDto {
  _id: string;
  userId: string;
  products: IOrderProductDto[];
  shippingAddress: IOrderShippingAddressDto;
  subtotal: number;
  coupon?: IOrderCouponDto;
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
