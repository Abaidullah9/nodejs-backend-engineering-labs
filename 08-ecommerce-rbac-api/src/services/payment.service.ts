import paymentModel from '../models/payment';
import orderModel from '../models/order';
import { ICreatePaymentDto, IUpdatePaymentDto } from '../utils/dtos/payment.dto';
import { OrderPaymentStatus, PaymentStatus } from '../utils/helper/constants/enum';
import { Messages } from '../utils/helper/constants/message';


  const create = async (data: ICreatePaymentDto) => {
    if (!data) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    const order = await orderModel.findById(data.orderId);
    if (!order) throw new Error(Messages.MSG_ORDER_NOT_FOUND);

    if (data.paidAmount < order.total) {
      throw new Error(Messages.MSG_PAYMENT_INSUFFICIENT);
    }

    // Here you would normally interface with Stripe / PayPal
    // We mock success for now
    data.paymentStatus = PaymentStatus.SUCCESS;

    const payment = await paymentModel.create(data);

    // Automatically update the order status
    await orderModel.findByIdAndUpdate(order._id, { 
      paymentStatus: OrderPaymentStatus.PAID 
    });

    return payment;
  }

  const findAll = async (query = {}) => {
    return await paymentModel.find(query);
  }

  const findById = async (id: string) => {
    if (!id) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    return await paymentModel.findById(id);
  }

  const update = async (id: string, data: IUpdatePaymentDto) => {
    if (!id || !data) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    return await paymentModel.findByIdAndUpdate(id, data, { new: true });
  }

  const deleteItem = async (id: string) => {
    if (!id) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    return await paymentModel.findByIdAndDelete(id);
  }

export default {
  create,
  findAll,
  findById,
  update,
  delete: deleteItem
};
