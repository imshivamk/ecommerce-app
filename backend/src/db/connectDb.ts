import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const MONGO_URI = process.env.MONGO_URI;

export const connectDb = async () => {
  try {
    const conn = await mongoose.connect(MONGO_URI as string);

    console.log(`Connected to MongoDb: ${conn.connection.host}`);

  } catch (error: any) {

    console.log("Error connecting to database!", error.message);
    process.exit(1);
    
  }
};
