const express = require("express");
const multer = require("multer");
const cors = require("cors");
const path = require("path");
const axios = require("axios");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json());

const upload = multer({ dest: "uploads/" });

app.post("/upload", upload.single("file"), async (req, res) => {
  const file = req.file;

  try {
    const response = await axios.post(
      "http://localhost:8000/summarize/",
      fs.createReadStream(file.path),
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    fs.unlinkSync(file.path); // clean temp file
    res.json({ summary: response.data.summary });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: "Summarization failed" });
  }
});

app.listen(5000, () => {
  console.log("Backend running at http://localhost:5000");
});
