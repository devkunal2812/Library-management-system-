export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "https://library-management-system-yyuv.onrender.com/api/v1";

export const GENRES = [
  "Fiction",
  "Non-Fiction",
  "Science Fiction",
  "Fantasy",
  "Technology",
  "Biography",
  "History",
  "Mystery",
  "Romance",
  "Poetry",
  "Other",
] as const;

export const SORT_OPTIONS: { value: string; label: string }[] = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "title_asc", label: "Title A–Z" },
  { value: "title_desc", label: "Title Z–A" },
];

export const DEFAULT_PAGE_SIZE = 8;
export const SEARCH_DEBOUNCE_MS = 400;
export const TOAST_DURATION_MS = 3500;
