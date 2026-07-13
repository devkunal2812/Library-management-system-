"use client";

import { FormEvent, useState } from "react";
import { GENRES } from "@/constants";
import { FieldWrapper, Input, Select } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import type { Book, BookFormValues } from "@/types/book";

interface BookFormProps {
  initialValues?: Book;
  onSubmit: (values: {
    title: string;
    author: string;
    genre: string;
    published_year: number;
    available: boolean;
  }) => Promise<void>;
  onCancel: () => void;
  submitLabel?: string;
}

type Errors = Partial<Record<keyof BookFormValues, string>>;

const EMPTY_VALUES: BookFormValues = {
  title: "",
  author: "",
  genre: "",
  published_year: "",
  available: true,
};

export function BookForm({ initialValues, onSubmit, onCancel, submitLabel = "Save book" }: BookFormProps) {
  const [values, setValues] = useState<BookFormValues>(
    initialValues
      ? {
          title: initialValues.title,
          author: initialValues.author,
          genre: initialValues.genre,
          published_year: initialValues.published_year,
          available: initialValues.available,
        }
      : EMPTY_VALUES,
  );
  const [errors, setErrors] = useState<Errors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = (): Errors => {
    const next: Errors = {};
    if (!values.title.trim()) next.title = "Title is required";
    if (!values.author.trim()) next.author = "Author is required";
    if (!values.genre.trim()) next.genre = "Genre is required";
    if (values.published_year === "" || Number.isNaN(Number(values.published_year))) {
      next.published_year = "Enter a valid year";
    } else {
      const year = Number(values.published_year);
      const ceiling = new Date().getFullYear() + 1;
      if (year < 0 || year > ceiling) {
        next.published_year = `Year must be between 0 and ${ceiling}`;
      }
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      await onSubmit({
        title: values.title.trim(),
        author: values.author.trim(),
        genre: values.genre.trim(),
        published_year: Number(values.published_year),
        available: values.available,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <FieldWrapper label="Title" error={errors.title} htmlFor="title">
        <Input
          id="title"
          value={values.title}
          onChange={(e) => setValues((v) => ({ ...v, title: e.target.value }))}
          placeholder="The Pragmatic Programmer"
          error={errors.title}
        />
      </FieldWrapper>

      <FieldWrapper label="Author" error={errors.author} htmlFor="author">
        <Input
          id="author"
          value={values.author}
          onChange={(e) => setValues((v) => ({ ...v, author: e.target.value }))}
          placeholder="Andrew Hunt"
          error={errors.author}
        />
      </FieldWrapper>

      <div className="grid grid-cols-2 gap-4">
        <FieldWrapper label="Genre" error={errors.genre} htmlFor="genre">
          <Select
            id="genre"
            value={values.genre}
            onChange={(e) => setValues((v) => ({ ...v, genre: e.target.value }))}
            error={errors.genre}
          >
            <option value="">Select genre</option>
            {GENRES.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </Select>
        </FieldWrapper>

        <FieldWrapper label="Published year" error={errors.published_year} htmlFor="published_year">
          <Input
            id="published_year"
            type="number"
            inputMode="numeric"
            value={values.published_year}
            onChange={(e) =>
              setValues((v) => ({
                ...v,
                published_year: e.target.value === "" ? "" : Number(e.target.value),
              }))
            }
            placeholder="2024"
            error={errors.published_year}
          />
        </FieldWrapper>
      </div>

      <label className="flex items-center gap-2.5 rounded-lg border border-edge bg-surface2/50 px-3.5 py-3 text-sm">
        <input
          type="checkbox"
          checked={values.available}
          onChange={(e) => setValues((v) => ({ ...v, available: e.target.checked }))}
          className="h-4 w-4 rounded accent-accent"
        />
        <span className="text-ink">This book is currently available to borrow</span>
      </label>

      <div className="mt-2 flex justify-end gap-3">
        <Button type="button" variant="secondary" onClick={onCancel} disabled={isSubmitting}>
          Cancel
        </Button>
        <Button type="submit" isLoading={isSubmitting}>
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
