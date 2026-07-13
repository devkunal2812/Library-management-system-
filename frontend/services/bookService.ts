import { apiFetch } from "@/lib/apiClient";
import type { Book, BookFilters, BookStats, PaginatedBooks } from "@/types/book";

export interface BookPayload {
  title: string;
  author: string;
  genre: string;
  published_year: number;
  available: boolean;
}

export async function fetchBooks(filters: BookFilters): Promise<PaginatedBooks> {
  return apiFetch<PaginatedBooks>("/books", {
    method: "GET",
    params: {
      search: filters.search,
      genre: filters.genre,
      author: filters.author,
      available: filters.available === null ? undefined : filters.available,
      sort: filters.sort,
      page: filters.page,
      page_size: filters.pageSize,
    },
  });
}

export async function fetchBookStats(): Promise<BookStats> {
  return apiFetch<BookStats>("/books/stats", { method: "GET" });
}

export async function fetchBook(id: string): Promise<Book> {
  return apiFetch<Book>(`/books/${id}`, { method: "GET" });
}

export async function createBook(payload: BookPayload): Promise<Book> {
  return apiFetch<Book>("/books", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function updateBook(id: string, payload: Partial<BookPayload>): Promise<Book> {
  return apiFetch<Book>(`/books/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export async function deleteBook(id: string): Promise<{ id: string }> {
  return apiFetch<{ id: string }>(`/books/${id}`, { method: "DELETE" });
}
