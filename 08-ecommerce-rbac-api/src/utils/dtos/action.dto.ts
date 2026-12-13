export interface ICreateActionDto {
  actionName: string;
  actionDescription: string;
}

export interface IUpdateActionDto {
  actionName?: string;
  actionDescription?: string;
}

export interface IActionResponseDto {
  _id: string;
  actionName: string;
  actionDescription: string;
  createdAt: Date;
  updatedAt: Date;
}
