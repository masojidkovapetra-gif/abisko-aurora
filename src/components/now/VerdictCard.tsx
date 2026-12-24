
import {
  ArrowUpRight,
  Compass,
  Sparkles,
  CloudOff,
  Clock,
  Thermometer,
  Wind,
  MapPin,
  Eye,
  Info,
} from "lucide-react";
import type { AuroraSnapshot, VerdictResult, WeatherSnapshot } from "@/lib/types";

interface VerdictCardProps {
  verdict: VerdictResult;
  weather: WeatherSnapshot;
  aurora: AuroraSnapshot;
  onOpenSpots: () => void;
}

function LivingArcticSky({
  tone,
  isStorm,
}: {
  tone: VerdictResult["tone"];
  isStorm: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className="night-media-filter relative h-36 w-full overflow-hidden rounded-t-[23px] border-b border-[var(--border-subtle)]"
    >
      <svg
        viewBox="0 0 600 180"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        <defs>
          <linearGradient id="heroSkyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="0%"
              stopColor={
                tone === "poor" ? "#0e1520" : isStorm ? "#04141d" : "#050d17"
              }
            />
            <stop
              offset="70%"
              stopColor={
                tone === "poor" ? "#16202e" : isStorm ? "#08282b" : "#0b1e29"
              }
            />
            <stop offset="100%" stopColor="#0c1520" />
          </linearGradient>

          <linearGradient id="auroraBandPrimary" x1="0" y1="1" x2="0" y2="0">
            <stop
              offset="0%"
              stopColor={isStorm ? "#f0abfc" : "#34d399"}
              stopOpacity={isStorm ? "0.75" : "0.72"}
            />
            <stop offset="28%" stopColor="#34d399" stopOpacity="0.88" />
            <stop offset="68%" stopColor="#14b8a6" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="auroraBandSecondary" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.48" />
            <stop offset="55%" stopColor="#38bdf8" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
          </linearGradient>

          <filter id="heroBlur" x="-15%" y="-25%" width="130%" height="150%">
            <feGaussianBlur stdDeviation="8" />
          </filter>
        </defs>

        <rect width="600" height="180" fill="url(#heroSkyGrad)" />

        {/* Crisp Arctic Stars (visible when not heavily overcast) */}
        {tone !== "poor" && (
          <g fill="#f8fafc">
            {[
              [48, 28, 1.3, 0.7],
              [112, 18, 1.5, 0.85],
              [184, 34, 1.1, 0.6],
              [256, 20, 1.6, 0.8],
              [344, 26, 1.2, 0.75],
              [422, 16, 1.6, 0.85],
              [492, 32, 1.2, 0.65],
              [552, 22, 1.4, 0.78],
              [302, 46, 1.0, 0.5],
              [150, 56, 1.0, 0.5],
            ].map(([cx, cy, r, op], i) => (
              <circle key={i} cx={cx} cy={cy} r={r} fillOpacity={op} />
            ))}
          </g>
        )}

        {/* Living Aurora Curtains when skies are open or patchy */}
        {tone !== "poor" ? (
          <g
            filter="url(#heroBlur)"
            className={isStorm ? "animate-aurora-fast" : "animate-aurora-slow"}
            opacity={tone === "go" ? 0.95 : 0.48}
          >
            <path
              d="M -30 116 C 85 74, 175 128, 295 72 C 405 20, 495 88, 630 52 L 630 0 C 500 32, 405 -12, 295 28 C 175 68, 85 26, -30 68 Z"
              fill="url(#auroraBandPrimary)"
            />
            <path
              d="M 20 104 C 155 64, 255 112, 390 54 C 480 18, 545 64, 620 40 L 620 14 C 545 36, 480 -4, 390 30 C 255 82, 155 40, 20 78 Z"
              fill="url(#auroraBandSecondary)"
            />
          </g>
        ) : (
          /* Moody drifting valley cloud deck when Overcast */
          <g className="animate-cloud-drift" fill="#94a3b8">
            <ellipse cx="110" cy="64" rx="125" ry="34" fillOpacity="0.22" />
            <ellipse cx="290" cy="52" rx="155" ry="38" fillOpacity="0.26" />
            <ellipse cx="495" cy="66" rx="135" ry="36" fillOpacity="0.22" />
            <ellipse cx="205" cy="96" rx="145" ry="30" fillOpacity="0.16" />
            <ellipse cx="430" cy="98" rx="150" ry="28" fillOpacity="0.18" />
          </g>
        )}

        {/* Iconic Lapporten & Abisko Mountain Horizon */}
        <path
          d="M 0 148 L 96 132 L 184 114 Q 214 106, 240 124 Q 278 148, 322 120 Q 354 100, 392 116 L 496 134 L 600 144 L 600 180 L 0 180 Z"
          fill="#0a121d"
        />
        {/* Delicate snow ridge glint */}
        <path
          d="M 96 132 L 184 114 Q 214 106, 240 124 Q 278 148, 322 120 Q 354 100, 392 116 L 496 134"
          fill="none"
          stroke={tone === "go" ? "#6ee7b7" : "#94a3b8"}
          strokeOpacity={tone === "go" ? "0.34" : "0.2"}
          strokeWidth="1.4"
        />
        {/* Lake Torneträsk mirror shimmer */}
        <rect x="0" y="156" width="600" height="24" fill="#07111c" />
        <ellipse
          cx="300"
          cy="168"
          rx="165"
          ry="7"
          fill={tone === "go" ? "#34d399" : "#94a3b8"}
          fillOpacity={tone === "go" ? "0.22" : "0.08"}
        />
      </svg>

      {/* Subtle bottom fade into the card body */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-12"
        style={{
          background:
            "linear-gradient(to bottom, transparent 0%, var(--bg-surface-solid) 100%)",
        }}
      />
    </div>
  );
}

export function VerdictCard({
  verdict,
  weather,
  aurora,
  onOpenSpots,
}: VerdictCardProps) {
  const toneStyles = {
    go: {
      accent: "var(--accent-go)",
      soft: "var(--accent-go-soft)",
      icon: Sparkles,
    },
    wait: {
      accent: "var(--accent-wait)",
      soft: "var(--accent-wait-soft)",
      icon: Clock,
    },
    poor: {
      accent: "var(--accent-stop)",
      soft: "var(--accent-stop-soft)",
      icon: CloudOff,
    },
  }[verdict.tone];

  const StatusIcon = toneStyles.icon;
  const isStorm = aurora.bz <= -10 || aurora.kp >= 5.0;
  const openSkyPct = Math.max(
    0,
    100 - Math.max(weather.clouds.low, Math.round(weather.clouds.mid * 0.85))
  );

  return (
    <section
      aria-label="Current aurora verdict"
      className="surface-card relative overflow-hidden"
    >
      {/* Living Atmospheric Sky Banner */}
      <LivingArcticSky tone={verdict.tone} isStorm={isStorm} />

      <div className="relative -mt-6 px-5 pb-5 sm:px-6 sm:pb-6">
        {/* Status header row */}
        <div className="flex items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-[var(--bg-surface-solid)] py-1 pl-1.5 pr-3 border border-[var(--border-subtle)]">
            <span
              className="flex h-6 w-6 items-center justify-center rounded-full"
              style={{
                background: toneStyles.soft,
                color: toneStyles.accent,
              }}
            >
              <StatusIcon className="h-3.5 w-3.5" />
            </span>
            <span
              className="text-xs font-semibold uppercase tracking-[0.11em]"
              style={{ color: toneStyles.accent }}
            >
              {verdict.statusLabel}
            </span>
          </div>

          <div className="mono-num flex items-center gap-2.5 rounded-full bg-[var(--bg-surface-solid)] px-3 py-1.5 text-xs text-[var(--text-secondary)] border border-[var(--border-subtle)]">
            <span className="inline-flex items-center gap-1">
              <Thermometer className="h-3.5 w-3.5 text-[var(--text-muted)]" />
              {weather.temperatureC}°C
            </span>
            <span className="inline-flex items-center gap-1">
              <Wind className="h-3.5 w-3.5 text-[var(--text-muted)]" />
              {weather.windSpeedMs.toFixed(1)} m/s
            </span>
          </div>
        </div>

        {/* 3-Second Verdict Headline */}
        <h1 className="mt-4 text-[26px] leading-[1.15] font-semibold tracking-[-0.025em] text-[var(--text-primary)] sm:text-[29px]">
          {verdict.headline}
        </h1>
        <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--text-secondary)]">
          {verdict.subline}
        </p>

        {/* 3-Metric At-a-Glance Strip for instant tourist scanning */}
        <div className="mt-4 grid grid-cols-3 gap-2">
          <div className="rounded-2xl bg-[var(--bg-surface-subtle)] px-3 py-2.5 text-center border border-[var(--border-subtle)]">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Open Sky
            </div>
            <div
              className="mono-num mt-1 text-base font-semibold"
              style={{
                color:
                  openSkyPct >= 65
                    ? "var(--accent-go)"
                    : openSkyPct >= 35
                      ? "var(--accent-wait)"
                      : "var(--accent-stop)",
              }}
            >
              {openSkyPct}%
            </div>
          </div>

          <div className="rounded-2xl bg-[var(--bg-surface-subtle)] px-3 py-2.5 text-center border border-[var(--border-subtle)]">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Solar Activity
            </div>
            <div className="mt-1 truncate text-sm font-semibold text-[var(--text-primary)]">
              {aurora.activityLabel}
            </div>
          </div>

          <div className="rounded-2xl bg-[var(--bg-surface-subtle)] px-3 py-2.5 text-center border border-[var(--border-subtle)]">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Look First
            </div>
            <div className="mt-1 truncate text-sm font-semibold text-[var(--text-primary)]">
              {verdict.compass.primaryLabel}
            </div>
          </div>
        </div>

        {/* Where / How / Why Breakdown with friendly cues */}
        <div className="mt-4 divide-y divide-[var(--border-subtle)] rounded-2xl bg-[var(--bg-surface-subtle)] px-4 border border-[var(--border-subtle)]">
          <div className="flex items-start gap-3 py-3.5">
            <MapPin
              className="mt-0.5 h-4 w-4 shrink-0"
              style={{ color: toneStyles.accent }}
            />
            <div className="min-w-0 flex-1">
              <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)]">
                Where to go
              </div>
              <p className="mt-1 text-sm leading-relaxed text-[var(--text-primary)]">
                {verdict.where}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 py-3.5">
            <Eye
              className="mt-0.5 h-4 w-4 shrink-0"
              style={{ color: "var(--accent-sky)" }}
            />
            <div className="min-w-0 flex-1">
              <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)]">
                How to spot it
              </div>
              <p className="mt-1 text-sm leading-relaxed text-[var(--text-primary)]">
                {verdict.how}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 py-3.5">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-muted)]" />
            <div className="min-w-0 flex-1">
              <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)]">
                Why right now
              </div>
              <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                {verdict.why}
              </p>
            </div>
          </div>
        </div>

        {/* Primary CTA to Spots */}
        <button
          id="verdict-view-spots-btn"
          type="button"
          onClick={onOpenSpots}
          className="mt-4 flex min-h-13 w-full items-center justify-between rounded-2xl px-4 py-3.5 text-sm font-semibold transition-all active:scale-[0.985]"
          style={{
            background: toneStyles.soft,
            color: "var(--text-primary)",
            border: "1px solid var(--border-strong)",
          }}
        >
          <span className="inline-flex items-center gap-2.5">
            <Compass
              className="h-4 w-4"
              style={{ color: toneStyles.accent }}
            />
            Find an easy walking spot nearby
          </span>
          <ArrowUpRight className="h-4 w-4" style={{ color: toneStyles.accent }} />
        </button>
      </div>
    </section>
  );
}
