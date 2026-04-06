"use client";

import { useState } from "react";
import axios from "axios";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/+$/, "") ||
  "http://localhost:5000";

export default function FileUpload() {
  const [file, setFile] = useState<File | null>(null);
  const [summary, setSummary] = useState<string>("");
  const [status, setStatus] = useState<"idle" | "uploading" | "done">("idle");
  const [error, setError] = useState<string>("");

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setError("");
    setSummary("");
    const candidate = event.target.files?.[0] ?? null;
    setFile(candidate);
  };

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a file before uploading.");
      return;
    }

    setStatus("uploading");
    setError("");
    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await axios.post(`${API_BASE_URL}/api/files/upload`, formData);

      setSummary(response.data.summary);
      setStatus("done");
    } catch (uploadError) {
      console.error("Upload failed:", uploadError);
      setError("We could not reach the AI service at the moment. Please retry.");
      setStatus("idle");
    }
  };

  return (
    <div className="flex flex-col gap-4 w-full max-w-2xl">
      <label className="text-sm font-medium text-gray-600">Upload a PDF</label>
      <input
        type="file"
        accept="application/pdf"
        onChange={handleChange}
        className="rounded border border-gray-300 px-3 py-2"
      />
      <button
        onClick={handleUpload}
        className="self-start rounded bg-gradient-to-r from-sky-600 to-indigo-600 px-6 py-2 text-white transition hover:opacity-90"
        disabled={status === "uploading"}
      >
        {status === "uploading" ? "Summarizing..." : "Summarize"}
      </button>
      {error && (
        <p className="text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
      {summary && (
        <section className="rounded border border-gray-200 bg-white p-4 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-700">Summary</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{summary}</p>
        </section>
      )}
    </div>
  );
}
