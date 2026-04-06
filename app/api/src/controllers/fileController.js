const axios = require("axios");
const createHttpError = require("http-errors");
const fs = require("fs");
const { cleanup } = require("../utils/storage");
const config = require("../config");
const logger = require("../utils/logger");

const handleFile = async (req, res, next) => {
  if (!req.file) {
    return next(createHttpError(400, "Missing PDF file"));
  }

  const formData = new (require("form-data"))();
  const fileStream = fs.createReadStream(req.file.path);
  formData.append("file", fileStream);
  formData.append("source", "web-client");

  try {
    const response = await axios.post(config.aiEndpoint, formData, {
      headers: {
        ...formData.getHeaders(),
        ...(config.aiApiKey ? { Authorization: `Bearer ${config.aiApiKey}` } : {}),
      },
      timeout: config.aiTimeout,
    });

    res.status(200).json({
      filename: req.file.originalname,
      summary: response.data.summary,
      wordCount: response.data.word_count,
    });
  } catch (error) {
    logger.error(
      { err: error, url: req.originalUrl, status: error.response?.status },
      "ai-call-failed"
    );
    next(createHttpError(502, "AI engine unavailable"));
  } finally {
    cleanup(req.file.path);
  }
};

module.exports = {
  handleFile,
};
