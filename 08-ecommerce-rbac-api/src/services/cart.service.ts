import cartModel from '../models/cart';
import productVariantModel from '../models/productVariant';
import { ICreateCartDto, IUpdateCartDto } from '../utils/dtos/cart.dto';
import { Messages } from '../utils/helper/constants/message';


  const create = async (data: ICreateCartDto) => {
    if (!data) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    // Validate all items in the cart
    for (const item of data.products) {
      const variant = await productVariantModel.findById(item.productVariantStockId);
      if (!variant) throw new Error(`Variant not found for item: ${item.productName}`);
      if (!variant.isActive) throw new Error(`Product ${item.productName} is not active`);
      if (variant.stockQuantity < item.quantityOrderedByUser) {
        throw new Error(`Insufficient stock for ${item.productName}. Available: ${variant.stockQuantity}`);
      }
      
      // Enforce correct pricing and subtotal calculation
      item.variantPrice = variant.variantPrice;
      item.subtotal = variant.variantPrice * item.quantityOrderedByUser;
    }
    
    return await cartModel.create(data);
  }

  const findAll = async (query = {}) => {
    return await cartModel.find(query);
  }

  const findById = async (id: string) => {
    if (!id) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    return await cartModel.findById(id);
  }

  const update = async (id: string, data: IUpdateCartDto) => {
    if (!id || !data) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    if (data.products) {
      for (const item of data.products) {
        const variant = await productVariantModel.findById(item.productVariantStockId);
        if (!variant) throw new Error(`Variant not found for item: ${item.productName}`);
        if (!variant.isActive) throw new Error(`Product ${item.productName} is not active`);
        if (variant.stockQuantity < item.quantityOrderedByUser) {
          throw new Error(`Insufficient stock for ${item.productName}. Available: ${variant.stockQuantity}`);
        }
        
        item.variantPrice = variant.variantPrice;
        item.subtotal = variant.variantPrice * item.quantityOrderedByUser;
      }
    }
    return await cartModel.findByIdAndUpdate(id, data, { new: true });
  }

  const deleteItem = async (id: string) => {
    if (!id) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    return await cartModel.findByIdAndDelete(id);
  }

export default {
  create,
  findAll,
  findById,
  update,
  delete: deleteItem
};
