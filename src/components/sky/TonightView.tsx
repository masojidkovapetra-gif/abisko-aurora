import {
  Moon,
  Sparkles,
  Compass,
  Sun,
  Clock,
  Eye,
} from "lucide-react";
import type { AstronomyData } from "@/lib/types";
import { TONIGHT_SKY_OBJECTS } from "@/data/skyContent";

interface TonightViewProps {
  astronomy: AstronomyData;
}

function getNowTimelinePct(timeStr: string): number {
  const [hh, mm] = timeStr.split(":").map(Number);
  if (Number.isNaN(hh) || Number.isNaN(mm)) return 50;
  return Math.max(2, Math.min(98, ((hh * 60 + mm) / 1440) * 100));
}

function ConstellationGraphic({ name }: { name: string }) {
  if (name.includes("Polaris")) {
    return (
      <svg viewBox="0 0 180 104" className="night-media-filter h-24 w-full rounded-xl bg-[#060d18]">
        <rect width="180" height="104" fill="#060d18" />
        {/* Faint background stars */}
        <circle cx="24" cy="22" r="0.9" fill="#94a3b8" fillOpacity="0.6" />
        <circle cx="152" cy="80" r="0.9" fill="#94a3b8" fillOpacity="0.5" />
        <circle cx="34" cy="84" r="0.8" fill="#94a3b8" fillOpacity="0.45" />
        {/* Little Dipper lines */}
        <polyline
          points="132,26 106,34 86,44 70,56 48,54 44,74 68,74 70,56"
          fill="none"
          stroke="#38bdf8"
          strokeOpacity="0.48"
          strokeWidth="1.3"
        />
        {/* Polaris glow */}
        <circle cx="132" cy="26" r="12" fill="#38bdf8" fillOpacity="0.18" />
        <circle cx="132" cy="26" r="4" fill="#f8fafc" />
        <text x="132" y="13" textAnchor="middle" fill="#38bdf8" fontSize="9.5" fontWeight="700">
          POLARIS
        </text>
        {[
          [106, 34, 2],
          [86, 44, 1.9],
          [70, 56, 2],
          [48, 54, 2.2],
          [44, 74, 2.5],
          [68, 74, 2.2],
        ].map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill="#e2e8f0" />
        ))}
      </svg>
    );
  }

  if (name.includes("Cassiopeia")) {
    return (
      <svg viewBox="0 0 180 104" className="night-media-filter h-24 w-full rounded-xl bg-[#060d18]">
        <defs>
          <linearGradient id="mwBand" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
            <stop offset="50%" stopColor="#93c5fd" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="180" height="104" fill="#060d18" />
        <path d="M 0 12 L 180 68 L 180 104 L 0 48 Z" fill="url(#mwBand)" />
        {/* W shape */}
        <polyline
          points="32,36 62,68 92,46 120,70 148,34"
          fill="none"
          stroke="#3ce6a8"
          strokeOpacity="0.58"
          strokeWidth="1.5"
        />
        {[
          [32, 36, 3],
          [62, 68, 3.2],
          [92, 46, 3.4],
          [120, 70, 2.8],
          [148, 34, 2.8],
        ].map(([cx, cy, r], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r={r * 2.4} fill="#3ce6a8" fillOpacity="0.14" />
            <circle cx={cx} cy={cy} r={r} fill="#f8fafc" />
          </g>
        ))}
        <text x="90" y="92" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontWeight="600">
          THE &ldquo;W&rdquo; SHAPE
        </text>
      </svg>
    );
  }

  if (name.includes("Big Dipper")) {
    return (
      <svg viewBox="0 0 180 104" className="night-media-filter h-24 w-full rounded-xl bg-[#060d18]">
        <rect width="180" height="104" fill="#060d18" />
        {/* Big Dipper outline */}
        <polyline
          points="24,62 50,52 74,56 96,68 102,86 138,82 142,58 96,68"
          fill="none"
          stroke="#38bdf8"
          strokeOpacity="0.55"
          strokeWidth="1.5"
        />
        {/* Pointer arrow up to Polaris */}
        <line
          x1="142"
          y1="52"
          x2="146"
          y2="24"
          stroke="#fbbf24"
          strokeOpacity="0.7"
          strokeWidth="1.3"
          strokeDasharray="3 3"
        />
        <circle cx="147" cy="18" r="3" fill="#fbbf24" />
        <text x="116" y="21" textAnchor="end" fill="#fbbf24" fontSize="9" fontWeight="600">
          Points to Polaris ↑
        </text>
        {[
          [24, 62, 2.6],
          [50, 52, 2.7],
          [74, 56, 2.5],
          [96, 68, 2.2],
          [102, 86, 2.5],
          [138, 82, 2.7],
          [142, 58, 3],
        ].map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill="#f8fafc" />
        ))}
      </svg>
    );
  }

  if (name.includes("Orion")) {
    return (
      <svg viewBox="0 0 180 104" className="night-media-filter h-24 w-full rounded-xl bg-[#060d18]">
        <rect width="180" height="104" fill="#060d18" />
        {/* Orion hourglass */}
        <polyline
          points="56,22 122,26 102,52 126,84 58,82 78,52 56,22"
          fill="none"
          stroke="#94a3b8"
          strokeOpacity="0.4"
          strokeWidth="1.2"
        />
        {/* 3 Belt stars */}
        <line x1="78" y1="52" x2="102" y2="52" stroke="#38bdf8" strokeWidth="1.6" strokeOpacity="0.6" />
        {/* Betelgeuse (red-orange shoulder) */}
        <circle cx="56" cy="22" r="8" fill="#fb923c" fillOpacity="0.22" />
        <circle cx="56" cy="22" r="3.4" fill="#fdba74" />
        {/* Rigel (icy blue foot) */}
        <circle cx="126" cy="84" r="8" fill="#38bdf8" fillOpacity="0.24" />
        <circle cx="126" cy="84" r="3.4" fill="#bae6fd" />
        {/* Other stars + Belt */}
        {[
          [122, 26, 2.4],
          [58, 82, 2.4],
          [78, 52, 2.7],
          [90, 52, 2.7],
          [102, 52, 2.7],
        ].map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill="#f8fafc" />
        ))}
        <text x="90" y="98" textAnchor="middle" fill="#94a3b8" fontSize="9" fontWeight="600">
          3-STAR BELT
        </text>
      </svg>
    );
  }

  if (name.includes("Pleiades")) {
    return (
      <svg viewBox="0 0 180 104" className="night-media-filter h-24 w-full rounded-xl bg-[#060d18]">
        <rect width="180" height="104" fill="#060d18" />
        <ellipse cx="90" cy="52" rx="44" ry="26" fill="#38bdf8" fillOpacity="0.14" />
        {[
          [66, 56, 2.8],
          [76, 46, 3.1],
          [88, 42, 3.5],
          [94, 54, 3.2],
          [105, 48, 2.8],
          [114, 56, 2.5],
          [84, 62, 2.4],
        ].map(([cx, cy, r], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r={r * 2.6} fill="#7dd3fc" fillOpacity="0.2" />
            <circle cx={cx} cy={cy} r={r} fill="#e0f2fe" />
          </g>
        ))}
        <text x="90" y="92" textAnchor="middle" fill="#7dd3fc" fontSize="9" fontWeight="600">
          MINI BLUE CLUSTER
        </text>
      </svg>
    );
  }

  // Jupiter & 4 Galilean Moons
  return (
    <svg viewBox="0 0 180 104" className="night-media-filter h-24 w-full rounded-xl bg-[#060d18]">
      <rect width="180" height="104" fill="#060d18" />
      {/* Subtle orbital plane line */}
      <line x1="22" y1="60" x2="158" y2="44" stroke="#94a3b8" strokeOpacity="0.2" strokeWidth="1" />
      {/* 4 Moons */}
      <circle cx="44" cy="57" r="1.8" fill="#e2e8f0" />
      <circle cx="64" cy="55" r="2.1" fill="#e2e8f0" />
      <circle cx="118" cy="49" r="2.2" fill="#e2e8f0" />
      <circle cx="142" cy="46" r="1.8" fill="#e2e8f0" />
      {/* Jupiter glow + disc */}
      <circle cx="90" cy="52" r="24" fill="#fef3c7" fillOpacity="0.14" />
      <circle cx="90" cy="52" r="14" fill="#e7cfa8" />
      <rect x="76.5" y="46" width="27" height="3.2" rx="1.5" fill="#b47b52" fillOpacity="0.7" />
      <rect x="76.5" y="53" width="27" height="2.8" rx="1.4" fill="#9a6440" fillOpacity="0.65" />
      <text x="90" y="92" textAnchor="middle" fill="#fde68a" fontSize="9" fontWeight="600">
        STEADY BRIGHT BEACON
      </text>
    </svg>
  );
}

export function TonightView({ astronomy }: TonightViewProps) {
  const nowPct = getNowTimelinePct(astronomy.localTimeStr);

  return (
    <div className="space-y-4">
      {/* Photographic Arctic Night Sky Hero */}
      <section
        aria-label="Tonight's Arctic night sky overview"
        className="surface-card overflow-hidden"
      >
        <div className="night-media-filter relative h-44 w-full overflow-hidden">
          <img
            src="./images/arctic-night-sky.jpg"
            alt="Starry Arctic winter night sky above snow-covered peaks in Abisko"
            className="h-full w-full object-cover"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(5,9,15,0.2) 0%, rgba(5,9,15,0.55) 55%, var(--bg-surface-solid) 100%)",
            }}
          />

          {/* Top overlay badges */}
          <div className="absolute top-3 right-3 left-3 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-black/65 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#3ce6a8]" />
              {astronomy.isPolarNight ? "Polar Night · 68.35° N" : astronomy.skyState}
            </span>
            <span className="mono-num rounded-full bg-black/65 px-2.5 py-1 text-xs font-medium text-white/90 backdrop-blur-sm">
              Sun {astronomy.sunAltitudeDeg}°
            </span>
          </div>

          {/* Bottom title over mountain horizon */}
          <div className="absolute right-4 bottom-3 left-4 flex items-end justify-between gap-3">
            <div>
              <div className="text-xs font-medium text-white/75">
                {astronomy.localDateStr} · {astronomy.localTimeStr} CET
              </div>
              <h2 className="mt-0.5 text-lg font-semibold text-white">
                {astronomy.isDarkEnough
                  ? "Dark Sky Active Tonight"
                  : "Bright Sky — Wait for Dark"}
              </h2>
            </div>
            <div className="flex items-center gap-1.5 rounded-full bg-black/65 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
              <Moon className="h-3.5 w-3.5 text-[#fde68a]" />
              <span className="mono-num">{astronomy.moonIlluminationPct}%</span>
            </div>
          </div>
        </div>

        <div className="p-5 pt-3">
          {/* 24-Hour Arctic Darkness Timeline with Live "Now" Pin */}
          <div className="rounded-2xl bg-[var(--bg-surface-subtle)] p-3.5 border border-[var(--border-subtle)]">
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--text-primary)]">
                <Clock className="h-3.5 w-3.5 text-[var(--accent-sky)]" />
                24-Hour Darkness Window
              </span>
              <span className="mono-num text-[11px] text-[var(--text-muted)]">
                Now · {astronomy.localTimeStr}
              </span>
            </div>

            <div className="relative mt-3">
              <div className="h-3.5 w-full overflow-hidden rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
                <div
                  className="h-full w-full"
                  style={{
                    background: astronomy.isPolarNight
                      ? "linear-gradient(90deg, #050a14 0%, #050a14 32%, rgba(56,189,248,0.34) 50%, #050a14 68%, #050a14 100%)"
                      : astronomy.isMidnightSun
                        ? "linear-gradient(90deg, rgba(251,191,36,0.35) 0%, rgba(56,189,248,0.45) 50%, rgba(251,191,36,0.35) 100%)"
                        : "linear-gradient(90deg, #050a14 0%, #050a14 24%, rgba(56,189,248,0.42) 50%, #050a14 76%, #050a14 100%)",
                  }}
                />
              </div>
              {/* Live "Now" marker dot */}
              <div
                aria-hidden="true"
                className="absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--bg-canvas)] shadow"
                style={{
                  left: `${nowPct}%`,
                  background: "var(--accent-go)",
                }}
              />
            </div>

            <div className="mono-num mt-2 flex justify-between text-[10px] text-[var(--text-muted)]">
              <span>00:00 Dark</span>
              <span className="inline-flex items-center gap-1">
                <Sun className="h-3 w-3" />
                12:00 {astronomy.isPolarNight ? "Blue Glow" : "Noon"}
              </span>
              <span>24:00 Dark</span>
            </div>
          </div>

          {/* Schedule Grid */}
          <div className="mt-3.5 grid grid-cols-2 gap-2">
            {astronomy.twilightSchedule.map((row) => (
              <div
                key={row.label}
                className="rounded-2xl bg-[var(--bg-surface-subtle)] p-3 border border-[var(--border-subtle)]"
              >
                <div className="text-[11px] font-medium text-[var(--text-muted)]">
                  {row.label}
                </div>
                <div className="mono-num mt-1 text-sm font-semibold text-[var(--text-primary)]">
                  {row.time}
                </div>
                <div className="mt-0.5 text-[11px] leading-snug text-[var(--text-secondary)]">
                  {row.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual 2-Column Constellation & Planet Star-Map Gallery */}
      <section
        aria-label="Visual star maps for constellations and planets tonight"
        className="surface-card p-5"
      >
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.11em] text-[var(--text-muted)]">
              Visual Star Maps · 68° N
            </h2>
            <p className="mt-1 text-base font-semibold text-[var(--text-primary)]">
              Spot these while waiting for aurora
            </p>
          </div>
          <Eye className="h-5 w-5 shrink-0 text-[var(--text-muted)]" />
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {TONIGHT_SKY_OBJECTS.map((obj) => (
            <article
              key={obj.name}
              className="rounded-2xl bg-[var(--bg-surface-subtle)] p-3 border border-[var(--border-subtle)]"
            >
              <ConstellationGraphic name={obj.name} />

              <div className="mt-3 flex items-start justify-between gap-2">
                <h3 className="text-sm font-semibold leading-snug text-[var(--text-primary)]">
                  {obj.name}
                </h3>
                <span className="shrink-0 rounded-full bg-[var(--bg-surface-elevated)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                  {obj.type}
                </span>
              </div>

              <div className="mt-1 flex items-center gap-1.5 text-[11px] font-medium text-[var(--accent-sky)]">
                <Compass className="h-3 w-3 shrink-0" />
                <span>{obj.direction}</span>
                <span>·</span>
                <span className="mono-num">{obj.altitude}</span>
              </div>

              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                {obj.highlight}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
