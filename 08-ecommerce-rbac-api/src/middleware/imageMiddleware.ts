import multer from "multer";
import path from "path";
import { Request } from "express";


const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "./uploads/product-images");
    },

    filename: (req, file, cb) => {
        const uniqueName =file.originalname+"-"+ Date.now() + path.extname(file.originalname);

        cb(null, uniqueName);
    }
});

const fileFilter = (req: Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {

    const allowfiles = ['.jpg', '.png', '.img', '.jpeg'];
    const fileextension = path.extname(file.originalname).toLowerCase();
    if (allowfiles.includes(fileextension)) {
        cb(null, true);
    } else {
        cb(new Error('Invalid file type'));
    }
}

export const upload = multer({
    storage,
    fileFilter
});
