"use client";

import { BookOpen, CheckCircle2, XCircle, Sparkles } from "lucide-react";
import { useAnimatedCounter } from "@/hooks/useAnimatedCounter";
import { Skeleton } from "@/components/ui/Skeleton";
import type { BookStats } from "@/types/book";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: number;
  icon: React.ElementType;
  accentClass: string;
}

function StatCard({ label, value, icon: Icon, accentClass }: StatCardProps) {
  const animated = useAnimatedCounter(value);
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-edge bg-surface p-5">
      <div className={cn("flex h-11 w-11 items-center justify-center rounded-xl", accentClass)}>
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <p className="font-mono-data text-2xl font-semibold text-ink">{animated}</p>
        <p className="text-xs text-muted">{label}</p>
      </div>
    </div>
  );
}

export function StatsCards({ stats, isLoading }: { stats: BookStats | null; isLoading: boolean }) {
  if (isLoading || !stats) {
    return (
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-[76px] rounded-2xl" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      <StatCard
        label="Total books"
        value={stats.total_books}
        icon={BookOpen}
        accentClass="bg-accent/15 text-accent"
      />
      <StatCard
        label="Available"
        value={stats.available_books}
        icon={CheckCircle2}
        accentClass="bg-success/15 text-success"
      />
      <StatCard
        label="Checked out"
        value={stats.unavailable_books}
        icon={XCircle}
        accentClass="bg-danger/15 text-danger"
      />
      <StatCard
        label="Recently added"
        value={stats.recently_added.length}
        icon={Sparkles}
        accentClass="bg-accentSoft/25 text-accent"
      />
    </div>
  );
}
