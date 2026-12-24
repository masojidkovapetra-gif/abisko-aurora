
import { useState } from "react";
import { Check, X } from "lucide-react";
import { SHUTTER_PROFILES } from "@/data/cameraGuides";

function MiniSkyPicture({ level }: { level: number }) {
  const showRays = level >= 2;
  const showPink = level === 3;
  const opacity = level === 0 ? 0.35 : level === 1 ? 0.65 : level === 2 ? 0.85 : 1;

  return (
    <svg
      viewBox="0 0 120 56"
      className="night-media-filter h-12 w-full rounded-xl border border-[var(--border-subtle)] bg-[#060d16]"
      aria-hidden="true"
    >
      <rect width="120" height="56" fill="#060d16" />
      <path
        d="M -6 38 C 24 28, 44 40, 68 24 C 90 12, 106 30, 126 18 L 126 4 C 102 14, 84 2, 62 12 C 38 24, 18 14, -6 24 Z"
        fill={showPink ? "#34d399" : "#34d399"}
        fillOpacity={opacity * 0.72}
      />
      {showPink && (
        <path
          d="M 4 38 C 30 30, 52 38, 76 26 C 94 18, 108 28, 122 22 L 122 18 C 108 24, 94 14, 76 22 C 52 34, 30 26, 4 34 Z"
          fill="#e879f9"
          fillOpacity="0.82"
        />
      )}
      {showRays && (
        <g stroke="#6ee7b7" strokeWidth="1.5" strokeOpacity="0.55">
          <line x1="28" y1="36" x2="30" y2="14" />
          <line x1="48" y1="34" x2="50" y2="12" />
          <line x1="72" y1="28" x2="74" y2="8" />
          <line x1="94" y1="26" x2="96" y2="10" />
        </g>
      )}
      <path
        d="M 0 48 L 32 42 Q 56 34, 68 44 Q 84 34, 102 42 L 120 46 L 120 56 L 0 56 Z"
        fill="#0b1522"
      />
    </svg>
  );
}

export function ShutterGuide() {
  const [level, setLevel] = useState(1);
  const profile = SHUTTER_PROFILES[level] ?? SHUTTER_PROFILES[1];

  return (
    <section
      aria-label="Visual shutter speed guide"
      className="surface-card p-5"
    >
      <h2 className="text-xs font-semibold uppercase tracking-[0.11em] text-[var(--text-muted)]">
        Step 3 · Pick What You See in the Sky
      </h2>
      <p className="mt-1 text-base font-semibold text-[var(--text-primary)]">
        Faster lights need a shorter photo time
      </p>

      {/* Side-by-Side Picture Example: Blurry vs Crisp */}
      <div className="mt-3.5 grid grid-cols-2 gap-2.5">
        <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)] p-2">
          <svg
            viewBox="0 0 180 92"
            className="night-media-filter h-20 w-full rounded-xl bg-[#07111a]"
            role="img"
            aria-label="Example of blurry aurora from too long a shutter speed"
          >
            <defs>
              <filter id="smearBlur">
                <feGaussianBlur stdDeviation="9" />
              </filter>
            </defs>
            <rect width="180" height="92" fill="#07111a" />
            <ellipse
              cx="92"
              cy="44"
              rx="78"
              ry="26"
              fill="#34d399"
              fillOpacity="0.45"
              filter="url(#smearBlur)"
            />
            <path
              d="M 0 76 L 52 68 Q 86 58, 106 72 Q 134 58, 180 72 L 180 92 L 0 92 Z"
              fill="#0c1724"
            />
          </svg>
          <div
            className="mt-2 flex items-center gap-1 text-xs font-semibold"
            style={{ color: "var(--accent-stop)" }}
          >
            <X className="h-3.5 w-3.5 shrink-0" />
            Too slow (10s)
          </div>
          <div className="text-[11px] text-[var(--text-muted)]">
            Blurry green cloud
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)] p-2">
          <svg
            viewBox="0 0 180 92"
            className="night-media-filter h-20 w-full rounded-xl bg-[#07111a]"
            role="img"
            aria-label="Example of sharp aurora rays with a 2 to 4 second shutter speed"
          >
            <rect width="180" height="92" fill="#060f19" />
            <circle cx="28" cy="16" r="1.2" fill="#f8fafc" />
            <circle cx="148" cy="18" r="1.3" fill="#f8fafc" />
            <path
              d="M 0 54 C 42 36, 76 58, 118 32 C 146 18, 166 36, 180 26 L 180 8 C 154 18, 128 4, 96 18 C 60 36, 30 22, 0 36 Z"
              fill="#34d399"
              fillOpacity="0.58"
            />
            <g stroke="#6ee7b7" strokeWidth="2" strokeOpacity="0.6">
              <line x1="36" y1="50" x2="40" y2="20" />
              <line x1="68" y1="48" x2="72" y2="18" />
              <line x1="104" y1="40" x2="108" y2="12" />
              <line x1="138" y1="34" x2="142" y2="10" />
            </g>
            <path
              d="M 0 76 L 52 68 Q 86 58, 106 72 Q 134 58, 180 72 L 180 92 L 0 92 Z"
              fill="#0c1724"
            />
          </svg>
          <div
            className="mt-2 flex items-center gap-1 text-xs font-semibold"
            style={{ color: "var(--accent-go)" }}
          >
            <Check className="h-3.5 w-3.5 shrink-0" />
            Just right (2–4s)
          </div>
          <div className="text-[11px] text-[var(--text-muted)]">
            Sharp dancing rays
          </div>
        </div>
      </div>

      {/* 4 Tappable Visual Sky Cards */}
      <div className="mt-4 grid grid-cols-2 gap-2">
        {SHUTTER_PROFILES.map((item) => {
          const active = item.level === level;
          const shortTitle =
            item.level === 0
              ? "Faint Glow"
              : item.level === 1
                ? "Calm Band"
                : item.level === 2
                  ? "Moving Curtains"
                  : "Fast Storm";

          return (
            <button
              key={item.id}
              id={`shutter-card-${item.level}`}
              type="button"
              onClick={() => setLevel(item.level)}
              className="rounded-2xl p-2.5 text-left transition-all active:scale-[0.98]"
              style={{
                background: active
                  ? "var(--bg-surface-elevated)"
                  : "var(--bg-surface-subtle)",
                border: active
                  ? "1px solid var(--accent-go)"
                  : "1px solid var(--border-subtle)",
              }}
            >
              <MiniSkyPicture level={item.level} />
              <div className="mt-2 flex items-center justify-between gap-1">
                <span className="text-xs font-semibold text-[var(--text-primary)]">
                  {shortTitle}
                </span>
                <span
                  className="mono-num text-[11px] font-semibold"
                  style={{
                    color: active ? "var(--accent-go)" : "var(--text-muted)",
                  }}
                >
                  {item.shutterRange.replace(" sec", "s")}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Glove-friendly slider synced with cards */}
      <div className="mt-3.5">
        <input
          id="shutter-speed-slider"
          type="range"
          min={0}
          max={SHUTTER_PROFILES.length - 1}
          step={1}
          value={level}
          onChange={(e) => setLevel(Number(e.target.value))}
          aria-label="Aurora speed level"
          className="nordic-slider"
        />
      </div>

      {/* Selected Setting Summary */}
      <div className="mt-3.5 rounded-2xl bg-[var(--bg-surface-subtle)] p-4 border border-[var(--border-subtle)]">
        <div className="flex items-baseline justify-between gap-2">
          <div className="text-sm font-semibold text-[var(--text-primary)]">
            {profile.label}
          </div>
          <span
            className="mono-num text-sm font-bold"
            style={{ color: "var(--accent-go)" }}
          >
            {profile.shutterRange}
          </span>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
          <strong className="text-[var(--text-primary)]">What to do: </strong>
          {profile.phoneTip}. {profile.why}
        </p>
      </div>
    </section>
  );
}
