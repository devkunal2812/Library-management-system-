"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchBookStats } from "@/services/bookService";
import type { BookStats } from "@/types/book";

export function useBookStats(refreshKey: number) {
  const [stats, setStats] = useState<BookStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const load = useCallback(() => {
    setIsLoading(true);
    fetchBookStats()
      .then(setStats)
      .catch(() => setStats(null))
      .finally(() => setIsLoading(false));
  }, []);

  useEffect(() => {
    load();
  }, [load, refreshKey]);

  return { stats, isLoading };
}
