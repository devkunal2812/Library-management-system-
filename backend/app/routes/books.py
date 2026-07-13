"""
Books router.

GET    /books           -> list (search, filter, sort, paginate)
GET    /books/stats      -> stats for dashboard cards
GET    /books/{id}      -> single book
POST   /books           -> create
PUT    /books/{id}      -> update (partial)
DELETE /books/{id}      -> delete
"""

import logging
from typing import Optional

from fastapi import APIRouter, Query

from app.schemas.book import BookCreate, BookUpdate
from app.services import book_service
from app.utils.response import success_response

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/books", tags=["books"])


@router.get("")
async def get_books(
    search: Optional[str] = Query(None, description="Search title, author, or genre"),
    genre: Optional[str] = Query(None),
    author: Optional[str] = Query(None),
    available: Optional[bool] = Query(None),
    sort: str = Query("newest", pattern="^(title_asc|title_desc|newest|oldest)$"),
    page: int = Query(1, ge=1),
    page_size: int = Query(10, ge=1, le=100),
):
    result = book_service.list_books(
        search=search,
        genre=genre,
        author=author,
        available=available,
        sort=sort,
        page=page,
        page_size=page_size,
    )
    return success_response("Books fetched successfully", data=result)


@router.get("/stats")
async def get_stats():
    stats = book_service.get_stats()
    return success_response("Stats fetched successfully", data=stats)


@router.get("/{book_id}")
async def get_book(book_id: str):
    book = book_service.get_book_by_id(book_id)
    return success_response("Book fetched successfully", data=book)


@router.post("")
async def create_book(payload: BookCreate):
    book = book_service.create_book(payload)
    return success_response("Book created successfully", data=book, status_code=201)


@router.put("/{book_id}")
async def update_book(book_id: str, payload: BookUpdate):
    book = book_service.update_book(book_id, payload)
    return success_response("Book updated successfully", data=book)


@router.delete("/{book_id}")
async def delete_book(book_id: str):
    book_service.delete_book(book_id)
    return success_response("Book deleted successfully", data={"id": book_id})
