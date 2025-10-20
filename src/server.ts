import express, { NextFunction, Request, Response } from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { config } from "./config/app.config";
import { connectDB, disconnectDB } from "./config/db";
import appRoute from "./routes/index";

const app = express();

app.set("trust proxy", 1);

app.use(helmet());

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

if (config.NODE_ENV !== "test") {
  app.use(morgan(config.NODE_ENV === "production" ? "combined" : "dev"));
}

(async () => {
  try {
    await connectDB();

    app.use("/", appRoute);

    app.use((req: Request, res: Response) => {
      res.status(404).json({
        status: "error",
        message: `Can't find ${req.originalUrl} on this server!`,
      });
    });

    app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
      console.error("Unhandled error:", err);
      res.status(500).json({
        status: "error",
        message: err.message || "Internal server error",
      });
    });

    app.listen(config.port, () => {
      console.info(`server is running on http://localhost:${config.port}`);
    });
  } catch (error) {
    console.error("Failed to start the server", error);

    if (config.NODE_ENV === "production") {
      process.exit(1);
    }
  }
})();

const handleServerShutdown = async () => {
  try {
    await disconnectDB();
    console.warn("Server SHUTDOWN!!!");
    process.exit(1);
  } catch (error) {
    console.error("Error during server shutdown", error);
  }
};

process.on("SIGTERM", handleServerShutdown);
process.on("SIGINT", handleServerShutdown);
