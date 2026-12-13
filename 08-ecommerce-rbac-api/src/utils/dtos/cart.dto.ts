export interface ICartProductDto {
  productId: string;
  productVariantStockId: string;
  productName: string;
  productImage: string;
  colorName: string;
  sizeName: string;
  variantPrice: number;
  quantityOrderedByUser: number;
  subtotal: number;
}

export interface ICreateCartDto {
  userId?: string | null;
  deviceId?: string | null;
  products: ICartProductDto[];
}

export interface IUpdateCartDto {
  userId?: string | null;
  deviceId?: string | null;
  products?: ICartProductDto[];
}

export interface ICartResponseDto {
  _id: string;
  userId?: string | null;
  deviceId?: string | null;
  products: ICartProductDto[];
  createdAt: Date;
  updatedAt: Date;
}
