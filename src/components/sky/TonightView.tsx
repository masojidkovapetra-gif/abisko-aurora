
import { Moon, Sparkles, Compass } from "lucide-react";
import type { AstronomyData } from "@/lib/types";
import { TONIGHT_SKY_OBJECTS } from "@/data/skyContent";

interface TonightViewProps {
  astronomy: AstronomyData;
}

export function TonightView({ astronomy }: TonightViewProps) {
  return (
    <div className="space-y-4">
      {/* Twilight & Darkness Schedule at 68.35° N */}
      <section aria-label="Tonight's Arctic twilight and moon times" className="surface-card p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.11em] text-[var(--text-muted)]">
              68.35° N Sky Schedule
            </h2>
            <p className="mt-1 text-base font-semibold text-[var(--text-primary)]">
              {astronomy.skyState} · {astronomy.localDateStr}
            </p>
          </div>
          <span className="mono-num rounded-full bg-[var(--bg-surface-elevated)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)]">
            Sun {astronomy.sunAltitudeDeg}°
          </span>
        </div>

        {/* Visual 24-Hour Arctic Darkness Bar */}
        <div className="mt-4">
          <div className="h-3 w-full overflow-hidden rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
            <div
              className="h-full w-full"
              style={{
                background: astronomy.isPolarNight
                  ? "linear-gradient(90deg, var(--bg-canvas) 0%, var(--bg-canvas) 32%, var(--accent-sky-soft) 50%, var(--bg-canvas) 68%, var(--bg-canvas) 100%)"
                  : astronomy.isMidnightSun
                    ? "linear-gradient(90deg, var(--accent-wait-soft) 0%, var(--accent-sky-soft) 50%, var(--accent-wait-soft) 100%)"
                    : "linear-gradient(90deg, var(--bg-canvas) 0%, var(--bg-canvas) 24%, var(--accent-sky-soft) 50%, var(--bg-canvas) 76%, var(--bg-canvas) 100%)",
              }}
            />
          </div>
          <div className="mono-num mt-1.5 flex justify-between text-[10px] text-[var(--text-muted)]">
            <span>00:00</span>
            <span>06:00</span>
            <span>12:00 {astronomy.isPolarNight ? "Blue Glow" : "Noon"}</span>
            <span>18:00</span>
            <span>24:00</span>
          </div>
        </div>

        <div className="mt-4 divide-y divide-[var(--border-subtle)] rounded-2xl bg-[var(--bg-surface-subtle)] px-4">
          {astronomy.twilightSchedule.map((row) => (
            <div
              key={row.label}
              className="flex items-start justify-between gap-3 py-3"
            >
              <div className="min-w-0">
                <div className="text-sm font-medium text-[var(--text-primary)]">
                  {row.label}
                </div>
                <div className="mt-0.5 text-xs text-[var(--text-secondary)]">
                  {row.detail}
                </div>
              </div>
              <span className="mono-num shrink-0 text-sm font-semibold text-[var(--text-primary)]">
                {row.time}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-3.5 flex items-center gap-2.5 rounded-2xl bg-[var(--bg-surface-subtle)] px-3.5 py-3 text-xs text-[var(--text-secondary)]">
          <Moon className="h-4 w-4 shrink-0 text-[var(--text-primary)]" />
          <span>
            <strong className="text-[var(--text-primary)]">
              {astronomy.moonPhaseName}
            </strong>{" "}
            ({astronomy.moonIlluminationPct}% lit) —{" "}
            {astronomy.moonIsUp ? "currently lighting the snowy ridges." : "currently below the horizon."}
          </span>
        </div>
      </section>

      {/* Arctic Constellations & Planets */}
      <section aria-label="Visible Arctic constellations and planets" className="surface-card p-5">
        <div className="flex items-center gap-2">
          <Sparkles
            className="h-4 w-4"
            style={{ color: "var(--accent-sky)" }}
          />
          <h2 className="text-xs font-semibold uppercase tracking-[0.11em] text-[var(--text-muted)]">
            Arctic Sky Highlights
          </h2>
        </div>
        <p className="mt-1 text-xs text-[var(--text-secondary)]">
          Easy naked-eye landmarks while waiting for aurora arcs to brighten.
        </p>

        <div className="mt-4 space-y-2.5">
          {TONIGHT_SKY_OBJECTS.map((obj) => (
            <div
              key={obj.name}
              className="rounded-2xl bg-[var(--bg-surface-subtle)] p-3.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                    {obj.name}
                  </h3>
                  <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
                    <Compass className="h-3 w-3" />
                    <span>{obj.direction}</span>
                    <span>·</span>
                    <span className="mono-num">{obj.altitude}</span>
                  </div>
                </div>
                <span className="rounded-full bg-[var(--bg-surface-elevated)] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                  {obj.type}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                {obj.highlight}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
