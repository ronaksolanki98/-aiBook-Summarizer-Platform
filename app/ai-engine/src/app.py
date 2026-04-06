from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .config import settings
from .routers import summarizer_router


def create_app() -> FastAPI:
    app = FastAPI(
        title="aiBook AI Engine",
        version="1.0.0",
        openapi_url=f"{settings.api_prefix}/openapi.json",
    )

    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.origins,
        allow_credentials=True,
        allow_methods=["*"]
        if settings.environment == "development"
        else settings.origins,
        allow_headers=["*"]
        if settings.environment == "development"
        else settings.origins,
    )

    app.include_router(summarizer_router, prefix=settings.api_prefix)

    @app.get("/health")
    def health_check() -> dict[str, str]:
        return {"status": "ok", "environment": settings.environment}

    return app


def get_application() -> FastAPI:
    return create_app()

app = get_application()
