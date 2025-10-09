import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const MONGO_URI = process.env.MONGO_URI;

const connectDatabase = async () => {
  try {
    await mongoose.connect(MONGO_URI, {
      serverSelectionTimeoutMS: 5000, // Optional: fail fast
      family: 4, // Optional: force IPv4 if needed
    });
    console.log("MongoDB connected");
  } catch (e) {
    console.log(e.stack);
    process.exit(1);
  }
};

export default connectDatabase;
