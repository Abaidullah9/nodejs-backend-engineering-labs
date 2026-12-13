import { Request, Response } from 'express';
import categoryService from '../services/category.service';
import { ErrorCode } from '../utils/helper/constants/enum';
import { Messages } from '../utils/helper/constants/message';


  const create = async (req: Request, res: Response) => {
    const doc = await categoryService.create(req.body);
    res.status(ErrorCode.CREATED).json({ success: true, data: doc, message: Messages.MSG_CATEGORY_CREATED });
  }

  const getAll = async (req: Request, res: Response) => {
    const docs = await categoryService.findAll(req.query);
    res.status(ErrorCode.SUCCESS).json({ success: true, data: docs, message: Messages.MSG_CATEGORY_FETCHED });
  }

  const getById = async (req: Request, res: Response) => {
    const doc = await categoryService.findById(req.params.id as string);
    if (!doc) return res.status(ErrorCode.NOT_FOUND).json({ success: false, message: Messages.MSG_CATEGORY_NOT_FOUND });
    res.status(ErrorCode.SUCCESS).json({ success: true, data: doc, message: Messages.MSG_CATEGORY_FETCHED });
  }

  const update = async (req: Request, res: Response) => {
    const doc = await categoryService.update(req.params.id as string, req.body);
    if (!doc) return res.status(ErrorCode.NOT_FOUND).json({ success: false, message: Messages.MSG_CATEGORY_NOT_FOUND });
    res.status(ErrorCode.SUCCESS).json({ success: true, data: doc, message: Messages.MSG_CATEGORY_FETCHED });
  }

  const deleteItem = async (req: Request, res: Response) => {
    const doc = await categoryService.delete(req.params.id as string);
    if (!doc) return res.status(ErrorCode.NOT_FOUND).json({ success: false, message: Messages.MSG_CATEGORY_NOT_FOUND });
    res.status(ErrorCode.SUCCESS).json({ success: true, message: Messages.MSG_CATEGORY_DELETED });
  }

export default {
  create,
  getAll,
  getById,
  update,
  delete: deleteItem
};
