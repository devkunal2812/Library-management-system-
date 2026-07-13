# Stacks — Library Management System

A full-stack CRUD application for managing a library's book catalog, built with a FastAPI + Supabase backend and a Next.js 15 dashboard frontend.

## Project Overview

Stacks lets a librarian (or anyone managing a book collection) add, edit, search, filter, sort, and remove books through a polished admin-style dashboard. The backend exposes a versioned REST API with consistent success/error response envelopes, and the frontend is a fully client-rendered Next.js app that talks to it directly.

## Features

- Full CRUD on books: create, read, update, delete
- Live search across title, author, and genre (debounced)
- Filter by genre and availability
- Sort by title (A–Z / Z–A) or date added (newest / oldest)
- Pagination
- Dashboard statistics cards (total, available, checked out, recently added) with animated counters
- Grid and table views
- CSV export of the current page
- Keyboard shortcuts (`/` to search, `n` to add a book)
- Dark mode (persisted to `localStorage`)
- Loading skeletons, empty states, and error states with retry
- Inline form validation with accessible error messages
- Delete confirmation modal
- Toast notifications for success/error feedback
- Responsive across mobile, tablet, and desktop

## Tech Stack

**Frontend:** Next.js 15 (App Router), TypeScript, Tailwind CSS, React Hooks, Lucide icons
**Backend:** Python, FastAPI, Pydantic v2, Supabase Python SDK, Uvicorn
**Database:** Supabase (PostgreSQL)

## Folder Structure

```
library-management-system/
├── backend/
│   ├── app/
│   │   ├── main.py              # FastAPI app, CORS, router registration
│   │   ├── config.py            # Typed settings from environment variables
│   │   ├── database.py          # Supabase client singleton
│   │   ├── routes/books.py      # REST endpoints
│   │   ├── services/book_service.py  # All Supabase query logic
│   │   ├── schemas/book.py      # Pydantic request/response models
│   │   ├── middleware/exception_handler.py  # Global error handling
│   │   └── utils/               # Logger, response envelope, exceptions
│   ├── supabase/
│   │   ├── migrations/0001_create_books_table.sql
│   │   └── README.md            # Supabase setup instructions
│   ├── requirements.txt
│   └── .env.example
└── frontend/
    ├── app/                     # Pages: home, add book, edit book, 404, loading, error
    ├── components/              # Navbar, BookCard, BookTable, BookForm, modals, etc.
    ├── components/ui/           # Button, Input, Modal, Badge, Skeleton primitives
    ├── hooks/                   # useBooks, useTheme, useToast, useDebounce, etc.
    ├── services/bookService.ts  # API calls
    ├── lib/                     # apiClient.ts, utils.ts
    ├── types/book.ts
    ├── constants/index.ts
    └── .env.local.example
```

## Installation

### Prerequisites
- Node.js 18.18+ and npm
- Python 3.11+
- A free Supabase account

### Supabase Setup
1. Create a project at [supabase.com/dashboard](https://supabase.com/dashboard).
2. In the SQL Editor, run `backend/supabase/migrations/0001_create_books_table.sql`. This creates the `books` table, indexes, an `updated_at` trigger, baseline RLS policies, and 5 seed rows.
3. From Project Settings → API, copy your **Project URL** and **service_role key** (keep this secret — it's server-side only).

See `backend/supabase/README.md` for more detail on the RLS design decisions.

### Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate      # Windows: venv\Scripts\activate
pip install -r requirements.txt

cp .env.example .env
# Edit .env and paste your real SUPABASE_URL and SUPABASE_KEY

uvicorn app.main:app --reload --port 8000
```
Visit `http://localhost:8000/api/docs` for interactive API docs, or `http://localhost:8000/api/health` for a health check.

### Frontend Setup
```bash
cd frontend
npm install

cp .env.local.example .env.local
# Defaults to http://localhost:8000/api/v1 — update if your backend runs elsewhere

npm run dev
```
Visit `http://localhost:3000`.

## Environment Variables

**Backend (`backend/.env`)**
| Variable | Description |
|---|---|
| `SUPABASE_URL` | Your Supabase project URL |
| `SUPABASE_KEY` | Supabase `service_role` key (never expose to the frontend) |
| `ENVIRONMENT` | `development` or `production` |
| `API_PREFIX` | API route prefix, default `/api/v1` |
| `CORS_ORIGINS` | Comma-separated list of allowed origins |
| `LOG_LEVEL` | Python logging level, default `INFO` |

**Frontend (`frontend/.env.local`)**
| Variable | Description |
|---|---|
| `NEXT_PUBLIC_API_BASE_URL` | Base URL of the FastAPI backend, e.g. `http://localhost:8000/api/v1` |

## API Documentation

All responses follow a consistent envelope:

```json
// Success
{ "success": true, "message": "Books fetched successfully", "data": { ... } }

// Error
{ "success": false, "message": "Book not found", "error": { ... } }
```

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/books` | List books. Query params: `search`, `genre`, `author`, `available`, `sort` (`newest`\|`oldest`\|`title_asc`\|`title_desc`), `page`, `page_size` |
| GET | `/api/v1/books/stats` | Dashboard statistics (totals, availability breakdown, 5 most recent) |
| GET | `/api/v1/books/{id}` | Fetch a single book |
| POST | `/api/v1/books` | Create a book. Body: `title`, `author`, `genre`, `published_year`, `available` |
| PUT | `/api/v1/books/{id}` | Partially update a book. Any subset of the create fields |
| DELETE | `/api/v1/books/{id}` | Delete a book |

Full interactive docs (Swagger UI) are auto-generated at `/api/docs` once the backend is running.

## Screenshots

_Add screenshots of the dashboard, add/edit forms, and dark mode here once you've run the app locally._

## Future Improvements

- Authentication (librarian login) and per-user borrow history
- Book cover images (Supabase Storage)
- Bulk import via CSV upload (the export direction is already built)
- Server-side rendering for the book list for faster first paint
- Optimistic UI updates on create/update (currently refetch-on-success)
- Automated tests (pytest for the backend, Playwright for the frontend)
