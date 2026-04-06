from __future__ import annotations

import requests
from pydantic import BaseModel

from ..config import settings


class OllamaResponse(BaseModel):
    response: str | None = None


class OllamaClient:
    def __init__(self) -> None:
        self.base_url = settings.ollama_url.rstrip("/")
        self.model = settings.ollama_model
        self.timeout = settings.ollama_timeout
        self.headers: dict[str, str] = {}
        if settings.api_key:
            self.headers["Authorization"] = f"Bearer {settings.api_key}"

    def summarize(self, text: str) -> str:
        payload = {
            "model": self.model,
            "prompt": f"Summarize the following content concisely:\n\n{text}",
            "stream": False,
        }
        response = requests.post(
            f"{self.base_url}/api/generate",
            json=payload,
            timeout=self.timeout,
            headers=self.headers,
        )
        response.raise_for_status()
        parsed = OllamaResponse(**response.json())
        return parsed.response or ""


ollama_client = OllamaClient()
