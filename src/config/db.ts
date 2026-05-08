import mongoose from "mongoose";

export async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI as string);
        console.log("DB connected");
    } catch (error) {
        console.log("DB error", error);
        process.exit(1);
    }
}