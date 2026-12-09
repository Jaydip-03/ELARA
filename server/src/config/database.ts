import mongoose from "mongoose";
import dns from "dns";

// Ensure Node uses public DNS resolvers to handle MongoDB Atlas SRV records smoothly on Windows
try {
  dns.setServers(["8.8.8.8", "1.1.1.1"]);
} catch {
  // Ignore if custom DNS cannot be set
}

const connectDatabase = async (): Promise<void> => {
  try {
    const mongoUri = process.env.MONGODB_URI;

    if (!mongoUri) {
      throw new Error("MONGODB_URI is not defined");
    }

    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 5000,
    });

    console.log("🍃 MongoDB Atlas connected successfully");
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error);
    // Don't crash immediately in dev so that fallback logic or server health remains accessible
  }
};

export default connectDatabase;