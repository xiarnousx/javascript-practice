import mongoose from "mongoose";

const connectDB = async () => {
    const conn = await mongoose.connect(process.env.DATABASE_DSN);

    console.log(`MongoDB connected: ${conn.connection.host}`);
}

export default connectDB;