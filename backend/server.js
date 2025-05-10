const express = require("express");
const multer = require("multer");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const axios = require("axios");

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const upload = multer({ dest: "uploads/" });

app.post("/upload", upload.single("file"), async (req, res) => {
  const filePath = path.join(__dirname, req.file.path);
  try {
    const fileContent = fs.readFileSync(filePath, "utf-8");

    // Send to AI Engine
    const aiRes = await axios.post("http://localhost:8000/summarize", {
      text: fileContent,
    });

    // Clean up uploaded file
    fs.unlinkSync(filePath);

    // Send summary back
    return res.json({ summary: aiRes.data.summary });
  } catch (err) {
    console.error("Error calling AI engine:", err);
    return res.status(500).json({ error: "AI summarization failed." });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
