const FormData = require("form-data");
const { Blob } = require("buffer");
const fs = require("fs");
const axios = require("axios");
const path = require("path");

exports.handleFileUpload = async (req, res) => {
  if (!req.file) return res.status(400).send("No file uploaded");

  const filePath = path.join(__dirname, "..", "uploads", req.file.filename);
  const fileBuffer = fs.readFileSync(filePath);

  const formData = new FormData();
  formData.append("file", new Blob([fileBuffer]), req.file.originalname);

  try {
    const response = await axios.post(
      "http://localhost:8000/summarize/",
      formData,
      {
        headers: formData.getHeaders(),
      }
    );

    res.status(200).json({
      filename: req.file.originalname,
      summary: response.data.summary,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "AI summarization failed" });
  }
};
