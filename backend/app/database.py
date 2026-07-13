"""
Supabase client setup.

Provides a single, reused Supabase client instance for the whole app,
built from the service_role key so backend requests bypass RLS
(RLS exists as a safety net for any future direct-from-browser access,
not to gate the backend itself).
"""

from functools import lru_cache

from supabase import create_client, Client

from app.config import get_settings


@lru_cache
def get_supabase_client() -> Client:
    """
    Cached Supabase client accessor.

    Reused across requests instead of creating a new client per call.
    Import and call this inside services — never instantiate Client()
    directly elsewhere in the codebase.
    """
    settings = get_settings()
    return create_client(settings.supabase_url, settings.supabase_key)
