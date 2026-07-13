"use client";

import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import type { Book } from "@/types/book";

interface DeleteConfirmModalProps {
  book: Book | null;
  onClose: () => void;
  onConfirm: (id: string) => Promise<void>;
}

export function DeleteConfirmModal({ book, onClose, onConfirm }: DeleteConfirmModalProps) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleConfirm = async () => {
    if (!book) return;
    setIsDeleting(true);
    try {
      await onConfirm(book.id);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Modal isOpen={!!book} onClose={onClose} title="Remove this book?" maxWidth="max-w-md">
      {book && (
        <div className="flex flex-col gap-5">
          <p className="text-sm text-muted">
            <span className="font-medium text-ink">“{book.title}”</span> by {book.author} will be
            permanently removed from the catalog. This can't be undone.
          </p>
          <div className="flex justify-end gap-3">
            <Button variant="secondary" onClick={onClose} disabled={isDeleting}>
              Keep book
            </Button>
            <Button variant="danger" onClick={handleConfirm} isLoading={isDeleting}>
              Remove book
            </Button>
          </div>
        </div>
      )}
    </Modal>
  );
}
