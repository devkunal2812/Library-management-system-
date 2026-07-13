import Link from "next/link";
import { BookX } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
      <BookX className="h-10 w-10 text-muted" />
      <h2 className="mt-4 font-display text-xl font-semibold text-ink">Page not found</h2>
      <p className="mt-1 max-w-sm text-sm text-muted">
        This shelf doesn't exist. Let's get you back to the catalog.
      </p>
      <Link href="/">
        <Button className="mt-5">Back to catalog</Button>
      </Link>
    </div>
  );
}
