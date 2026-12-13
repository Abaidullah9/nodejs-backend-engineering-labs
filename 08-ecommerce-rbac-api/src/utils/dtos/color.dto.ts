export interface ICreateColorDto {
  productColorName: string;
  hexCode: string;
}

export interface IUpdateColorDto {
  productColorName?: string;
  hexCode?: string;
}

export interface IColorResponseDto {
  _id: string;
  productColorName: string;
  hexCode: string;
  createdAt: Date;
  updatedAt: Date;
}
