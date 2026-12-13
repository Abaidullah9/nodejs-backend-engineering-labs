export interface ICreateReviewDto {
  userId: string;
  productId: string;
  orderId?: string | null;
  rating: number;
  reviewDetail: string;
}

export interface IUpdateReviewDto {
  rating?: number;
  reviewDetail?: string;
}

export interface IReviewResponseDto {
  _id: string;
  userId: string;
  productId: string;
  orderId?: string | null;
  rating: number;
  reviewDetail: string;
  reviewCreatedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}
