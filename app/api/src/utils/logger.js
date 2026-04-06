const pino = require("pino");

const level = process.env.LOG_LEVEL || "info";

const logger = pino({
  level,
  base: { env: process.env.NODE_ENV || "development" },
  timestamp: pino.stdTimeFunctions.isoTime,
});

module.exports = logger;
