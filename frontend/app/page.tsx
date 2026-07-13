"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { LayoutGrid, List, Download, Keyboard } from "lucide-react";
import { useBooks } from "@/hooks/useBooks";
import { useBookStats } from "@/hooks/useBookStats";
import { useDebounce } from "@/hooks/useDebounce";
import { useToast } from "@/hooks/useToast";
import { SEARCH_DEBOUNCE_MS } from "@/constants";
import { deleteBook } from "@/services/bookService";
import { toCsv, downloadCsv } from "@/lib/utils";
import { StatsCards } from "@/components/StatsCards";
import { SearchBar } from "@/components/SearchBar";
import { FilterBar } from "@/components/FilterBar";
import { BookCard } from "@/components/BookCard";
import { BookTable } from "@/components/BookTable";
import { Pagination } from "@/components/Pagination";
import { DeleteConfirmModal } from "@/components/DeleteConfirmModal";
import { EmptyState, ErrorState } from "@/components/StateViews";
import { BookCardSkeleton } from "@/components/ui/Skeleton";
import { Button } from "@/components/ui/Button";
import type { Book } from "@/types/book";

type ViewMode = "grid" | "table";

export default function HomePage() {
  const router = useRouter();
  const { showToast } = useToast();

  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebounce(searchInput, SEARCH_DEBOUNCE_MS);
  const [view, setView] = useState<ViewMode>("grid");
  const [bookToDelete, setBookToDelete] = useState<Book | null>(null);

  const { filters, updateFilters, data, isLoading, error, refresh } = useBooks();
  const [statsRefreshKey, setStatsRefreshKey] = useState(0);
  const { stats, isLoading: statsLoading } = useBookStats(statsRefreshKey);

  useEffect(() => {
    updateFilters({ search: debouncedSearch });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch]);

  // Keyboard shortcuts: "/" focuses search, "n" goes to add-book
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      const isTyping = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
      if (e.key === "/" && !isTyping) {
        e.preventDefault();
        document.querySelector<HTMLInputElement>('input[aria-label="Search books"]')?.focus();
      }
      if (e.key === "n" && !isTyping) {
        router.push("/books/add");
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [router]);

  const hasActiveFilters = useMemo(
    () => !!(filters.search || filters.genre || filters.author || filters.available !== null),
    [filters],
  );

  const clearFilters = () => {
    setSearchInput("");
    updateFilters({ search: "", genre: "", author: "", available: null, page: 1 });
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteBook(id);
      showToast("Book removed from the catalog", "success");
      setBookToDelete(null);
      refresh();
      setStatsRefreshKey((k) => k + 1);
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Could not remove book", "error");
    }
  };

  const handleExportCsv = () => {
    if (!data || data.items.length === 0) {
      showToast("No books to export on this page", "info");
      return;
    }
    const rows = data.items.map((b) => ({
      title: b.title,
      author: b.author,
      genre: b.genre,
      published_year: b.published_year,
      available: b.available,
    }));
    downloadCsv("books.csv", toCsv(rows));
    showToast("Exported current page to CSV", "success");
  };

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
          Your catalog
        </h1>
        <p className="mt-1 text-sm text-muted">
          Browse, search, and manage every book on the shelf.
        </p>
      </div>

      <StatsCards stats={stats} isLoading={statsLoading} />

      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <SearchBar value={searchInput} onChange={setSearchInput} />
          <div className="flex items-center gap-2">
            <FilterBar
              genre={filters.genre}
              available={filters.available}
              sort={filters.sort}
              onGenreChange={(genre) => updateFilters({ genre })}
              onAvailableChange={(available) => updateFilters({ available })}
              onSortChange={(sort) => updateFilters({ sort })}
            />
            <div className="flex items-center rounded-lg border border-edge bg-surface p-1">
              <button
                onClick={() => setView("grid")}
                aria-label="Grid view"
                aria-pressed={view === "grid"}
                className={`rounded-md p-1.5 transition-colors ${view === "grid" ? "bg-surface2 text-ink" : "text-muted"}`}
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                onClick={() => setView("table")}
                aria-label="Table view"
                aria-pressed={view === "table"}
                className={`rounded-md p-1.5 transition-colors ${view === "table" ? "bg-surface2 text-ink" : "text-muted"}`}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
            <Button variant="secondary" size="sm" onClick={handleExportCsv}>
              <Download className="h-4 w-4" />
              <span className="hidden md:inline">Export CSV</span>
            </Button>
          </div>
        </div>

        <div className="hidden items-center gap-1.5 text-xs text-muted sm:flex">
          <Keyboard className="h-3.5 w-3.5" />
          Press <kbd className="rounded border border-edge bg-surface2 px-1.5 py-0.5">/</kbd> to
          search, <kbd className="rounded border border-edge bg-surface2 px-1.5 py-0.5">n</kbd> to
          add a book
        </div>
      </div>

      {error ? (
        <ErrorState message={error} onRetry={refresh} />
      ) : isLoading ? (
        view === "grid" ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <BookCardSkeleton key={i} />
            ))}
          </div>
        ) : (
          <div className="h-64 animate-pulse rounded-2xl bg-surface2" />
        )
      ) : !data || data.items.length === 0 ? (
        <EmptyState
          hasFilters={hasActiveFilters}
          onClearFilters={clearFilters}
          onAddBook={() => router.push("/books/add")}
        />
      ) : (
        <>
          {view === "grid" ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {data.items.map((book) => (
                <BookCard key={book.id} book={book} onDelete={setBookToDelete} />
              ))}
            </div>
          ) : (
            <BookTable books={data.items} onDelete={setBookToDelete} />
          )}

          <Pagination
            page={data.page}
            totalPages={data.total_pages}
            onPageChange={(page) => updateFilters({ page })}
          />
        </>
      )}

      <DeleteConfirmModal
        book={bookToDelete}
        onClose={() => setBookToDelete(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
