"use client";

import Link from "next/link";
import { Pencil, Trash2 } from "lucide-react";
import { GenreTab, StatusChip } from "@/components/ui/Badge";
import type { Book } from "@/types/book";

interface BookTableProps {
  books: Book[];
  onDelete: (book: Book) => void;
}

export function BookTable({ books, onDelete }: BookTableProps) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-edge bg-surface">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead>
          <tr className="border-b border-edge text-xs uppercase tracking-wide text-muted">
            <th className="px-5 py-3 font-medium">Title</th>
            <th className="px-5 py-3 font-medium">Author</th>
            <th className="px-5 py-3 font-medium">Genre</th>
            <th className="px-5 py-3 font-medium">Year</th>
            <th className="px-5 py-3 font-medium">Status</th>
            <th className="px-5 py-3 font-medium text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book) => (
            <tr key={book.id} className="border-b border-edge last:border-0 hover:bg-surface2/40">
              <td className="px-5 py-3.5 font-medium text-ink">{book.title}</td>
              <td className="px-5 py-3.5 text-muted">{book.author}</td>
              <td className="px-5 py-3.5">
                <GenreTab genre={book.genre} />
              </td>
              <td className="px-5 py-3.5 font-mono-data text-muted">{book.published_year}</td>
              <td className="px-5 py-3.5">
                <StatusChip available={book.available} />
              </td>
              <td className="px-5 py-3.5">
                <div className="flex items-center justify-end gap-2">
                  <Link
                    href={`/books/${book.id}/edit`}
                    aria-label={`Edit ${book.title}`}
                    className="rounded-lg p-1.5 text-muted transition-colors hover:bg-surface2 hover:text-ink"
                  >
                    <Pencil className="h-4 w-4" />
                  </Link>
                  <button
                    onClick={() => onDelete(book)}
                    aria-label={`Remove ${book.title}`}
                    className="rounded-lg p-1.5 text-muted transition-colors hover:bg-danger/10 hover:text-danger"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
