"""
FastAPI application entrypoint.

Run locally with:
    uvicorn app.main:app --reload --port 8000
"""

import logging

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import get_settings
from app.middleware.exception_handler import register_exception_handlers
from app.routes.books import router as books_router
from app.utils.logger import configure_logging
from app.utils.response import success_response

configure_logging()
logger = logging.getLogger(__name__)

settings = get_settings()

app = FastAPI(
    title="Library Management System API",
    description="REST API for managing a library's book collection.",
    version="1.0.0",
    docs_url="/api/docs",
    redoc_url="/api/redoc",
    openapi_url="/api/openapi.json",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

register_exception_handlers(app)


@app.on_event("startup")
async def on_startup():
    logger.info("Starting Library Management API in '%s' mode", settings.environment)
    logger.info("Allowed CORS origins: %s", settings.cors_origins_list)


@app.get("/", tags=["health"])
async def root():
    return success_response("Library Management API is running", data={"version": "1.0.0"})


@app.get("/api/health", tags=["health"])
async def health_check():
    return success_response("OK", data={"status": "healthy"})


app.include_router(books_router, prefix=settings.api_prefix)
