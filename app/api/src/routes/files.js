const express = require("express");
const upload = require("../middleware/upload");
const controller = require("../controllers/fileController");

const router = express.Router();

router.post("/upload", upload.single("file"), controller.handleFile);

module.exports = router;
