export interface ICreateCategoryDto {
  categoryName: string;
  parentCategoryId?: string | null;
  categoryImage: string;
  categoryDescription?: string;
  isActive?: boolean;
}

export interface IUpdateCategoryDto {
  categoryName?: string;
  parentCategoryId?: string | null;
  categoryImage?: string;
  categoryDescription?: string;
  isActive?: boolean;
}

export interface ICategoryResponseDto {
  _id: string;
  categoryName: string;
  parentCategoryId?: string | null;
  categoryImage: string;
  categoryDescription?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}
