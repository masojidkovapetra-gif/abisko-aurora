
import type { AstronomyData } from "@/lib/types";

interface MoonCardProps {
  astronomy: AstronomyData;
}

function MoonPhaseSvg({ phaseRatio }: { phaseRatio: number }) {
  // phaseRatio: 0 = New, 0.25 = First Quarter, 0.5 = Full, 0.75 = Last Quarter
  const r = 24;
  const cx = 28;
  const cy = 28;

  // Approximate lit half using SVG mask for crisp geometric lunar phase
  const waxing = phaseRatio <= 0.5;
  const k = Math.cos(phaseRatio * 2 * Math.PI); // 1 at new, 0 at quarter, -1 at full
  const rx = Math.abs(k) * r;
  const sweepTerminator = waxing ? (k > 0 ? 0 : 1) : k > 0 ? 1 : 0;
  const sweepOuter = waxing ? 1 : 0;

  const litPath =
    phaseRatio < 0.02 || phaseRatio > 0.98
      ? ""
      : phaseRatio > 0.48 && phaseRatio < 0.52
        ? `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx} ${cy + r} A ${r} ${r} 0 1 1 ${cx} ${cy - r} Z`
        : `M ${cx} ${cy - r} A ${r} ${r} 0 0 ${sweepOuter} ${cx} ${cy + r} A ${rx.toFixed(2)} ${r} 0 0 ${sweepTerminator} ${cx} ${cy - r} Z`;

  return (
    <svg
      width="56"
      height="56"
      viewBox="0 0 56 56"
      role="img"
      aria-label="Current Moon phase"
    >
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="var(--bg-surface-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.2"
      />
      {litPath && <path d={litPath} fill="var(--text-primary)" fillOpacity="0.9" />}
    </svg>
  );
}

export function MoonCard({ astronomy }: MoonCardProps) {
  return (
    <section aria-label="Moon phase and lighting" className="surface-card p-5">
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0 flex-1">
          <h2 className="text-xs font-semibold uppercase tracking-[0.11em] text-[var(--text-muted)]">
            Moonlight Tonight
          </h2>
          <div className="mt-1 flex items-baseline gap-2.5">
            <span className="text-lg font-semibold text-[var(--text-primary)]">
              {astronomy.moonPhaseName}
            </span>
            <span className="mono-num text-sm font-medium text-[var(--text-secondary)]">
              {astronomy.moonIlluminationPct}% bright
            </span>
          </div>
          <div className="mt-1 text-xs text-[var(--text-muted)]">
            {astronomy.moonIsUp
              ? `Visible in the sky now (${astronomy.moonAltitudeDeg}° high)`
              : "Below the horizon right now (darkest sky)"}
          </div>
        </div>
        <div className="shrink-0">
          <MoonPhaseSvg phaseRatio={astronomy.moonPhaseRatio} />
        </div>
      </div>

      <p className="mt-3.5 rounded-2xl bg-[var(--bg-surface-subtle)] p-3.5 text-xs leading-relaxed text-[var(--text-secondary)]">
        {astronomy.moonPhotoNote}
      </p>
    </section>
  );
}
