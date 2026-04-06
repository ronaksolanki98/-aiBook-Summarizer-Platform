from io import BytesIO

from PyPDF2 import PdfReader


def extract_text_from_pdf(contents: bytes) -> str:
    reader = PdfReader(BytesIO(contents))
    return "\n".join(page.extract_text() or "" for page in reader.pages)
