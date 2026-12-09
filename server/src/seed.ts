import dotenv from "dotenv";
import connectDatabase from "./config/database.js";
import DestinationModel from "./models/Destination.js";
import { destinations } from "./data/destinations.js";

dotenv.config();

const seedDatabase = async (): Promise<void> => {
  try {
    await connectDatabase();

    await DestinationModel.deleteMany({});

    await DestinationModel.insertMany(destinations);

    console.log("🌍 Destination data seeded successfully");
    console.log(`📍 ${destinations.length} destinations added`);

    process.exit(0);
  } catch (error) {
    console.error("❌ Database seeding failed:", error);

    process.exit(1);
  }
};

seedDatabase();