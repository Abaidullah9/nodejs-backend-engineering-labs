export interface ICreateBrandDto {
  brandName: string;
  brandLogo: string;
  brandDescription?: string;
  brandWebsite?: string;
  brandCountry?: string;
  isActive?: boolean;
}

export interface IUpdateBrandDto {
  brandName?: string;
  brandLogo?: string;
  brandDescription?: string;
  brandWebsite?: string;
  brandCountry?: string;
  isActive?: boolean;
}

export interface IBrandResponseDto {
  _id: string;
  brandName: string;
  brandLogo: string;
  brandDescription?: string;
  brandWebsite?: string;
  brandCountry?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}
