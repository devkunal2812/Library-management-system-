export interface Book {
  id: string;
  title: string;
  author: string;
  genre: string;
  published_year: number;
  available: boolean;
  created_at: string;
  updated_at: string;
}

export interface BookFormValues {
  title: string;
  author: string;
  genre: string;
  published_year: number | "";
  available: boolean;
}

export interface PaginatedBooks {
  items: Book[];
  total: number;
  page: number;
  page_size: number;
  total_pages: number;
}

export interface BookStats {
  total_books: number;
  available_books: number;
  unavailable_books: number;
  recently_added: Book[];
}

export type SortOption = "newest" | "oldest" | "title_asc" | "title_desc";

export interface BookFilters {
  search: string;
  genre: string;
  author: string;
  available: boolean | null;
  sort: SortOption;
  page: number;
  pageSize: number;
}

export interface ApiSuccess<T> {
  success: true;
  message: string;
  data: T;
}

export interface ApiError {
  success: false;
  message: string;
  error: Record<string, unknown>;
}

export type ApiResponse<T> = ApiSuccess<T> | ApiError;
