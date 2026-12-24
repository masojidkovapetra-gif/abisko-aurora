
import { Cloud, CheckCircle2, Info } from "lucide-react";
import type { WeatherSnapshot } from "@/lib/types";

interface CloudLayersProps {
  weather: WeatherSnapshot;
}

export function CloudLayers({ weather }: CloudLayersProps) {
  const { low, mid, high } = weather.clouds;

  const layers = [
    {
      id: "high",
      name: "High Clouds",
      subtitle: "Very thin & icy (6–12 km up)",
      pct: high,
      badge: "Thin — OK!",
      badgeGood: true,
      color: "var(--accent-sky)",
    },
    {
      id: "mid",
      name: "Mid Clouds",
      subtitle: "Medium layer (2–6 km up)",
      pct: mid,
      badge: mid <= 35 ? "Clear" : mid <= 60 ? "Patchy" : "Thick",
      badgeGood: mid <= 35,
      color:
        mid <= 35
          ? "var(--accent-go)"
          : mid <= 60
            ? "var(--accent-wait)"
            : "var(--accent-stop)",
    },
    {
      id: "low",
      name: "Low Clouds",
      subtitle: "Valley fog & stratus (0–2 km)",
      pct: low,
      badge: low <= 35 ? "Clear" : low <= 60 ? "Patchy" : "Blocking",
      badgeGood: low <= 35,
      color:
        low <= 35
          ? "var(--accent-go)"
          : low <= 60
            ? "var(--accent-wait)"
            : "var(--accent-stop)",
    },
  ];

  const skyOpen = low <= 35 && mid <= 40;

  return (
    <section
      aria-label="Can you see through the clouds"
      className="surface-card p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.11em] text-[var(--text-muted)]">
            Cloud Check · MET Norway
          </h2>
          <p className="mt-1 text-lg font-semibold text-[var(--text-primary)]">
            {skyOpen
              ? "Yes — clear view through the sky"
              : low > 60
                ? "Low clouds are blocking the view"
                : "Mixed clouds — look for clear gaps"}
          </p>
        </div>
        <span
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl"
          style={{
            background: skyOpen
              ? "var(--accent-go-soft)"
              : "var(--accent-wait-soft)",
            color: skyOpen ? "var(--accent-go)" : "var(--accent-wait)",
          }}
        >
          {skyOpen ? (
            <CheckCircle2 className="h-4 w-4" />
          ) : (
            <Cloud className="h-4 w-4" />
          )}
        </span>
      </div>

      {/* Organized 3-Layer Visual Stack */}
      <div className="mt-4 rounded-2xl bg-[var(--bg-surface-subtle)] p-4 border border-[var(--border-subtle)]">
        <div className="mb-3 flex items-center justify-between text-[11px] font-semibold">
          <span style={{ color: "var(--accent-go)" }}>
            ↑ Northern Lights (100 km high)
          </span>
          <span className="text-[var(--text-muted)]">Sky Layers</span>
        </div>

        <div className="space-y-3.5">
          {layers.map((layer) => (
            <div key={layer.id}>
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-[var(--text-primary)]">
                      {layer.name}
                    </span>
                    <span
                      className="rounded-full px-2 py-0.5 text-[10px] font-semibold"
                      style={{
                        background:
                          layer.id === "high"
                            ? "var(--accent-sky-soft)"
                            : layer.badgeGood
                              ? "var(--accent-go-soft)"
                              : "var(--accent-stop-soft)",
                        color: layer.color,
                      }}
                    >
                      {layer.badge}
                    </span>
                  </div>
                  <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                    {layer.subtitle}
                  </div>
                </div>
                <span className="mono-num shrink-0 text-sm font-semibold text-[var(--text-primary)]">
                  {layer.pct}%
                </span>
              </div>

              <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[var(--bg-canvas)]/70">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${Math.max(4, layer.pct)}%`,
                    background: layer.color,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3.5 border-t border-[var(--border-subtle)] pt-2.5 text-[11px] text-[var(--text-muted)]">
          ↓ You are here (Abisko Valley &amp; Lake Torneträsk)
        </div>
      </div>

      {/* Next 6 Hours Live Forecast Strip */}
      {weather.hourlyForecast && weather.hourlyForecast.length > 0 && (
        <div className="mt-4">
          <div className="mb-2 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            <span>Next 6 Hours (Clear Sky %)</span>
            <span>CET</span>
          </div>
          <div className="grid grid-cols-6 gap-1.5">
            {weather.hourlyForecast.slice(0, 6).map((pt, idx) => {
              const blocking = Math.max(pt.low, Math.round(pt.mid * 0.85));
              const clearPct = Math.max(0, 100 - blocking);
              const barColor =
                clearPct >= 65
                  ? "var(--accent-go)"
                  : clearPct >= 35
                    ? "var(--accent-wait)"
                    : "var(--accent-stop)";
              return (
                <div
                  key={`${pt.timeLabel}-${idx}`}
                  className="flex flex-col items-center rounded-xl bg-[var(--bg-surface-subtle)] px-1 py-2 border border-[var(--border-subtle)]"
                >
                  <span className="mono-num text-[10px] font-medium text-[var(--text-muted)]">
                    {idx === 0 ? "Now" : pt.timeLabel.slice(0, 2) + "h"}
                  </span>
                  <div className="my-1.5 flex h-10 w-2 items-end overflow-hidden rounded-full bg-[var(--bg-canvas)]/70">
                    <div
                      className="w-full rounded-full"
                      style={{
                        height: `${Math.max(12, clearPct)}%`,
                        background: barColor,
                      }}
                    />
                  </div>
                  <span
                    className="mono-num text-[11px] font-semibold"
                    style={{ color: barColor }}
                  >
                    {clearPct}%
                  </span>
                  <span className="mono-num text-[10px] text-[var(--text-muted)]">
                    {pt.tempC}°
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Simple 1-sentence tip */}
      <div className="mt-3.5 flex items-start gap-2.5 rounded-2xl bg-[var(--bg-surface-subtle)] p-3.5">
        <Info
          className="mt-0.5 h-4 w-4 shrink-0"
          style={{ color: "var(--accent-sky)" }}
        />
        <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
          <strong className="text-[var(--text-primary)]">Good to know:</strong>{" "}
          Thin <strong className="text-[var(--text-primary)]">High clouds</strong>{" "}
          are fine — the Northern Lights shine right through them. Only thick{" "}
          <strong className="text-[var(--text-primary)]">Low</strong> or{" "}
          <strong className="text-[var(--text-primary)]">Mid</strong> clouds block
          the show.
        </p>
      </div>

      <p className="mt-3 text-xs text-[var(--text-muted)]">
        Forecast trend: {weather.nextHoursCloudSummary}
      </p>
    </section>
  );
}
