from fastapi import APIRouter, File, HTTPException, UploadFile

from ..config import settings
from ..services.ollama_client import ollama_client
from ..utils.formatters import normalize_summary
from ..utils.pdf_reader import extract_text_from_pdf

router = APIRouter()


@router.post("/summarize")
async def summarize_file(file: UploadFile = File(...)) -> SummaryResponse:
    if not file.filename.lower().endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF uploads are supported")

    contents = await file.read()
    if not contents:
        raise HTTPException(status_code=400, detail="Uploaded PDF is empty")

    text = extract_text_from_pdf(contents)
    if not text.strip():
        raise HTTPException(status_code=422, detail="PDF text could not be parsed")

    if len(text) > settings.max_chars:
        raise HTTPException(
            status_code=413,
            detail="Document too large; split it into smaller files before uploading.",
        )

    summary = ollama_client.summarize(text)
    normalized = normalize_summary(summary)

    return {"summary": normalized.summary, "word_count": normalized.words}
