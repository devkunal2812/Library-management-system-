"use client";

import { useRouter } from "next/navigation";
import { createBook, type BookPayload } from "@/services/bookService";
import { useToast } from "@/hooks/useToast";
import { BookForm } from "@/components/BookForm";

export default function AddBookPage() {
  const router = useRouter();
  const { showToast } = useToast();

  const handleSubmit = async (values: BookPayload) => {
    try {
      await createBook(values);
      showToast("Book added to the catalog", "success");
      router.push("/");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Could not add book", "error");
    }
  };

  return (
    <div className="mx-auto max-w-xl">
      <h1 className="font-display text-2xl font-semibold text-ink">Add a book</h1>
      <p className="mt-1 text-sm text-muted">Fill in the details to add a new book to the catalog.</p>

      <div className="mt-6 rounded-2xl border border-edge bg-surface p-6">
        <BookForm onSubmit={handleSubmit} onCancel={() => router.push("/")} submitLabel="Add book" />
      </div>
    </div>
  );
}
