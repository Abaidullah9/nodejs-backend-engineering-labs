export interface ICreateProductDto {
  productName: string;
  productImages: { url: string; isPrimary: boolean }[];
  categoryId: string;
  brandId: string;
  productDescription: string;
  isActive?: boolean;
}

export interface IUpdateProductDto {
  productName?: string;
  productImages?: { url: string; isPrimary: boolean }[];
  categoryId?: string;
  brandId?: string;
  productDescription?: string;
  isActive?: boolean;
}

export interface IProductResponseDto {
  _id: string;
  productName: string;
  productImages: { url: string; isPrimary: boolean }[];
  categoryId: string;
  brandId: string;
  averageRatings: number;
  ratingCount: number;
  minPrice?: number;
  maxPrice?: number;
  productDescription: string;
  isActive: boolean;
  totalSold: number;
  createdAt: Date;
  updatedAt: Date;
}
