
import {
  ThermometerSnowflake,
  Flame,
  Plane,
  BatteryCharging,
} from "lucide-react";

const VISUAL_BATTERY_TIPS = [
  {
    icon: ThermometerSnowflake,
    title: "Inner Chest Pocket",
    short: "Cold drains phones in 12 mins. Keep it warm inside your jacket.",
  },
  {
    icon: Flame,
    title: "Hand Warmer",
    short: "Drop a pocket warmer in the same pocket as your phone or spare battery.",
  },
  {
    icon: Plane,
    title: "Airplane Mode",
    short: "Stops signal hunting near the lake. This app works 100% offline.",
  },
  {
    icon: BatteryCharging,
    title: "Warm Powerbank",
    short: "Plug in before 30% — freezing batteries refuse to charge fast.",
  },
];

export function BatteryTips() {
  return (
    <section
      aria-label="Cold weather battery survival tips"
      className="surface-card p-5"
    >
      <h2 className="text-xs font-semibold uppercase tracking-[0.11em] text-[var(--text-muted)]">
        Cold Battery Survival (−15°C)
      </h2>
      <p className="mt-1 text-sm text-[var(--text-secondary)]">
        4 quick habits so your phone doesn&apos;t die right when the sky lights up.
      </p>

      <div className="mt-3.5 grid grid-cols-2 gap-2.5">
        {VISUAL_BATTERY_TIPS.map(({ icon: Icon, title, short }) => (
          <div
            key={title}
            className="rounded-2xl bg-[var(--bg-surface-subtle)] p-3.5 border border-[var(--border-subtle)]"
          >
            <span
              className="flex h-9 w-9 items-center justify-center rounded-xl"
              style={{
                background: "var(--accent-wait-soft)",
                color: "var(--accent-wait)",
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
