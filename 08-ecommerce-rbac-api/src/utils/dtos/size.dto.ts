export interface ICreateSizeDto {
  productSize: string;
  displayOrder?: number;
}

export interface IUpdateSizeDto {
  productSize?: string;
  displayOrder?: number;
}

export interface ISizeResponseDto {
  _id: string;
  productSize: string;
  displayOrder: number;
  createdAt: Date;
  updatedAt: Date;
}
