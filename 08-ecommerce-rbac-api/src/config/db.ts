import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();
const port: number = Number(process.env.PORT);
const mongoDb: string = process.env.MongoDb! ;

const connectDB = async () => {
  try {
    await mongoose.connect(mongoDb);
    console.log(`Connected to MongoDB on  http://localhost:${port}`);
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    process.exit(1);
  }
};
export default connectDB ;