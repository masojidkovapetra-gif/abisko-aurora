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
  Check,
  X,
  Minus,
} from "lucide-react";
import type {
  SkyVisualMode,
  VerdictResult,
  WeatherSnapshot,
} from "@/lib/types";

interface VerdictCardProps {
  verdict: VerdictResult;
  weather: WeatherSnapshot;
  onOpenSpots: () => void;
}

function LivingArcticSky({ mode }: { mode: SkyVisualMode }) {
  const isDaylight = mode === "daylight";
  const isCloudy = mode === "cloudy";
  const isStarsOnly = mode === "stars";
  const isStorm = mode === "storm";
  const showAurora = mode === "aurora" || mode === "storm";

  const skyTop = isDaylight
    ? "#1d4e89"
    : isCloudy
      ? "#0f1722"
      : isStorm
        ? "#04141d"
        : "#050c16";
  const skyMid = isDaylight
    ? "#3b82c4"
    : isCloudy
      ? "#1a2535"
      : isStorm
        ? "#08282b"
        : "#0a1726";
  const skyBottom = isDaylight ? "#7cb4df" : "#0c1520";
  const ridgeColor = isDaylight ? "#1e3550" : "#0a121d";
  const ridgeRim = isDaylight
    ? "#dbeafe"
    : showAurora
      ? "#6ee7b7"
      : "#94a3b8";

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
            <stop offset="0%" stopColor={skyTop} />
            <stop offset="68%" stopColor={skyMid} />
            <stop offset="100%" stopColor={skyBottom} />
          </linearGradient>

          <linearGradient id="auroraBandPrimary" x1="0" y1="1" x2="0" y2="0">
            <stop
              offset="0%"
              stopColor={isStorm ? "#f0abfc" : "#34d399"}
              stopOpacity={isStorm ? "0.8" : "0.72"}
            />
            <stop offset="30%" stopColor="#34d399" stopOpacity="0.88" />
            <stop offset="70%" stopColor="#14b8a6" stopOpacity="0.34" />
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

        {/* Daylight sun glow on horizon (no fake aurora!) */}
        {isDaylight && (
          <ellipse
            cx="300"
            cy="128"
            rx="190"
            ry="52"
            fill="#fef3c7"
            fillOpacity="0.35"
          />
        )}

        {/* Crisp Arctic Stars (shown at night when not cloudy/daylight) */}
        {!isDaylight && !isCloudy && (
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
              [302, 46, 1.0, 0.55],
              [150, 56, 1.0, 0.55],
              [456, 54, 1.1, 0.6],
            ].map(([cx, cy, r, op], i) => (
              <circle key={i} cx={cx} cy={cy} r={r} fillOpacity={op} />
            ))}
          </g>
        )}

        {/* Calm Night Sky (Stars Only — NO aurora ribbons when quiet/calm!) */}
        {isStarsOnly && (
          <circle cx="482" cy="44" r="10" fill="#e2e8f0" fillOpacity="0.24" />
        )}

        {/* Living Aurora Curtains ONLY when active or storm */}
        {showAurora && (
          <g
            filter="url(#heroBlur)"
            className={isStorm ? "animate-aurora-fast" : "animate-aurora-slow"}
            opacity={isStorm ? 0.96 : 0.78}
          >
            <path
              d="M -30 116 C 85 74, 175 128, 295 72 C 405 20, 495 88, 630 52 L 630 0 C 500 32, 405 -12, 295 28 C 175 68, 85 26, -30 68 Z"
              fill="url(#auroraBandPrimary)"
            />
            {isStorm && (
              <path
                d="M 20 104 C 155 64, 255 112, 390 54 C 480 18, 545 64, 620 40 L 620 14 C 545 36, 480 -4, 390 30 C 255 82, 155 40, 20 78 Z"
                fill="url(#auroraBandSecondary)"
              />
            )}
          </g>
        )}

        {/* Drifting Valley Cloud Deck when Cloudy */}
        {isCloudy && (
          <g className="animate-cloud-drift" fill="#94a3b8">
            <ellipse cx="110" cy="64" rx="125" ry="34" fillOpacity="0.26" />
            <ellipse cx="290" cy="52" rx="155" ry="38" fillOpacity="0.3" />
            <ellipse cx="495" cy="66" rx="135" ry="36" fillOpacity="0.26" />
            <ellipse cx="205" cy="96" rx="145" ry="30" fillOpacity="0.2" />
            <ellipse cx="430" cy="98" rx="150" ry="28" fillOpacity="0.22" />
          </g>
        )}

        {/* Iconic Lapporten & Abisko Mountain Horizon */}
        <path
          d="M 0 148 L 96 132 L 184 114 Q 214 106, 240 124 Q 278 148, 322 120 Q 354 100, 392 116 L 496 134 L 600 144 L 600 180 L 0 180 Z"
          fill={ridgeColor}
        />
        <path
          d="M 96 132 L 184 114 Q 214 106, 240 124 Q 278 148, 322 120 Q 354 100, 392 116 L 496 134"
          fill="none"
          stroke={ridgeRim}
          strokeOpacity={showAurora ? "0.34" : "0.24"}
          strokeWidth="1.4"
        />

        {/* Lake Torneträsk foreground */}
        <rect
          x="0"
          y="156"
          width="600"
          height="24"
          fill={isDaylight ? "#17304d" : "#07111c"}
        />
        {showAurora && (
          <ellipse
            cx="300"
            cy="168"
            rx="165"
            ry="7"
            fill="#34d399"
            fillOpacity="0.22"
          />
        )}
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

  return (
    <section
      aria-label="Current aurora verdict"
      className="surface-card relative overflow-hidden"
    >
      {/* Honest 5-State Arctic Sky Banner */}
      <LivingArcticSky mode={verdict.skyVisual} />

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
        <h1 className="mt-4 text-[25px] leading-[1.16] font-semibold tracking-[-0.025em] text-[var(--text-primary)] sm:text-[28px]">
          {verdict.headline}
        </h1>
        <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--text-secondary)]">
          {verdict.subline}
        </p>

        {/* Transparent 3-Check Gate Strip (Darkness · Sky Clarity · Aurora Now) */}
        <div className="mt-4 grid grid-cols-3 gap-2">
          {verdict.checks.map((check) => {
            const color =
              check.status === "pass"
                ? "var(--accent-go)"
                : check.status === "warn"
                  ? "var(--accent-wait)"
                  : "var(--accent-stop)";
            const bg =
              check.status === "pass"
                ? "var(--accent-go-soft)"
                : check.status === "warn"
                  ? "var(--accent-wait-soft)"
                  : "var(--accent-stop-soft)";
            const Icon =
              check.status === "pass"
                ? Check
                : check.status === "warn"
                  ? Minus
                  : X;
            return (
              <div
                key={check.label}
                className="rounded-2xl bg-[var(--bg-surface-subtle)] px-2.5 py-2.5 text-center border border-[var(--border-subtle)]"
              >
                <div className="flex items-center justify-center gap-1">
                  <span
                    className="flex h-4 w-4 items-center justify-center rounded-full"
                    style={{ background: bg, color }}
                  >
                    <Icon className="h-2.5 w-2.5" strokeWidth={3} />
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    {check.label}
                  </span>
                </div>
                <div
                  className="mt-1.5 truncate text-xs font-semibold"
                  style={{ color }}
                >
                  {check.value}
                </div>
              </div>
            );
          })}
        </div>

        {/* Numbered 1-2-3 Breakdown */}
        <div className="mt-4 divide-y divide-[var(--border-subtle)] rounded-2xl bg-[var(--bg-surface-subtle)] px-4 border border-[var(--border-subtle)]">
          <div className="flex items-start gap-3 py-3.5">
            <MapPin
              className="mt-0.5 h-4 w-4 shrink-0"
              style={{ color: toneStyles.accent }}
            />
            <div className="min-w-0 flex-1">
              <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)]">
                1. Where to go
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
                2. What to do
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
                3. Why right now
              </div>
              <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                {verdict.why}
              </p>
            </div>
          </div>
        </div>

        {/* Quick CTA to Spots */}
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
