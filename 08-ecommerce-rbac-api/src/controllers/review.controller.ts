import { Request, Response } from 'express';
import reviewService from '../services/review.service';
import { ErrorCode } from '../utils/helper/constants/enum';
import { Messages } from '../utils/helper/constants/message';


  const create = async (req: Request, res: Response) => {
    const doc = await reviewService.create(req.body);
    res.status(ErrorCode.CREATED).json({ success: true, data: doc, message: Messages.MSG_REVIEW_CREATED });
  }

  const getAll = async (req: Request, res: Response) => {
    const docs = await reviewService.findAll(req.query);
    res.status(ErrorCode.SUCCESS).json({ success: true, data: docs, message: Messages.MSG_REVIEW_FETCHED });
  }

  const getById = async (req: Request, res: Response) => {
    const doc = await reviewService.findById(req.params.id as string);
    if (!doc) return res.status(ErrorCode.NOT_FOUND).json({ success: false, message: Messages.MSG_REVIEW_NOT_FOUND });
    res.status(ErrorCode.SUCCESS).json({ success: true, data: doc, message: Messages.MSG_REVIEW_FETCHED });
  }

  const update = async (req: Request, res: Response) => {
    const doc = await reviewService.update(req.params.id as string, req.body);
    if (!doc) return res.status(ErrorCode.NOT_FOUND).json({ success: false, message: Messages.MSG_REVIEW_NOT_FOUND });
    res.status(ErrorCode.SUCCESS).json({ success: true, data: doc, message: Messages.MSG_REVIEW_FETCHED });
  }

  const deleteItem = async (req: Request, res: Response) => {
    const doc = await reviewService.delete(req.params.id as string);
    if (!doc) return res.status(ErrorCode.NOT_FOUND).json({ success: false, message: Messages.MSG_REVIEW_NOT_FOUND });
    res.status(ErrorCode.SUCCESS).json({ success: true, message: Messages.MSG_REVIEW_DELETED });
  }

export default {
  create,
  getAll,
  getById,
  update,
  delete: deleteItem
};
