"use client";

import Link from "next/link";
import { Pencil, Trash2 } from "lucide-react";
import { GenreTab, StatusChip } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";
import type { Book } from "@/types/book";

interface BookCardProps {
  book: Book;
  onDelete: (book: Book) => void;
}

// Derives a short "call number" from the book id, purely cosmetic — evokes
// a library shelf label without needing a real cataloging system.
function callNumber(id: string): string {
  return id.slice(0, 4).toUpperCase();
}

export function BookCard({ book, onDelete }: BookCardProps) {
  return (
    <div className="group relative flex flex-col rounded-2xl border border-edge bg-surface p-5 transition-shadow hover:shadow-soft">
      <div className="flex items-start justify-between">
        <GenreTab genre={book.genre} />
        <span className="font-mono-data text-xs text-muted">{callNumber(book.id)}</span>
      </div>

      <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink">
        {book.title}
      </h3>
      <p className="mt-1 text-sm text-muted">{book.author}</p>

      <div className="mt-4 flex items-center justify-between">
        <span className="font-mono-data text-xs text-muted">{book.published_year}</span>
        <StatusChip available={book.available} />
      </div>

      <div className="mt-3 border-t border-dashed border-edge pt-3 text-xs text-muted">
        Added {formatDate(book.created_at)}
      </div>

      <div className="mt-3 flex items-center gap-2 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
        <Link
          href={`/books/${book.id}/edit`}
          className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-edge py-1.5 text-xs font-medium text-ink transition-colors hover:bg-surface2"
        >
          <Pencil className="h-3.5 w-3.5" />
          Edit
        </Link>
        <button
          onClick={() => onDelete(book)}
          className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-edge py-1.5 text-xs font-medium text-danger transition-colors hover:bg-danger/10"
        >
          <Trash2 className="h-3.5 w-3.5" />
          Remove
        </button>
      </div>
    </div>
  );
}
