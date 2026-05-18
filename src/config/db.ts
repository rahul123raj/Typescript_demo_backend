import mongoose from "mongoose";
import { UserModel } from "../models/user.model";

export async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI as string);
        console.log("DB connected");
       await  UserModel.syncIndexes()
    } catch (error) {
        console.log("DB error", error);
        process.exit(1);
    }
}