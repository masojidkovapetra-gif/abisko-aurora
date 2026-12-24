
import type { CompassGuidance, VerdictTone } from "@/lib/types";

interface CompassDialProps {
  compass: CompassGuidance;
  tone: VerdictTone;
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: Number((cx + r * Math.cos(rad)).toFixed(2)),
    y: Number((cy + r * Math.sin(rad)).toFixed(2)),
  };
}

function describeSector(
  cx: number,
  cy: number,
  r: number,
  centerDeg: number,
  spreadDeg: number
) {
  const startAngle = centerDeg - spreadDeg / 2;
  const endAngle = centerDeg + spreadDeg / 2;
  const start = polarToCartesian(cx, cy, r, startAngle);
  const end = polarToCartesian(cx, cy, r, endAngle);
  const largeArc = spreadDeg > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${start.x.toFixed(1)} ${start.y.toFixed(1)} A ${r} ${r} 0 ${largeArc} 1 ${end.x.toFixed(1)} ${end.y.toFixed(1)} Z`;
}

export function CompassDial({ compass, tone }: CompassDialProps) {
  const accent =
    tone === "go"
      ? "var(--accent-go)"
      : tone === "wait"
        ? "var(--accent-wait)"
        : "var(--accent-sky)";

  const needleTip = polarToCartesian(70, 70, 44, compass.headingDeg);
  const sectorPath = describeSector(
    70,
    70,
    52,
    compass.headingDeg,
    compass.spreadArcDeg
  );

  return (
    <section
      aria-label="Look direction compass"
      className="surface-card p-5"
    >
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.11em] text-[var(--text-muted)]">
            Look Direction
          </h2>
          <p className="mt-1 text-lg font-semibold text-[var(--text-primary)]">
            {compass.primaryLabel}
          </p>
        </div>
        <span className="mono-num rounded-full bg-[var(--bg-surface-elevated)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)]">
          {String(compass.headingDeg).padStart(3, "0")}°
        </span>
      </div>

      <div className="mt-4 flex items-center gap-5">
        {/* Minimalist Flighty-inspired SVG Compass */}
        <div className="shrink-0">
          <svg
            width="136"
            height="136"
            viewBox="0 0 140 140"
            role="img"
            aria-label={`Compass pointing ${compass.primaryLabel} toward ${compass.landmark}`}
          >
            {/* Outer ring */}
            <circle
              cx="70"
              cy="70"
              r="58"
              fill="var(--bg-surface-subtle)"
              stroke="var(--border-subtle)"
              strokeWidth="1.2"
            />
            {/* Tick marks every 30° */}
            {Array.from({ length: 12 }).map((_, i) => {
              const deg = i * 30;
              const isCardinal = deg % 90 === 0;
              const p1 = polarToCartesian(70, 70, isCardinal ? 50 : 53, deg);
              const p2 = polarToCartesian(70, 70, 57, deg);
              return (
                <line
                  key={deg}
                  x1={p1.x}
                  y1={p1.y}
                  x2={p2.x}
                  y2={p2.y}
                  stroke={
                    isCardinal ? "var(--text-secondary)" : "var(--border-strong)"
                  }
                  strokeWidth={isCardinal ? "1.6" : "1"}
                  strokeLinecap="round"
                />
              );
            })}

            {/* Viewing cone sector */}
            <path d={sectorPath} fill={accent} fillOpacity="0.18" />

            {/* Cardinal letters */}
            <text
              x="70"
              y="26"
              textAnchor="middle"
              fill="var(--text-primary)"
              fontSize="10"
              fontWeight="700"
              fontFamily="var(--font-mono)"
            >
              N
            </text>
            <text
              x="116"
              y="74"
              textAnchor="middle"
              fill="var(--text-muted)"
              fontSize="9"
              fontWeight="600"
              fontFamily="var(--font-mono)"
            >
              E
            </text>
            <text
              x="70"
              y="121"
              textAnchor="middle"
              fill="var(--text-muted)"
              fontSize="9"
              fontWeight="600"
              fontFamily="var(--font-mono)"
            >
              S
            </text>
            <text
              x="24"
              y="74"
              textAnchor="middle"
              fill="var(--text-muted)"
              fontSize="9"
              fontWeight="600"
              fontFamily="var(--font-mono)"
            >
              W
            </text>

            {/* Landmark micro-dots: Torneträsk (N) and Lapporten (SE) */}
            <circle cx="70" cy="11" r="2.2" fill="var(--accent-sky)" />
            <circle cx="111" cy="111" r="2.2" fill="var(--text-muted)" />

            {/* Bearing line & dot */}
            <line
              x1="70"
              y1="70"
              x2={needleTip.x}
              y2={needleTip.y}
              stroke={accent}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <circle cx={needleTip.x} cy={needleTip.y} r="4" fill={accent} />
            <circle
              cx="70"
              cy="70"
              r="4.5"
              fill="var(--bg-surface)"
              stroke="var(--text-primary)"
              strokeWidth="2"
            />
          </svg>
        </div>

        <div className="min-w-0 flex-1 space-y-2.5">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Landmark
            </div>
            <div className="mt-0.5 text-sm font-medium text-[var(--text-primary)]">
              {compass.landmark}
            </div>
          </div>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
            {compass.elevationNote}
          </p>
          <div className="flex flex-wrap gap-x-3 gap-y-1 pt-0.5 text-[11px] text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <span
                className="h-2 w-2 rounded-full"
                style={{ background: "var(--accent-sky)" }}
              />
              N · Torneträsk
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[var(--text-muted)]" />
              SE · Lapporten
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
