const path = require("path");
const dotenv = require("dotenv");

const envFile = process.env.NODE_ENV === "test" ? ".env.test" : ".env";
dotenv.config({ path: path.resolve(process.cwd(), "configs", envFile) });

const storageDir = path.resolve(
  process.env.FILE_STORAGE_PATH || path.join(process.cwd(), "app", "api", "storage", "uploads")
);

module.exports = {
  port: Number(process.env.API_PORT) || 5000,
  aiEndpoint: process.env.AI_ENGINE_URL || "http://localhost:8000/api/summarize",
  aiApiKey: process.env.AI_ENGINE_API_KEY || "",
  aiTimeout: Number(process.env.AI_TIMEOUT_MS) || 20000,
  storageDir,
  corsOrigins: (() => {
    const origins = (process.env.CORS_ORIGIN || "*")
      .split(",")
      .map((origin) => origin.trim())
      .filter(Boolean);
    return origins.length ? origins : ["*"];
  })(),
};
