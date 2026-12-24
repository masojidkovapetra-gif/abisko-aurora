
import type { SpotCategory } from "@/lib/types";

export type SpotFilterValue = "all" | SpotCategory;

interface SpotFiltersProps {
  activeFilter: SpotFilterValue;
  onChangeFilter: (filter: SpotFilterValue) => void;
  counts: Record<SpotFilterValue, number>;
}

const FILTER_OPTIONS: { id: SpotFilterValue; label: string }[] = [
  { id: "all", label: "All" },
  { id: "small-hills", label: "Small Hills" },
  { id: "under-10-min", label: "Under 10 min" },
  { id: "near-stf", label: "Near STF" },
  { id: "abisko-ostra", label: "Abisko Östra" },
];

export function SpotFilters({
  activeFilter,
  onChangeFilter,
  counts,
}: SpotFiltersProps) {
  return (
    <div
      role="tablist"
      aria-label="Filter Abisko viewing spots"
      className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 py-1"
    >
      {FILTER_OPTIONS.map((opt) => {
        const active = activeFilter === opt.id;
        return (
          <button
            key={opt.id}
            id={`spot-filter-${opt.id}`}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChangeFilter(opt.id)}
            className="flex min-h-12 shrink-0 items-center gap-1.5 rounded-full px-4 text-sm font-medium transition-all active:scale-[0.97]"
            style={{
              background: active
                ? "var(--text-primary)"
                : "var(--bg-surface)",
              color: active ? "var(--bg-canvas)" : "var(--text-secondary)",
              border: active
                ? "1px solid transparent"
                : "1px solid var(--border-subtle)",
            }}
          >
            <span>{opt.label}</span>
            <span
              className="mono-num text-xs opacity-75"
            >
              {counts[opt.id]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
