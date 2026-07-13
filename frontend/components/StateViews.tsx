import { BookX, SearchX, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function EmptyState({
  hasFilters,
  onClearFilters,
  onAddBook,
}: {
  hasFilters: boolean;
  onClearFilters: () => void;
  onAddBook: () => void;
}) {
  if (hasFilters) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-edge bg-surface/50 px-6 py-16 text-center">
        <SearchX className="h-10 w-10 text-muted" />
        <h3 className="mt-4 font-display text-lg font-semibold text-ink">No books match these filters</h3>
        <p className="mt-1 max-w-sm text-sm text-muted">
          Try a different search term, or clear your filters to see the full catalog.
        </p>
        <Button variant="secondary" size="sm" className="mt-5" onClick={onClearFilters}>
          Clear filters
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-edge bg-surface/50 px-6 py-16 text-center">
      <BookX className="h-10 w-10 text-muted" />
      <h3 className="mt-4 font-display text-lg font-semibold text-ink">The shelf is empty</h3>
      <p className="mt-1 max-w-sm text-sm text-muted">
        Add your first book to start building the catalog.
      </p>
      <Button size="sm" className="mt-5" onClick={onAddBook}>
        Add a book
      </Button>
    </div>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-danger/30 bg-danger/5 px-6 py-16 text-center">
      <AlertTriangle className="h-10 w-10 text-danger" />
      <h3 className="mt-4 font-display text-lg font-semibold text-ink">Couldn't load the catalog</h3>
      <p className="mt-1 max-w-sm text-sm text-muted">{message}</p>
      <Button variant="secondary" size="sm" className="mt-5" onClick={onRetry}>
        Try again
      </Button>
    </div>
  );
}
