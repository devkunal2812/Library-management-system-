"use client";

import { GENRES, SORT_OPTIONS } from "@/constants";
import { Select } from "@/components/ui/Input";
import type { SortOption } from "@/types/book";

interface FilterBarProps {
  genre: string;
  available: boolean | null;
  sort: SortOption;
  onGenreChange: (genre: string) => void;
  onAvailableChange: (available: boolean | null) => void;
  onSortChange: (sort: SortOption) => void;
}

export function FilterBar({
  genre,
  available,
  sort,
  onGenreChange,
  onAvailableChange,
  onSortChange,
}: FilterBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <Select
        value={genre}
        onChange={(e) => onGenreChange(e.target.value)}
        aria-label="Filter by genre"
        className="w-auto"
      >
        <option value="">All genres</option>
        {GENRES.map((g) => (
          <option key={g} value={g}>
            {g}
          </option>
        ))}
      </Select>

      <Select
        value={available === null ? "" : available ? "true" : "false"}
        onChange={(e) =>
          onAvailableChange(e.target.value === "" ? null : e.target.value === "true")
        }
        aria-label="Filter by availability"
        className="w-auto"
      >
        <option value="">All statuses</option>
        <option value="true">Available</option>
        <option value="false">Checked out</option>
      </Select>

      <Select
        value={sort}
        onChange={(e) => onSortChange(e.target.value as SortOption)}
        aria-label="Sort books"
        className="w-auto"
      >
        {SORT_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </Select>
    </div>
  );
}
