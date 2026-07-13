"""
Domain-level exceptions.

Services raise these instead of raw HTTPException, so business logic
stays framework-agnostic. The global handlers in
middleware/exception_handler.py translate them into the standard
response envelope.
"""


class AppError(Exception):
    """Base class for all custom application errors."""

    def __init__(self, message: str, status_code: int = 400, error: dict | None = None):
        self.message = message
        self.status_code = status_code
        self.error = error or {}
        super().__init__(message)


class NotFoundError(AppError):
    def __init__(self, message: str = "Resource not found", error: dict | None = None):
        super().__init__(message, status_code=404, error=error)


class ValidationError(AppError):
    def __init__(self, message: str = "Validation failed", error: dict | None = None):
        super().__init__(message, status_code=422, error=error)


class DatabaseError(AppError):
    def __init__(self, message: str = "Database operation failed", error: dict | None = None):
        super().__init__(message, status_code=500, error=error)
