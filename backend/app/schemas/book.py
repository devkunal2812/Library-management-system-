"""
Pydantic schemas for the Book resource.

BookBase       -> shared fields
BookCreate     -> payload for POST /books
BookUpdate     -> payload for PUT /books/{id} (all fields optional = partial update)
BookResponse   -> what the API returns (includes id, timestamps)
"""

from datetime import datetime
from typing import Optional

from pydantic import BaseModel, Field, field_validator

CURRENT_YEAR_CEILING = datetime.utcnow().year + 1


class BookBase(BaseModel):
    title: str = Field(..., min_length=1, max_length=500)
    author: str = Field(..., min_length=1, max_length=300)
    genre: str = Field(..., min_length=1, max_length=100)
    published_year: int = Field(..., ge=0, le=CURRENT_YEAR_CEILING)
    available: bool = True

    @field_validator("title", "author", "genre")
    @classmethod
    def strip_and_require_non_empty(cls, value: str) -> str:
        stripped = value.strip()
        if not stripped:
            raise ValueError("must not be blank")
        return stripped


class BookCreate(BookBase):
    """Payload for creating a new book. All base fields required."""
    pass


class BookUpdate(BaseModel):
    """Payload for updating a book. Every field optional (partial update)."""
    title: Optional[str] = Field(None, min_length=1, max_length=500)
    author: Optional[str] = Field(None, min_length=1, max_length=300)
    genre: Optional[str] = Field(None, min_length=1, max_length=100)
    published_year: Optional[int] = Field(None, ge=0, le=CURRENT_YEAR_CEILING)
    available: Optional[bool] = None

    @field_validator("title", "author", "genre")
    @classmethod
    def strip_and_require_non_empty(cls, value: Optional[str]) -> Optional[str]:
        if value is None:
            return value
        stripped = value.strip()
        if not stripped:
            raise ValueError("must not be blank")
        return stripped


class BookResponse(BookBase):
    id: str
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}


class PaginatedBooksResponse(BaseModel):
    items: list[BookResponse]
    total: int
    page: int
    page_size: int
    total_pages: int
