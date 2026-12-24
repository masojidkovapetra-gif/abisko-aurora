
import { Car, Flashlight, Waves, Snowflake } from "lucide-react";

const SAFETY_TILES = [
  {
    icon: Car,
    title: "Avoid E10 Lights",
    short: "Cross the underpass or face away from highway headlights.",
  },
  {
    icon: Flashlight,
    title: "Use Red Light",
    short: "Keep white headlamps off — they ruin everyone's night vision.",
  },
  {
    icon: Waves,
    title: "Stay Off Thin Ice",
    short: "Torneträsk freezes late. Stay on shore unless STF confirms ice is safe.",
  },
  {
    icon: Snowflake,
    title: "Warm Up Early",
    short: "Standing still gets cold fast. Take 10-minute warm-up breaks indoors.",
  },
];

export function SafetyNotes() {
  return (
    <section
      aria-label="Local Abisko safety and etiquette"
      className="surface-card p-5"
    >
      <h2 className="text-xs font-semibold uppercase tracking-[0.11em] text-[var(--text-muted)]">
        4 Quick Safety Rules
      </h2>
      <p className="mt-1 text-xs text-[var(--text-secondary)]">
        Stay safe, warm, and friendly to other aurora watchers.
      </p>

      <div className="mt-3.5 grid grid-cols-2 gap-2.5">
        {SAFETY_TILES.map(({ icon: Icon, title, short }) => (
          <div
            key={title}
            className="rounded-2xl bg-[var(--bg-surface-subtle)] p-3.5 border border-[var(--border-subtle)]"
          >
            <span
              className="flex h-9 w-9 items-center justify-center rounded-xl"
              style={{
                background: "var(--accent-go-soft)",
                color: "var(--accent-go)",
              }}
            >
              <Icon className="h-4 w-4" />
            </span>
            <h3 className="mt-2.5 text-sm font-semibold text-[var(--text-primary)]">
              {title}
            </h3>
            <p className="mt-1 text-xs leading-snug text-[var(--text-secondary)]">
              {short}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
