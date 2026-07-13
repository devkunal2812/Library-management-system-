# Supabase Setup — Step 2

## 1. Create a Supabase project
Go to https://supabase.com/dashboard → New Project. Note down (Project Settings → API):
- **Project URL** → goes into `SUPABASE_URL`
- **service_role key** (secret, server-side only) → goes into `SUPABASE_KEY`

Never expose the `service_role` key to the frontend. Only the FastAPI backend uses it.

## 2. Run the migration
Open the SQL Editor in the Supabase dashboard and run:

```
backend/supabase/migrations/0001_create_books_table.sql
```

This creates:
- the `books` table with a check constraint on `published_year`
- indexes for search/filter/sort performance
- a trigger that auto-updates `updated_at`
- baseline RLS: public read, no public write (backend uses service_role, which bypasses RLS)
- 5 seed rows so the API/UI have data to render immediately

## 3. Fill in your local `.env`
Copy `backend/.env.example` to `backend/.env` and paste in your real `SUPABASE_URL` and `SUPABASE_KEY`.

## 4. Verify
In the Supabase Table Editor, confirm the `books` table exists with 5 seed rows and the expected columns.

---

**Design decisions worth flagging:**
- `published_year` has a check constraint (0 to next year) to reject obviously invalid input at the database level, on top of Pydantic validation in the API layer — defense in depth.
- RLS is enabled with a public **read** policy but no public **write** policy. All writes go through the backend using the `service_role` key, which bypasses RLS. If you later want authenticated end users to write directly from the browser via the Supabase JS client, uncomment the commented policies in the migration and swap to the `anon`/authenticated key on the client.
- Seed data is included so Step 5 (CRUD APIs) and Step 6+ (frontend) have something real to display without you manually inserting rows first.
