const fs = require("fs");
const config = require("../config");

const ensureUploadDir = () => {
  if (!fs.existsSync(config.storageDir)) {
    fs.mkdirSync(config.storageDir, { recursive: true });
  }
  return config.storageDir;
};

const cleanup = async (filePath) => {
  try {
    await fs.promises.unlink(filePath);
  } catch (error) {
    // swallow because cleanup failure should not fail the whole request
  }
};

module.exports = {
  ensureUploadDir,
  cleanup,
};
