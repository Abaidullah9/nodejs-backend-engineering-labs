import { Request, Response } from 'express';
import actionService from '../services/action.service';
import { ErrorCode } from '../utils/helper/constants/enum';
import { Messages } from '../utils/helper/constants/message';


  const create = async (req: Request, res: Response) => {
    const doc = await actionService.create(req.body);
    res.status(ErrorCode.CREATED).json({ success: true, data: doc, message: Messages.MSG_ACTION_CREATED });
  }

  const getAll = async (req: Request, res: Response) => {
    const docs = await actionService.findAll(req.query);
    res.status(ErrorCode.SUCCESS).json({ success: true, data: docs, message: Messages.MSG_ACTION_FETCHED });
  }

  const getById = async (req: Request, res: Response) => {
    const doc = await actionService.findById(req.params.id as string);
    if (!doc) return res.status(ErrorCode.NOT_FOUND).json({ success: false, message: Messages.MSG_ACTION_NOT_FOUND });
    res.status(ErrorCode.SUCCESS).json({ success: true, data: doc, message: Messages.MSG_ACTION_FETCHED });
  }

  const update = async (req: Request, res: Response) => {
    const doc = await actionService.update(req.params.id as string, req.body);
    if (!doc) return res.status(ErrorCode.NOT_FOUND).json({ success: false, message: Messages.MSG_ACTION_NOT_FOUND });
    res.status(ErrorCode.SUCCESS).json({ success: true, data: doc, message: Messages.MSG_ACTION_FETCHED });
  }

  const deleteItem = async (req: Request, res: Response) => {
    const doc = await actionService.delete(req.params.id as string);
    if (!doc) return res.status(ErrorCode.NOT_FOUND).json({ success: false, message: Messages.MSG_ACTION_NOT_FOUND });
    res.status(ErrorCode.SUCCESS).json({ success: true, message: Messages.MSG_ACTION_DELETED });
  }

export default {
  create,
  getAll,
  getById,
  update,
  delete: deleteItem
};
