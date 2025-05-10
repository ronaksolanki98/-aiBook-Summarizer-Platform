"use client";

import { useState } from "react";
import axios from "axios";

export default function FileUpload() {
  const [file, setFile] = useState<File | null>(null);
  const [summary, setSummary] = useState<string>("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setFile(e.target.files[0]);
      console.log("File selected:", e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      console.log("No file selected.");
      alert("Please select a file first.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post("http://localhost:8000/upload", formData);
      console.log("Backend Response:", res.data);
      setSummary(res.data.summary);
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        console.error("Full Axios Error:", error);
      } else {
        console.error("Unknown error:", error);
      }
    }
  };

  return (
    <div className="flex flex-col items-center">
      <input type="file" onChange={handleChange} />
      <button
        onClick={handleUpload}
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
      >
        Upload
      </button>
      {summary && (
        <div className="mt-6 p-4 border rounded w-full max-w-xl text-left bg-gray-100">
          <h2 className="text-lg font-semibold mb-2">Summary:</h2>
          <p>{summary}</p>
        </div>
      )}
    </div>
  );
}
