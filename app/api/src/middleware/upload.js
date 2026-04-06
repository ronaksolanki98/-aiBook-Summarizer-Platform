const multer = require("multer");
const path = require("path");
const { ensureUploadDir } = require("../utils/storage");

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, ensureUploadDir()),
  filename: (req, file, cb) =>
    cb(null, `${Date.now()}-${file.originalname.replace(/\s+/g, "-")}`),
});

module.exports = multer({ storage });
