"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { fetchBook, updateBook, type BookPayload } from "@/services/bookService";
import { useToast } from "@/hooks/useToast";
import { BookForm } from "@/components/BookForm";
import { Skeleton } from "@/components/ui/Skeleton";
import { ErrorState } from "@/components/StateViews";
import type { Book } from "@/types/book";

export default function EditBookPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { showToast } = useToast();

  const [book, setBook] = useState<Book | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = () => {
    setIsLoading(true);
    setError(null);
    fetchBook(params.id)
      .then(setBook)
      .catch((err) => setError(err instanceof Error ? err.message : "Could not load book"))
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.id]);

  const handleSubmit = async (values: BookPayload) => {
    try {
      await updateBook(params.id, values);
      showToast("Book updated", "success");
      router.push("/");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Could not update book", "error");
    }
  };

  return (
    <div className="mx-auto max-w-xl">
      <h1 className="font-display text-2xl font-semibold text-ink">Edit book</h1>
      <p className="mt-1 text-sm text-muted">Update the details, then save your changes.</p>

      <div className="mt-6 rounded-2xl border border-edge bg-surface p-6">
        {isLoading ? (
          <div className="flex flex-col gap-4">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </div>
        ) : error || !book ? (
          <ErrorState message={error || "Book not found"} onRetry={load} />
        ) : (
          <BookForm
            initialValues={book}
            onSubmit={handleSubmit}
            onCancel={() => router.push("/")}
            submitLabel="Save changes"
          />
        )}
      </div>
    </div>
  );
}
