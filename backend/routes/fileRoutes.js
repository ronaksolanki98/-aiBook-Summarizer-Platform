const express = require("express");
const router = express.Router();
const multer = require("multer");
const { handleFileUpload } = require("../controllers/fileController");

const upload = multer({ dest: "uploads/" });

router.post("/", upload.single("file"), handleFileUpload);

module.exports = router;
