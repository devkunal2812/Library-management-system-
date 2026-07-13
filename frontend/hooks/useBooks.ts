"use client";

import { useCallback, useEffect, useState } from "react";
import { DEFAULT_PAGE_SIZE } from "@/constants";
import { fetchBooks } from "@/services/bookService";
import type { BookFilters, PaginatedBooks } from "@/types/book";
import { ApiRequestError } from "@/lib/apiClient";

const DEFAULT_FILTERS: BookFilters = {
  search: "",
  genre: "",
  author: "",
  available: null,
  sort: "newest",
  page: 1,
  pageSize: DEFAULT_PAGE_SIZE,
};

export function useBooks(initialFilters: Partial<BookFilters> = {}) {
  const [filters, setFilters] = useState<BookFilters>({ ...DEFAULT_FILTERS, ...initialFilters });
  const [data, setData] = useState<PaginatedBooks | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const refresh = useCallback(() => setRefreshKey((k) => k + 1), []);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    setError(null);

    fetchBooks(filters)
      .then((result) => {
        if (!cancelled) setData(result);
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof ApiRequestError ? err.message : "Something went wrong");
        }
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [filters, refreshKey]);

  const updateFilters = useCallback((partial: Partial<BookFilters>) => {
    setFilters((prev) => ({
      ...prev,
      ...partial,
      // Any filter/search/sort change resets pagination back to page 1
      page: partial.page !== undefined ? partial.page : 1,
    }));
  }, []);

  return { filters, updateFilters, data, isLoading, error, refresh };
}
