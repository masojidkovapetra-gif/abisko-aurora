import { Waves, CloudSnow, Sparkles, Wind } from "lucide-react";
import type { WeatherSnapshot } from "@/lib/types";
import { BLUE_HOLE_STEPS } from "@/data/skyContent";

interface BlueHoleViewProps {
  weather: WeatherSnapshot;
}

const STEP_ICONS = [Waves, CloudSnow, Sparkles];

function getWindCompass(deg: number): string {
  const dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  return dirs[Math.round((((deg % 360) + 360) % 360) / 45) % 8];
}

export function BlueHoleView({ weather }: BlueHoleViewProps) {
  const windDir = ((weather.windDirectionDeg % 360) + 360) % 360;
  const windLabel = getWindCompass(windDir);
  // Westerly winds (SW / W / NW: 200°–335°) drive Abisko's rain shadow
  const blueHoleFavored = windDir >= 200 && windDir <= 335;

  return (
    <div className="space-y-4">
      {/* Live Wind Check Banner for Blue Hole */}
      <section
        aria-label="Live Blue Hole wind check"
        className="surface-card flex items-center justify-between gap-3 p-4"
        style={{
          background: blueHoleFavored
            ? "linear-gradient(135deg, var(--accent-sky-soft) 0%, var(--bg-surface-solid) 72%)"
            : "var(--bg-surface)",
        }}
      >
        <div className="flex items-start gap-3">
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
            style={{
              background: blueHoleFavored
                ? "var(--accent-sky-soft)"
                : "var(--bg-surface-subtle)",
              color: blueHoleFavored
                ? "var(--accent-sky)"
                : "var(--text-secondary)",
            }}
          >
            <Wind className="h-5 w-5" />
          </span>
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Live Wind Check · {windLabel} ({weather.windSpeedMs.toFixed(1)} m/s)
            </div>
            <div className="mt-0.5 text-sm font-semibold text-[var(--text-primary)]">
              {blueHoleFavored
                ? "Westerly wind — Blue Hole effect active!"
                : "Non-westerly wind — Blue Hole is quieter right now"}
            </div>
          </div>
        </div>
      </section>

      {/* Rich Visual Rain-Shadow Explainer */}
      <section
        aria-label="Abisko Blue Hole rain shadow visual explainer"
        className="surface-card overflow-hidden p-5"
      >
        <h2 className="text-xs font-semibold uppercase tracking-[0.11em] text-[var(--text-muted)]">
          Abisko&apos;s Secret Weather
        </h2>
        <p className="mt-1 text-lg font-semibold text-[var(--text-primary)]">
          Why Abisko Has the &ldquo;Blue Hole&rdquo;
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
          Tall Norwegian mountains trap wet ocean storms to the west, carving a
          famous dry pocket of clear starry sky directly over Abisko and Lake
          Torneträsk.
        </p>

        {/* Rich Nordic Weather Cross-Section Illustration */}
        <div className="night-media-filter mt-4 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#060f1b]">
          <svg
            viewBox="0 0 600 300"
            className="h-auto w-full"
            role="img"
            aria-label="Visual weather diagram showing moist ocean clouds hitting the Scandes mountains, dropping snow on the western slope, and clearing into a starry aurora Blue Hole over Abisko and Lake Torneträsk"
          >
            <defs>
              <linearGradient id="bhSkyLeft" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#172436" />
                <stop offset="48%" stopColor="#1b2c42" />
                <stop offset="56%" stopColor="#071628" />
                <stop offset="100%" stopColor="#050d18" />
              </linearGradient>
              <linearGradient id="bhAurora" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#34d399" stopOpacity="0" />
                <stop offset="40%" stopColor="#34d399" stopOpacity="0.85" />
                <stop offset="80%" stopColor="#2dd4bf" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.2" />
              </linearGradient>
              <linearGradient id="bhPeak" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#cbd5e1" />
                <stop offset="28%" stopColor="#475569" />
                <stop offset="100%" stopColor="#121e2e" />
              </linearGradient>
              <filter id="bhGlow"><feGaussianBlur stdDeviation="5" /></filter>
            </defs>

            {/* Sky Split: Cloudy West -> Crystal Clear East */}
            <rect width="600" height="230" fill="url(#bhSkyLeft)" />

            {/* Glowing Aurora + Stars inside the Clear Blue Hole */}
            {[355, 398, 444, 488, 534, 570, 420, 512].map((x, idx) => (
              <circle
                key={x}
                cx={x}
                cy={24 + (idx % 4) * 18}
                r={idx % 2 === 0 ? "1.8" : "1.2"}
                fill="#f8fafc"
                fillOpacity="0.85"
              />
            ))}
            <path
              d="M 338 92 Q 422 54, 504 76 T 594 54"
              fill="none"
              stroke="url(#bhAurora)"
              strokeWidth="12"
              strokeLinecap="round"
              filter="url(#bhGlow)"
            />
            <path
              d="M 338 92 Q 422 54, 504 76 T 594 54"
              fill="none"
              stroke="#a7f3d0"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeOpacity="0.8"
            />
            <text
              x="466"
              y="36"
              textAnchor="middle"
              fill="#3ce6a8"
              fontSize="12.5"
              fontWeight="700"
              letterSpacing="0.08em"
            >
              CLEAR &ldquo;BLUE HOLE&rdquo;
            </text>

            {/* Thick Ocean Storm Clouds on West Side */}
            <g fill="#94a3b8" fillOpacity="0.38">
              <ellipse cx="64" cy="96" rx="54" ry="24" />
              <ellipse cx="132" cy="84" rx="64" ry="28" />
              <ellipse cx="206" cy="76" rx="64" ry="30" />
              <ellipse cx="272" cy="84" rx="44" ry="20" />
            </g>

            {/* Falling Snowflakes on Western Slope */}
            <g fill="#e2e8f0" fillOpacity="0.8">
              {[
                [146, 126], [164, 140], [182, 122], [198, 136], [156, 156],
                [176, 152], [212, 118], [134, 146], [192, 112],
              ].map(([cx, cy], i) => (
                <circle key={i} cx={cx} cy={cy} r="2.2" />
              ))}
            </g>

            {/* Rising & Sinking Airflow Arrow */}
            <path
              d="M 22 146 C 98 138, 154 96, 228 60 C 284 40, 338 96, 408 156"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2.6"
              strokeDasharray="6 4"
            />
            <polygon points="414,160 399,157 407,146" fill="#38bdf8" />

            {/* Ocean waves on far left */}
            <rect x="0" y="218" width="90" height="20" fill="#0d2b45" />
            <path d="M 4 224 Q 16 218, 28 224 T 52 224 T 76 224" fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeOpacity="0.6" />

            {/* Snow-capped Mountain Range */}
            <path
              d="M 70 228 L 154 176 L 222 100 L 268 118 L 328 174 L 390 224 L 600 224 L 600 300 L 0 300 L 0 228 Z"
              fill="url(#bhPeak)"
            />
            {/* Crisp white snow peak highlight */}
            <polygon points="222,100 194,132 214,126 224,138 242,126 254,132" fill="#f1f5f9" fillOpacity="0.88" />

            {/* Lake Torneträsk */}
            <rect x="444" y="220" width="144" height="12" rx="5" fill="#0a2338" stroke="#38bdf8" strokeOpacity="0.5" strokeWidth="1" />
            <ellipse cx="516" cy="226" rx="46" ry="3" fill="#34d399" fillOpacity="0.35" />

            {/* Clean Diagram Labels */}
            <text x="92" y="52" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontWeight="600">
              Wet Ocean Wind →
            </text>
            <text x="366" y="116" textAnchor="start" fill="#38bdf8" fontSize="11" fontWeight="700">
              Dry sinking air
            </text>

            <text x="48" y="256" textAnchor="middle" fill="#94a3b8" fontSize="10.5" fontFamily="monospace">
              NARVIK
            </text>
            <text x="224" y="256" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="700">
              Scandes Peaks
            </text>
            <text x="224" y="272" textAnchor="middle" fill="#94a3b8" fontSize="9.5">
              Heavy Snowfall
            </text>
            <text x="392" y="256" textAnchor="middle" fill="#3ce6a8" fontSize="11.5" fontWeight="700">
              Abisko
            </text>
            <text x="392" y="272" textAnchor="middle" fill="#94a3b8" fontSize="9.5">
              Dry Clear Sky
            </text>
            <text x="518" y="256" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="700">
              Torneträsk
            </text>
            <text x="518" y="272" textAnchor="middle" fill="#94a3b8" fontSize="9.5">
              70 km Lake
            </text>
          </svg>
        </div>

        {/* 3 Icon-Guided Steps */}
        <div className="mt-4 space-y-2.5">
          {BLUE_HOLE_STEPS.map((item, idx) => {
            const Icon = STEP_ICONS[idx] ?? Sparkles;
            return (
              <div
                key={item.step}
                className="flex items-start gap-3 rounded-2xl bg-[var(--bg-surface-subtle)] p-3.5 border border-[var(--border-subtle)]"
              >
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                  style={{
                    background:
                      idx === 2
                        ? "var(--accent-go-soft)"
                        : "var(--accent-sky-soft)",
                    color: idx === 2 ? "var(--accent-go)" : "var(--accent-sky)",
                  }}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                    {item.step}. {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {item.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
