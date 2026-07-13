import { cn } from "@/lib/utils";

// Deterministic color pick per genre so the same genre always renders the
// same "spine" color across the app — like real library shelf labels.
const SPINE_COLORS = [
  "#c99b4a", // brass
  "#7c9d8e", // sage
  "#8a7ca6", // muted violet
  "#c2705f", // clay
  "#5f8ab4", // slate blue
  "#a68a5b", // oak
];

function spineColorFor(label: string): string {
  let hash = 0;
  for (let i = 0; i < label.length; i++) hash = (hash * 31 + label.charCodeAt(i)) % SPINE_COLORS.length;
  return SPINE_COLORS[Math.abs(hash)];
}

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

export function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-edge bg-surface2 px-2.5 py-0.5 text-xs font-medium text-ink",
        className,
      )}
    >
      {children}
    </span>
  );
}

/**
 * GenreTab — the app's signature element. Styled like a small library
 * card-catalog spine tab: a solid color bar (the "spine") with the label
 * set in the same colour family, rather than a generic rounded pill.
 */
export function GenreTab({ genre }: { genre: string }) {
  const color = spineColorFor(genre);
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-t-md rounded-b-sm border-b-2 bg-surface2 px-2.5 py-1 text-xs font-medium text-ink"
      style={{ borderBottomColor: color }}
    >
      <span className="h-2 w-2 rounded-sm" style={{ backgroundColor: color }} />
      {genre}
    </span>
  );
}

export function StatusChip({ available }: { available: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
        available
          ? "bg-success/15 text-success"
          : "bg-danger/15 text-danger",
      )}
    >
      <span
        className={cn("h-1.5 w-1.5 rounded-full", available ? "bg-success" : "bg-danger")}
      />
      {available ? "Available" : "Checked out"}
    </span>
  );
}
