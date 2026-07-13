"""
Standard response envelope.

Every endpoint returns one of these two shapes, per the project spec:

Success:
{ "success": true, "message": "...", "data": {} }

Error:
{ "success": false, "message": "...", "error": {} }
"""

from typing import Any, Optional

from fastapi.responses import JSONResponse


def success_response(
    message: str,
    data: Any = None,
    status_code: int = 200,
) -> JSONResponse:
    return JSONResponse(
        status_code=status_code,
        content={
            "success": True,
            "message": message,
            "data": data,
        },
    )


def error_response(
    message: str,
    error: Optional[Any] = None,
    status_code: int = 400,
) -> JSONResponse:
    return JSONResponse(
        status_code=status_code,
        content={
            "success": False,
            "message": message,
            "error": error if error is not None else {},
        },
    )
