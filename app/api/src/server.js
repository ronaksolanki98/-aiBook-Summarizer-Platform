const createServer = require("./app");
const config = require("./config");
const logger = require("./utils/logger");

const app = createServer();

app.listen(config.port, () => {
  logger.info({ port: config.port }, "API server listening");
});

module.exports = app;
