from __future__ import annotations
from pathlib import Path
from typing import List

from pydantic import AnyHttpUrl, BaseSettings, Field

BASE_DIR = Path(__file__).resolve().parents[3]


def _load_origins(value: str | None) -> List[str]:
    if not value:
        return ["*"]
    return [origin.strip() for origin in value.split(",") if origin.strip()]


class Settings(BaseSettings):
    app_port: int = Field(8000, env="AI_ENGINE_PORT")
    allowed_origins: str = Field("*", env="AI_ALLOWED_ORIGINS")
    ollama_url: AnyHttpUrl = Field("http://localhost:11434", env="OLLAMA_URL")
    ollama_model: str = Field("llama3", env="OLLAMA_MODEL")
    ollama_timeout: int = Field(30, env="OLLAMA_TIMEOUT")
    max_chars: int = Field(200_000, env="AI_MAX_CHARS")
    api_prefix: str = Field("/api", env="AI_API_PREFIX")
    environment: str = Field("development", env="AI_ENVIRONMENT")
    api_key: str | None = Field(None, env="OLLAMA_API_KEY")

    class Config:
        env_file = BASE_DIR / "configs" / ".env"
        env_file_encoding = "utf-8"

    @property
    def origins(self) -> List[str]:
        return _load_origins(self.allowed_origins)


settings = Settings()
