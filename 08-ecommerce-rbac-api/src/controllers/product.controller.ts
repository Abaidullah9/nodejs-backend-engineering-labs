import { Request, Response } from 'express';
import productService from '../services/product.service';
import { ErrorCode } from '../utils/helper/constants/enum';
import { Messages } from '../utils/helper/constants/message';


  const create = async (req: Request, res: Response) => {
    const doc = await productService.create(req.body);
    res.status(ErrorCode.CREATED).json({ success: true, data: doc, message: Messages.MSG_PRODUCT_CREATED });
  }

  const getAll = async (req: Request, res: Response) => {
    const filters = {
      keyword: req.query.keyword as string,
      categoryId: req.query.categoryId as string,
      brandId: req.query.brandId as string,
      colorId: req.query.colorId as string,
      sizeId: req.query.sizeId as string,
      minPrice: req.query.minPrice ? Number(req.query.minPrice) : undefined,
      maxPrice: req.query.maxPrice ? Number(req.query.maxPrice) : undefined,
      sortBy: req.query.sortBy as any,
      page: req.query.page ? Number(req.query.page) : undefined,
      limit: req.query.limit ? Number(req.query.limit) : undefined,
    };
    
    const docs = await productService.findAll(filters);
    res.status(ErrorCode.SUCCESS).json({ success: true, data: docs, message: Messages.MSG_PRODUCT_FETCHED });
  }

  const getById = async (req: Request, res: Response) => {
    const doc = await productService.findById(req.params.id as string);
    if (!doc) return res.status(ErrorCode.NOT_FOUND).json({ success: false, message: Messages.MSG_PRODUCT_NOT_FOUND });
    res.status(ErrorCode.SUCCESS).json({ success: true, data: doc, message: Messages.MSG_PRODUCT_FETCHED });
  }

  const update = async (req: Request, res: Response) => {
    const doc = await productService.update(req.params.id as string, req.body);
    if (!doc) return res.status(ErrorCode.NOT_FOUND).json({ success: false, message: Messages.MSG_PRODUCT_NOT_FOUND });
    res.status(ErrorCode.SUCCESS).json({ success: true, data: doc, message: Messages.MSG_PRODUCT_FETCHED });
  }

  const deleteItem = async (req: Request, res: Response) => {
    const doc = await productService.delete(req.params.id as string);
    if (!doc) return res.status(ErrorCode.NOT_FOUND).json({ success: false, message: Messages.MSG_PRODUCT_NOT_FOUND });
    res.status(ErrorCode.SUCCESS).json({ success: true, message: Messages.MSG_PRODUCT_DELETED });
  }

export default {
  create,
  getAll,
  getById,
  update,
  delete: deleteItem
};
