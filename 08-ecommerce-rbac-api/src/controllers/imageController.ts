import imageService from '../services/imageService';
import { Request, Response } from 'express';
import asyncHandler from '../utils/helper/catchAsync';
import { Messages } from '../utils/helper/constants/message';
import { ErrorCode } from '../utils/helper/constants/enum';
import { imageDto } from '../utils/dtos/image.dto';
import fs from 'fs/promises';
import path from 'path';
import dotenv from 'dotenv';
dotenv.config();
const saveImage = asyncHandler(async (req: Request, res: Response) => {
    const { name } = req.body;
    if (!name || !req.file) {
        return res.status(ErrorCode.BAD_REQUEST).json({ message: Messages.MSG_MISSING_REQUIRED_FIELDS });
    }
    const body: imageDto = {
        name: name,
        imagepath: req.file.path!.replace(/\\/g, '/')
    }
    const result = await imageService.saveImage(body, String(res.locals.user.userId));
    res.status(ErrorCode.CREATED).json({ message: Messages.MSG_IMAGE_SAVED, data: result });
});
const getImageByName = asyncHandler(async (req: Request, res: Response) => {
    const { name } = req.params;
    if (!name) return res.status(ErrorCode.BAD_REQUEST).json({ message: Messages.MSG_MISSING_REQUIRED_FIELDS });
    const result = await imageService.getImagesByName(name as string, String(res.locals.user.userId));
    if (!result) return res.status(ErrorCode.NOT_FOUND).json({ message: Messages.MSG_IMAGE_NOT_FOUND });
    // res.status(ErrorCode.SUCCESS).json({message:Messages.MSG_IMAGE_FOUND,data:result});
    const imagePath = path.resolve(result.imagepath);

    res.sendFile(imagePath);
})
const deleteImage = asyncHandler(async (req: Request, res: Response) => {
    const { name } = req.params;
    if (!name) return res.status(ErrorCode.BAD_REQUEST).json({ message: Messages.MSG_MISSING_REQUIRED_FIELDS });
    const imagePath = await imageService.deleteImage(name as string, String(res.locals.user.userId));
    await fs.unlink(imagePath);
    res.status(ErrorCode.SUCCESS).json({ message: Messages.MSG_IMAGE_DELETED, data: name });
})
export default {
    saveImage,
    getImageByName,
    deleteImage
}