const express = require("express");
const cors = require("cors");
const routes = require("./routes");
const logger = require("./utils/logger");
const config = require("./config");

const createApp = () => {
  const app = express();

  app.use(
    cors({
      origin: config.corsOrigins,
      credentials: true,
      methods: ["GET", "POST", "OPTIONS"],
      allowedHeaders: ["Content-Type", "Authorization"],
    })
  );

  app.use(express.json({ limit: "2mb" }));
  app.use(express.urlencoded({ extended: false }));

  app.use(
    "/health",
    (_, res) => res.json({ status: "ok", uptime: process.uptime() })
  );

  app.use("/api/files", routes.files);

  app.use((req, res, next) => {
    const err = new Error("Endpoint not found");
    err.status = 404;
    next(err);
  });

  app.use((err, req, res, next) => {
    logger.error({ err, url: req.originalUrl }, "request-failed");
    res.status(err.status || 500).json({
      error: err.message || "Internal Server Error",
    });
  });

  return app;
};

module.exports = createApp;
