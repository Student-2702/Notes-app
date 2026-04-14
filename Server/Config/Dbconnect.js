
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();
const connectDB = async () => {

    const DB_URL = process.env.DB_URL;
    try {
        await mongoose.connect(DB_URL);
        console.log("COnnect to db success");
    } catch (err) {
        console.log("Error", err.message);
    }
}

export default connectDB;