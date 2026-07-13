"""
Global exception handlers.

Registered once in main.py via register_exception_handlers(app).
Ensures every error response — whether a known AppError, a FastAPI
validation error, or an unexpected exception — comes back in the
same { success, message, error } shape instead of leaking stack
traces or inconsistent formats to the client.
"""

import logging

from fastapi import FastAPI, Request, status
from fastapi.exceptions import RequestValidationError

from app.utils.exceptions import AppError
from app.utils.response import error_response

logger = logging.getLogger(__name__)


def register_exception_handlers(app: FastAPI) -> None:
    @app.exception_handler(AppError)
    async def app_error_handler(request: Request, exc: AppError):
        logger.warning("AppError on %s %s: %s", request.method, request.url.path, exc.message)
        return error_response(exc.message, error=exc.error, status_code=exc.status_code)

    @app.exception_handler(RequestValidationError)
    async def validation_error_handler(request: Request, exc: RequestValidationError):
        logger.info("Validation error on %s %s: %s", request.method, request.url.path, exc.errors())
        return error_response(
            "Validation failed",
            error={"details": exc.errors()},
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
        )

    @app.exception_handler(Exception)
    async def unhandled_exception_handler(request: Request, exc: Exception):
        logger.exception("Unhandled exception on %s %s", request.method, request.url.path)
        return error_response(
            "Internal server error",
            error={"type": type(exc).__name__} if not _is_production() else {},
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        )


def _is_production() -> bool:
    from app.config import get_settings

    return get_settings().is_production
