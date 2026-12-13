export interface ICreateShippingAddressDto {
  userId: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  country: string;
  zipcode: string;
  isDefault?: boolean;
}

export interface IUpdateShippingAddressDto {
  userId?: string;
  phone?: string;
  street?: string;
  city?: string;
  state?: string;
  country?: string;
  zipcode?: string;
  isDefault?: boolean;
}

export interface IShippingAddressResponseDto {
  _id: string;
  userId: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  country: string;
  zipcode: string;
  isDefault: boolean;
  createdAt: Date;
  updatedAt: Date;
}
