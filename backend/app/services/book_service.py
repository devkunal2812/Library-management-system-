"""
Book service — full CRUD, search, filter, sort, pagination.

Routes call into these functions only. All Supabase-specific query
building lives here so it can be swapped out without touching routes.
"""

import logging
from math import ceil
from typing import Optional

from app.database import get_supabase_client
from app.schemas.book import BookCreate, BookUpdate
from app.utils.exceptions import DatabaseError, NotFoundError

logger = logging.getLogger(__name__)

TABLE_NAME = "books"

SORT_MAP = {
    "title_asc": ("title", True),
    "title_desc": ("title", False),
    "newest": ("created_at", False),
    "oldest": ("created_at", True),
}


def list_books(
    search: Optional[str] = None,
    genre: Optional[str] = None,
    author: Optional[str] = None,
    available: Optional[bool] = None,
    sort: str = "newest",
    page: int = 1,
    page_size: int = 10,
) -> dict:
    """
    Fetch books with optional search, filters, sorting, and pagination.
    """
    client = get_supabase_client()

    try:
        query = client.table(TABLE_NAME).select("*", count="exact")

        if search:
            escaped = search.replace("%", "").replace(",", " ")
            query = query.or_(
                f"title.ilike.%{escaped}%,author.ilike.%{escaped}%,genre.ilike.%{escaped}%"
            )

        if genre:
            query = query.ilike("genre", genre)

        if author:
            query = query.ilike("author", f"%{author}%")

        if available is not None:
            query = query.eq("available", available)

        sort_column, ascending = SORT_MAP.get(sort, SORT_MAP["newest"])
        query = query.order(sort_column, desc=not ascending)

        page = max(page, 1)
        page_size = max(min(page_size, 100), 1)
        start = (page - 1) * page_size
        end = start + page_size - 1
        query = query.range(start, end)

        result = query.execute()
    except Exception as exc:
        logger.exception("Failed to list books")
        raise DatabaseError(message="Could not fetch books", error={"reason": str(exc)}) from exc

    total = result.count or 0
    total_pages = ceil(total / page_size) if total else 0

    return {
        "items": result.data or [],
        "total": total,
        "page": page,
        "page_size": page_size,
        "total_pages": total_pages,
    }


def get_book_by_id(book_id: str) -> dict:
    client = get_supabase_client()

    try:
        result = client.table(TABLE_NAME).select("*").eq("id", book_id).maybe_single().execute()
    except Exception as exc:
        logger.exception("Failed to fetch book %s", book_id)
        raise DatabaseError(message="Could not fetch book", error={"reason": str(exc)}) from exc

    if not result.data:
        raise NotFoundError(message=f"Book with id '{book_id}' not found")

    return result.data


def create_book(payload: BookCreate) -> dict:
    client = get_supabase_client()

    try:
        result = client.table(TABLE_NAME).insert(payload.model_dump()).execute()
    except Exception as exc:
        logger.exception("Failed to create book")
        raise DatabaseError(message="Could not create book", error={"reason": str(exc)}) from exc

    if not result.data:
        raise DatabaseError(message="Book creation returned no data")

    return result.data[0]


def update_book(book_id: str, payload: BookUpdate) -> dict:
    client = get_supabase_client()

    update_data = {k: v for k, v in payload.model_dump().items() if v is not None}

    if not update_data:
        raise NotFoundError(message="No fields provided to update")

    # Ensure the book exists first so we return a clean 404 instead of a
    # silent no-op update.
    get_book_by_id(book_id)

    try:
        result = client.table(TABLE_NAME).update(update_data).eq("id", book_id).execute()
    except Exception as exc:
        logger.exception("Failed to update book %s", book_id)
        raise DatabaseError(message="Could not update book", error={"reason": str(exc)}) from exc

    if not result.data:
        raise DatabaseError(message="Book update returned no data")

    return result.data[0]


def delete_book(book_id: str) -> None:
    client = get_supabase_client()

    # Ensure it exists first so DELETE returns a proper 404 for unknown ids
    get_book_by_id(book_id)

    try:
        client.table(TABLE_NAME).delete().eq("id", book_id).execute()
    except Exception as exc:
        logger.exception("Failed to delete book %s", book_id)
        raise DatabaseError(message="Could not delete book", error={"reason": str(exc)}) from exc


def get_stats() -> dict:
    """Powers the frontend's statistics cards (Step 9)."""
    client = get_supabase_client()

    try:
        total = client.table(TABLE_NAME).select("id", count="exact").execute()
        available_count = (
            client.table(TABLE_NAME).select("id", count="exact").eq("available", True).execute()
        )
        unavailable_count = (
            client.table(TABLE_NAME).select("id", count="exact").eq("available", False).execute()
        )
        recent = (
            client.table(TABLE_NAME)
            .select("*")
            .order("created_at", desc=True)
            .limit(5)
            .execute()
        )
    except Exception as exc:
        logger.exception("Failed to compute stats")
        raise DatabaseError(message="Could not compute stats", error={"reason": str(exc)}) from exc

    return {
        "total_books": total.count or 0,
        "available_books": available_count.count or 0,
        "unavailable_books": unavailable_count.count or 0,
        "recently_added": recent.data or [],
    }
