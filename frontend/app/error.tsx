"use client";

import { useEffect } from "react";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
      <AlertTriangle className="h-10 w-10 text-danger" />
      <h2 className="mt-4 font-display text-xl font-semibold text-ink">Something went wrong</h2>
      <p className="mt-1 max-w-sm text-sm text-muted">
        The page hit an unexpected error. You can try again, or head back to the catalog.
      </p>
      <Button className="mt-5" onClick={reset}>
        Try again
      </Button>
    </div>
  );
}
