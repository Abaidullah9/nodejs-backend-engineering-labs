import express, { Express, Request, Response } from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db';
import routes from './routes/index';
import { errorHandler } from './middleware/errorMiddleware';
import multer from 'multer';
import cookieParser from 'cookie-parser';

dotenv.config();

connectDB();

const app: Express = express();
app.use(cookieParser())
app.use(express.json());

app.use('/api', routes);
app.use(errorHandler);
app.use('/uploads', express.static('uploads'));
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
});