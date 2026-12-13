import { productDTO } from "../dtos/product-dto";
import { IProductModel } from "../../model/product-model";

const mapDbToDto = (dbModel: IProductModel): productDTO => {
  return {
    id: dbModel.id,
    name: dbModel.name || null,
    price: dbModel.price || null,
    description: dbModel.description || null,
    published: dbModel.published || null,
    image: dbModel.image || null,
    created_on: dbModel.created_on || null,
    edited_on: dbModel.edited_on || null,
    action_type: dbModel.action_type || null,
  };
};

const mapDbListToDtoList = (dbModels: IProductModel[]): productDTO[] => {
  return dbModels.map(mapDbToDto);
};

export { mapDbToDto, mapDbListToDtoList };
