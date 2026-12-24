
import { useState } from "react";
import { Eye, Camera } from "lucide-react";
import { AURORA_ALTITUDE_LAYERS, AURORA_SHAPES } from "@/data/skyContent";

function AuroraComparisonScene({ mode }: { mode: "eye" | "camera" }) {
  const isCamera = mode === "camera";
  return (
    <svg
      viewBox="0 0 600 320"
      className="h-full w-full object-cover"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`sky-${mode}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isCamera ? "#050d18" : "#070a10"} />
          <stop offset="65%" stopColor={isCamera ? "#0b222a" : "#0e151d"} />
          <stop offset="100%" stopColor={isCamera ? "#10282e" : "#111820"} />
        </linearGradient>

        <linearGradient id={`curtain-${mode}`} x1="0" y1="1" x2="0" y2="0">
          {isCamera ? (
            <>
              <stop offset="0%" stopColor="#e879f9" stopOpacity="0.82" />
              <stop offset="18%" stopColor="#34d399" stopOpacity="0.92" />
              <stop offset="62%" stopColor="#10b981" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#ef4444" stopOpacity="0.18" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#94a3b8" stopOpacity="0.28" />
              <stop offset="28%" stopColor="#a7cbbd" stopOpacity="0.34" />
              <stop offset="70%" stopColor="#94a3b8" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#64748b" stopOpacity="0" />
            </>
          )}
        </linearGradient>

        <filter id={`blur-${mode}`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation={isCamera ? "8" : "11"} />
        </filter>
      </defs>

      {/* Sky */}
      <rect width="600" height="320" fill={`url(#sky-${mode})`} />

      {/* Crisp Stars */}
      {[
        [68, 42, 1.5],
        [142, 28, 1.2],
        [224, 52, 1.6],
        [312, 34, 1.3],
        [408, 44, 1.7],
        [496, 30, 1.4],
        [548, 66, 1.2],
        [110, 86, 1.1],
        [462, 78, 1.2],
        [270, 92, 1.0],
      ].map(([cx, cy, r], i) => (
        <circle
          key={i}
          cx={cx}
          cy={cy}
          r={r}
          fill="#f8fafc"
          fillOpacity={isCamera ? 0.9 : 0.72}
        />
      ))}

      {/* Aurora Curtain Ribbons */}
      <g filter={`url(#blur-${mode})`}>
        <path
          d="M -20 182 C 95 148, 175 198, 295 142 C 395 94, 495 152, 620 116 L 620 42 C 500 72, 405 26, 295 62 C 175 104, 95 64, -20 108 Z"
          fill={`url(#curtain-${mode})`}
        />
        <path
          d="M 40 164 C 150 130, 260 176, 385 114 C 460 78, 535 118, 610 92 L 610 58 C 535 84, 460 44, 385 80 C 260 138, 150 96, 40 132 Z"
          fill={`url(#curtain-${mode})`}
          opacity={isCamera ? 0.75 : 0.45}
        />
      </g>

      {/* Fine vertical rays visible clearly in camera exposure */}
      {isCamera && (
        <g opacity="0.36" stroke="#6ee7b7" strokeWidth="2.5">
          {[120, 148, 182, 224, 268, 302, 340, 386, 428, 466].map((x, idx) => (
            <line
              key={x}
              x1={x}
              y1={142 - (idx % 3) * 14}
              x2={x + 8}
              y2={68 - (idx % 2) * 16}
              strokeLinecap="round"
            />
          ))}
        </g>
      )}

      {/* Lapporten Mountain Silhouette */}
      <path
        d="M 0 250 L 118 228 L 210 194 Q 238 184, 264 210 Q 302 246, 344 206 Q 374 178, 412 198 L 512 226 L 600 242 L 600 274 L 0 274 Z"
        fill={isCamera ? "#0d1b26" : "#0a1017"}
      />
      {/* Subtle snow rim highlight */}
      <path
        d="M 118 228 L 210 194 Q 238 184, 264 210 Q 302 246, 344 206 Q 374 178, 412 198 L 512 226"
        fill="none"
        stroke={isCamera ? "#6ee7b7" : "#64748b"}
        strokeOpacity={isCamera ? "0.35" : "0.18"}
        strokeWidth="1.5"
      />

      {/* Lake Torneträsk Foregound + Reflection */}
      <rect
        x="0"
        y="270"
        width="600"
        height="50"
        fill={isCamera ? "#071620" : "#070b10"}
      />
      <ellipse
        cx="310"
        cy="296"
        rx="170"
        ry="14"
        fill={isCamera ? "#34d399" : "#94a3b8"}
        fillOpacity={isCamera ? "0.22" : "0.08"}
      />
    </svg>
  );
}

export function AuroraGuide() {
  const [splitPct, setSplitPct] = useState(50);
  const [dragging, setDragging] = useState(false);

  const updateFromClientX = (clientX: number, rect: DOMRect) => {
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setSplitPct(Math.max(5, Math.min(95, Math.round(raw))));
  };

  return (
    <div className="space-y-4">
      {/* Interactive Human Eye vs Camera Sensor Slider */}
      <section
        aria-label="Human Eye versus Camera Sensor aurora comparison"
        className="surface-card overflow-hidden p-5"
      >
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.11em] text-[var(--text-muted)]">
            What You Actually See
          </h2>
          <p className="mt-1 text-base font-semibold text-[var(--text-primary)]">
            Human Eye vs. Camera Sensor
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
            Drag directly across the sky photo (or use the slider below) to see
            how a 4-second phone shot reveals emerald &amp; pink colors that look
            subtle to human night vision.
          </p>
        </div>

        {/* Directly Draggable Comparison Viewport */}
        <div
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            setDragging(true);
            updateFromClientX(e.clientX, e.currentTarget.getBoundingClientRect());
          }}
          onPointerMove={(e) => {
            if (!dragging) return;
            updateFromClientX(e.clientX, e.currentTarget.getBoundingClientRect());
          }}
          onPointerUp={() => setDragging(false)}
          onPointerCancel={() => setDragging(false)}
          className="night-media-filter relative mt-4 aspect-[16/10] w-full cursor-ew-resize touch-none overflow-hidden rounded-2xl border border-[var(--border-subtle)] select-none"
        >
          {/* Base Layer: Camera Sensor (Right side) */}
          <div className="absolute inset-0">
            <AuroraComparisonScene mode="camera" />
          </div>

          {/* Clipped Overlay: Human Eye (Left side) */}
          <div
            className="absolute inset-0"
            style={{
              clipPath: `inset(0 ${100 - splitPct}% 0 0)`,
            }}
          >
            <AuroraComparisonScene mode="eye" />
          </div>

          {/* Divider line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 w-0.5 bg-white/80 shadow"
            style={{ left: `${splitPct}%` }}
          >
            <div className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/75 text-xs font-bold text-white ring-1 ring-white/50">
              ↔
            </div>
          </div>

          {/* Corner labels */}
          <div className="pointer-events-none absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
            <Eye className="h-3 w-3" />
            Human Eye
          </div>
          <div className="pointer-events-none absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
            <Camera className="h-3 w-3" />
            Phone 4s Shot
          </div>
        </div>

        {/* Glove-friendly slider control */}
        <div className="mt-4">
          <input
            id="eye-vs-camera-slider"
            type="range"
            min={5}
            max={95}
            value={splitPct}
            onChange={(e) => setSplitPct(Number(e.target.value))}
            aria-label="Slide to compare Human Eye view and Camera Sensor view"
            className="nordic-slider"
          />
          <div className="mt-2 flex items-center justify-between text-[11px] text-[var(--text-muted)]">
            <span>More Human Eye</span>
            <span className="mono-num">{splitPct}%</span>
            <span>More Camera</span>
          </div>
        </div>
      </section>

      {/* Colors & Altitudes */}
      <section aria-label="Aurora colors and altitudes" className="surface-card p-5">
        <h2 className="text-xs font-semibold uppercase tracking-[0.11em] text-[var(--text-muted)]">
          Colors &amp; Altitudes
        </h2>
        <p className="mt-1 text-base font-semibold text-[var(--text-primary)]">
          Height decides the color
        </p>

        <div className="mt-4 space-y-3">
          {AURORA_ALTITUDE_LAYERS.map((layer) => (
            <div
              key={layer.colorName}
              className="flex items-start gap-3 rounded-2xl bg-[var(--bg-surface-subtle)] p-3.5"
            >
              <span
                className="night-media-filter mt-1 h-10 w-2.5 shrink-0 rounded-full"
                style={{ background: layer.swatchHex }}
              />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                    {layer.colorName}
                  </h3>
                  <span className="mono-num text-[11px] font-medium text-[var(--text-muted)]">
                    {layer.altitude}
                  </span>
                </div>
                <div className="text-[11px] font-medium text-[var(--text-secondary)]">
                  {layer.gas}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {layer.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Aurora Shapes */}
      <section aria-label="Common aurora shapes" className="surface-card p-5">
        <h2 className="text-xs font-semibold uppercase tracking-[0.11em] text-[var(--text-muted)]">
          Common Shapes
        </h2>
        <div className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
          {AURORA_SHAPES.map((shape) => (
            <div
              key={shape.name}
              className="rounded-2xl bg-[var(--bg-surface-subtle)] p-3.5"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                  {shape.name}
                </h3>
                <span className="rounded-full bg-[var(--bg-surface-elevated)] px-2 py-0.5 text-[10px] font-medium text-[var(--text-secondary)]">
                  {shape.tag}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                {shape.detail}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
