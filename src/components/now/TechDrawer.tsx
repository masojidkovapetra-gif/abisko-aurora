
import { useState } from "react";
import { ChevronDown, ExternalLink, Radio, Activity, Video } from "lucide-react";
import type { AuroraSnapshot } from "@/lib/types";
import { formatAbiskoTime } from "@/lib/astronomy";

interface TechDrawerProps {
  aurora: AuroraSnapshot;
}

const LIVE_LINKS = [
  {
    title: "Abisko Live Sky Webcam",
    subtitle: "360° northern view · Lights Over Lapland",
    url: "https://lightsoverlapland.com/aurora-webcam/",
    icon: Video,
  },
  {
    title: "IRF Kiruna Magnetometer",
    subtitle: "Real-time local magnetic spike graph",
    url: "https://www2.irf.se/Observatory/?link=Magnetometers",
    icon: Activity,
  },
  {
    title: "IRF Kiruna All-Sky Camera",
    subtitle: "Live scientific fisheye sky dome photo",
    url: "https://www2.irf.se/allsky/rtasc.php",
    icon: Radio,
  },
];

function formatUpdatedLabel(isoOrText: string): string {
  const d = new Date(isoOrText);
  if (Number.isNaN(d.getTime())) return isoOrText;
  return `${formatAbiskoTime(d)} CET`;
}

export function TechDrawer({ aurora }: TechDrawerProps) {
  const [open, setOpen] = useState(false);

  const bzFavorable = aurora.bz <= -2;

  return (
    <section
      aria-label="Technical space weather details"
      className="surface-card overflow-hidden"
    >
      <button
        id="tech-details-toggle"
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex min-h-14 w-full items-center justify-between gap-3 px-5 py-4 text-left transition-colors hover:bg-[var(--bg-surface-subtle)]"
      >
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.11em] text-[var(--text-muted)]">
            Technical Details &amp; Webcams
          </div>
          <div className="mono-num mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-[var(--text-secondary)]">
            <span>
              Bz{" "}
              <strong
                style={{
                  color: bzFavorable
                    ? "var(--accent-go)"
                    : "var(--text-primary)",
                }}
              >
                {aurora.bz > 0
                  ? `+${aurora.bz.toFixed(1)}`
                  : aurora.bz.toFixed(1)}{" "}
                nT
              </strong>
            </span>
            <span>Speed {Math.round(aurora.speed)} km/s</span>
            <span>Kp {aurora.kp.toFixed(1)}</span>
          </div>
        </div>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-[var(--text-secondary)] transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div className="border-t border-[var(--border-subtle)] px-5 pb-5 pt-4">
          {/* NOAA SWPC 4-Metric Grid */}
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-2xl bg-[var(--bg-surface-subtle)] p-3.5">
              <div className="text-[11px] font-medium text-[var(--text-muted)]">
                IMF Bz (Direction)
              </div>
              <div
                className="mono-num mt-1 text-xl font-semibold"
                style={{
                  color: bzFavorable
                    ? "var(--accent-go)"
                    : "var(--text-primary)",
                }}
              >
                {aurora.bz > 0
                  ? `+${aurora.bz.toFixed(1)}`
                  : aurora.bz.toFixed(1)}{" "}
                <span className="text-xs font-normal text-[var(--text-muted)]">
                  nT
                </span>
              </div>
              <div className="mt-1 text-[11px] text-[var(--text-secondary)]">
                {aurora.bz <= -6
                  ? "Strong southward — gate wide open"
                  : aurora.bz <= -2
                    ? "Southward — feeds aurora"
                    : "Northward / neutral"}
              </div>
            </div>

            <div className="rounded-2xl bg-[var(--bg-surface-subtle)] p-3.5">
              <div className="text-[11px] font-medium text-[var(--text-muted)]">
                Solar Wind Speed
              </div>
              <div className="mono-num mt-1 text-xl font-semibold text-[var(--text-primary)]">
                {Math.round(aurora.speed)}{" "}
                <span className="text-xs font-normal text-[var(--text-muted)]">
                  km/s
                </span>
              </div>
              <div className="mt-1 text-[11px] text-[var(--text-secondary)]">
                {aurora.speed >= 550
                  ? "Fast stream — bright movement"
                  : aurora.speed >= 430
                    ? "Elevated breeze"
                    : "Calm ambient wind"}
              </div>
            </div>

            <div className="rounded-2xl bg-[var(--bg-surface-subtle)] p-3.5">
              <div className="text-[11px] font-medium text-[var(--text-muted)]">
                {aurora.density !== null ? "Proton Density" : "Magnetic Field (Bt)"}
              </div>
              <div className="mono-num mt-1 text-xl font-semibold text-[var(--text-primary)]">
                {aurora.density !== null
                  ? aurora.density.toFixed(1)
                  : aurora.bt.toFixed(1)}{" "}
                <span className="text-xs font-normal text-[var(--text-muted)]">
                  {aurora.density !== null ? "p/cm³" : "nT"}
                </span>
              </div>
              <div className="mt-1 text-[11px] text-[var(--text-secondary)]">
                {aurora.density !== null
                  ? `Total field Bt ${aurora.bt.toFixed(1)} nT`
                  : aurora.bt >= 10
                    ? "Strong solar magnetic field"
                    : "Normal IMF field strength"}
              </div>
            </div>

            <div className="rounded-2xl bg-[var(--bg-surface-subtle)] p-3.5">
              <div className="text-[11px] font-medium text-[var(--text-muted)]">
                Planetary Kp
              </div>
              <div className="mono-num mt-1 text-xl font-semibold text-[var(--text-primary)]">
                {aurora.kp.toFixed(1)}{" "}
                <span className="text-xs font-normal text-[var(--text-muted)]">
                  / 9
                </span>
              </div>
              <div className="mt-1 text-[11px] text-[var(--text-secondary)]">
                {aurora.activityLabel} · Kp 2+ is plenty at 68° N
              </div>
            </div>
          </div>

          {/* Direct Links: Abisko & Kiruna Webcams + IRF Magnetometer */}
          <div className="mt-5">
            <h3 className="text-xs font-semibold uppercase tracking-[0.11em] text-[var(--text-muted)]">
              Live Local Eyes (Abisko &amp; Kiruna)
            </h3>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Check real-time sky cameras and local magnetic spikes before
              walking out.
            </p>
            <div className="mt-3 space-y-2">
              {LIVE_LINKS.map(({ title, subtitle, url, icon: Icon }) => (
                <a
                  key={url}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-14 items-center justify-between gap-3 rounded-2xl bg-[var(--bg-surface-elevated)] px-3.5 py-3 transition-colors hover:opacity-90 active:scale-[0.99]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-surface-subtle)] text-[var(--text-primary)]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-medium leading-snug text-[var(--text-primary)]">
                        {title}
                      </div>
                      <div className="mt-0.5 text-xs leading-snug text-[var(--text-secondary)]">
                        {subtitle}
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                </a>
              ))}
            </div>
          </div>

          <p className="mono-num mt-4 text-[11px] text-[var(--text-muted)]">
            {aurora.source === "demo"
              ? "Data source: Demo scenario preset"
              : aurora.source === "fallback"
                ? "Data source: Fallback estimate (NOAA SWPC unreachable)"
                : `Data source: NOAA SWPC live · Sampled ${formatUpdatedLabel(aurora.updatedAt)}`}
          </p>
        </div>
      )}
    </section>
  );
}
