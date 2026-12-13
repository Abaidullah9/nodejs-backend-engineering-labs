import imageModel from '../models/image';
import { imageDto } from '../utils/dtos/image.dto';
import { Messages } from '../utils/helper/constants/message';
const saveImage = async (imgData: imageDto, userId: string) => {
    if (!imgData.name || !imgData.imagepath || !userId) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    
    return await imageModel.create({
        name: imgData.name,
        imagepath: imgData.imagepath,
        userId: userId
    });
}
const getImagesByName = async (name: string, userId: string) => {
    if (!name || !userId) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    return await imageModel.findOne({ name, userId });
}
const deleteImage = async (name: string, userId: string) => {
    if (!name || !userId) throw new Error(Messages.MSG_MISSING_REQUIRED_FIELDS);
    const result = await imageModel.findOneAndDelete({ name, userId });
    if (!result) throw new Error(Messages.MSG_IMAGE_NOT_FOUND);
    return result.imagepath as string;
}
export default {
    saveImage,
    getImagesByName,
    deleteImage
}