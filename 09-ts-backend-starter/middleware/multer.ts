import multer from 'multer';
import * as Paths from "../source/utility/helper/constants/path"
const fs = require('fs');
const path = require('path');
let uploadsPath = process.env.UPLOAD_PATH || "uploads";

// Helper function to ensure directory exists
const ensureDirectoryExists = (directoryPath: string) => {
  if (!fs.existsSync(directoryPath)) {
    fs.mkdirSync(directoryPath, { recursive: true });
  }
};

//Add file directly in uploads folder
const upload = multer({
  storage: multer.diskStorage({
    destination: (req, file, cb) => {
      const dir = uploadsPath;
      ensureDirectoryExists(dir);
      cb(null, dir);
    },
    filename: (req, file, cb) => {
      cb(null, Date.now() + '-' + file.originalname);
    },
  }),
});

//Add file directly in uploads folder
const uploadUserImage = multer({
  storage: multer.diskStorage({
    destination: (req, file, cb) => {
      const dir = path.join(uploadsPath, Paths.Path.USER_IMAGE);
      ensureDirectoryExists(dir);
      cb(null, dir);
    },
    filename: (req, file, cb) => {
      cb(null, Date.now() + '-' + file.originalname);
    },
  }),
});


export {
  upload,
  uploadUserImage,
}
