export interface ICreateProductVariantDto {
  productId: string;
  colorId: string;
  sizeId: string;
  sku: string;
  variantPrice: number;
  stockQuantity: number;
  isActive?: boolean;
}

export interface IUpdateProductVariantDto {
  productId?: string;
  colorId?: string;
  sizeId?: string;
  sku?: string;
  variantPrice?: number;
  stockQuantity?: number;
  isActive?: boolean;
}

export interface IProductVariantResponseDto {
  _id: string;
  productId: string;
  colorId: string;
  sizeId: string;
  sku: string;
  variantPrice: number;
  stockQuantity: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}
