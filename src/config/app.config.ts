import dotenv from "dotenv";
dotenv.config();

export const config = {
  port: process.env.PORT || 9000,
  NODE_ENV: process.env.NODE_ENV,
  MONGO_URI: process.env.MONGO_URI,
};
