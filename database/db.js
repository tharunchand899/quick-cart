// lib/connectDB.js
import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error("❌ MONGODB_URI is not defined in environment variables");
}

let isConnected = false; // ✅ Global flag to reuse existing connections

export const connectDB = async () => {
  if (isConnected) {
    // If already connected, reuse it
    console.log("✅ Using existing MongoDB connection");
    return;
  }

  try {
    const db = await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 10000, // wait max 10s for MongoDB to respond
    });

    isConnected = db.connections[0].readyState;
    console.log("✅ MongoDB connected successfully!");
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error.message);
    throw new Error("MongoDB connection failed");
  }
};
