import mongoose from "mongoose";
import type { ConnectOptions } from "mongoose";
import { config } from "./app.config";

const clientOptions: ConnectOptions = {
  dbName: "STRING_ANALYZER",
  appName: "string-analyzer-api",
  serverApi: {
    version: "1",
    strict: true,
    deprecationErrors: true,
  },
};

export const connectDB = async (): Promise<void> => {
  if (!config.MONGO_URI) {
    throw new Error("MongoDB URL not found");
  }

  try {
    await mongoose.connect(config.MONGO_URI, clientOptions);
    console.info("Connected to database successfully.", {
      uri: config.MONGO_URI,
      options: clientOptions,
    });
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    console.error("Error connecting to database", error);
  }
};


export const disconnectDB = async (): Promise<void> => {
  try {
    await mongoose.disconnect();
    console.info("Disconnected from database successfully", {
      uri: config.MONGO_URI,
      options: clientOptions,
    });
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(error.message);
    }
    console.error("Error disconnecting from database", error);
  }
};