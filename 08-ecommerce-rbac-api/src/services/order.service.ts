import orderModel from '../models/order';
import productVariantModel from '../models/productVariant';
import couponModel from '../models/coupon';
import { ICreateOrderDto, IUpdateOrderDto } from '../utils/dtos/order.dto';
import { Messages } from '../utils/helper/constants/message';


  const create = async (data: ICreateOrderDto) => {
    if (!data) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    // Verify coupon if provided
    let calculatedCouponDiscount = 0;
    if (data.coupon && data.coupon.couponId) {
      const coupon = await couponModel.findById(data.coupon.couponId);
      if (!coupon || !coupon.isActive) throw new Error(Messages.MSG_COUPON_INVALID);
      if (coupon.expiryDate < new Date()) throw new Error(Messages.MSG_COUPON_EXPIRED);
      if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) throw new Error(Messages.MSG_COUPON_USAGE_LIMIT);
      
      calculatedCouponDiscount = coupon.discount; // Simplified logic for fixed discount
    }

    let calculatedSubtotal = 0;

    // Verify stock and calculate total securely
    for (const item of data.products) {
      const variant = await productVariantModel.findById(item.productVariantStockId);
      if (!variant || variant.stockQuantity < item.quantityOrderedByUser) {
        throw new Error(`Insufficient stock for ${item.productName}`);
      }
      
      // Decrease stock atomically to prevent race conditions
      await productVariantModel.findByIdAndUpdate(
        item.productVariantStockId, 
        { $inc: { stockQuantity: -item.quantityOrderedByUser } }
      );
      
      // Secure the pricing
      item.originalPrice = variant.variantPrice;
      item.variantPrice = variant.variantPrice; 
      item.subtotal = item.variantPrice * item.quantityOrderedByUser;
      
      calculatedSubtotal += item.subtotal;
    }

    // Force strict calculations
    data.subtotal = calculatedSubtotal;
    data.totalDiscount = calculatedCouponDiscount + (data.discountFromSales || 0);
    data.total = (data.subtotal - data.totalDiscount) + data.tax + data.shippingFee;
    
    // Update coupon usage count
    if (data.coupon && data.coupon.couponId) {
       await couponModel.findByIdAndUpdate(data.coupon.couponId, { $inc: { usedCount: 1 } });
    }

    return await orderModel.create(data);
  }

  const findAll = async (query = {}) => {
    return await orderModel.find(query);
  }

  const findById = async (id: string) => {
    if (!id) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    return await orderModel.findById(id);
  }

  const update = async (id: string, data: IUpdateOrderDto) => {
    if (!id || !data) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    return await orderModel.findByIdAndUpdate(id, data, { new: true });
  }

  const deleteItem = async (id: string) => {
    if (!id) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    return await orderModel.findByIdAndDelete(id);
  }

export default {
  create,
  findAll,
  findById,
  update,
  delete: deleteItem
};
