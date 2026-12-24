import { useState } from "react";
import { Eye, Camera, Layers, Sparkles } from "lucide-react";
import { AURORA_ALTITUDE_LAYERS, AURORA_SHAPES } from "@/data/skyContent";

function AuroraShapePicture({ name }: { name: string }) {
  if (name.includes("Quiet Arc")) {
    return (
      <svg viewBox="0 0 180 96" className="night-media-filter h-24 w-full rounded-xl bg-[#050c16]">
        <defs>
          <filter id="arcBlur"><feGaussianBlur stdDeviation="4" /></filter>
        </defs>
        <rect width="180" height="96" fill="#050c16" />
        <circle cx="34" cy="20" r="1.1" fill="#f8fafc" />
        <circle cx="142" cy="18" r="1.2" fill="#f8fafc" />
        <path
          d="M -10 64 Q 90 28, 190 62"
          fill="none"
          stroke="#34d399"
          strokeWidth="12"
          strokeOpacity="0.6"
          filter="url(#arcBlur)"
        />
        <path
          d="M -10 66 Q 90 32, 190 64"
          fill="none"
          stroke="#a7f3d0"
          strokeWidth="2.5"
          strokeOpacity="0.7"
        />
        <path d="M 0 82 L 56 72 Q 90 62, 114 74 L 180 80 L 180 96 L 0 96 Z" fill="#0b1523" />
      </svg>
    );
  }

  if (name.includes("Rayed Curtain")) {
    return (
      <svg viewBox="0 0 180 96" className="night-media-filter h-24 w-full rounded-xl bg-[#050c16]">
        <defs>
          <linearGradient id="curtGrad" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#e879f9" stopOpacity="0.85" />
            <stop offset="22%" stopColor="#34d399" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#14b8a6" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="180" height="96" fill="#050c16" />
        <path
          d="M 10 66 C 46 42, 74 68, 110 44 C 138 26, 158 50, 174 36 L 174 10 C 152 24, 132 4, 104 20 C 70 40, 42 18, 10 40 Z"
          fill="url(#curtGrad)"
          fillOpacity="0.72"
        />
        <g stroke="#6ee7b7" strokeWidth="1.8" strokeOpacity="0.65">
          {[28, 42, 58, 76, 94, 112, 130, 148, 162].map((x, idx) => (
            <line key={x} x1={x} y1={62 - (idx % 3) * 6} x2={x + 4} y2={16 + (idx % 2) * 8} />
          ))}
        </g>
        <path d="M 0 82 L 56 72 Q 90 62, 114 74 L 180 80 L 180 96 L 0 96 Z" fill="#0b1523" />
      </svg>
    );
  }

  if (name.includes("Corona")) {
    return (
      <svg viewBox="0 0 180 96" className="night-media-filter h-24 w-full rounded-xl bg-[#050c16]">
        <defs>
          <radialGradient id="corGlow" cx="50%" cy="46%" r="52%">
            <stop offset="0%" stopColor="#6ee7b7" stopOpacity="0.65" />
            <stop offset="55%" stopColor="#34d399" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#050c16" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="180" height="96" fill="#050c16" />
        <circle cx="90" cy="46" r="46" fill="url(#corGlow)" />
        {/* Radiating overhead rays */}
        {Array.from({ length: 14 }).map((_, i) => {
          const deg = i * (360 / 14);
          const rad = (deg * Math.PI) / 180;
          const x1 = 90 + Math.cos(rad) * 8;
          const y1 = 46 + Math.sin(rad) * 8;
          const x2 = 90 + Math.cos(rad) * 44;
          const y2 = 46 + Math.sin(rad) * 44;
          return (
            <line
              key={i}
              x1={x1.toFixed(1)}
              y1={y1.toFixed(1)}
              x2={x2.toFixed(1)}
              y2={y2.toFixed(1)}
              stroke={i % 3 === 0 ? "#e879f9" : "#34d399"}
              strokeWidth={i % 2 === 0 ? "2.4" : "1.5"}
              strokeOpacity="0.72"
              strokeLinecap="round"
            />
          );
        })}
        <circle cx="90" cy="46" r="4.5" fill="#ecfdf5" />
      </svg>
    );
  }

  // Pulsating Patches
  return (
    <svg viewBox="0 0 180 96" className="night-media-filter h-24 w-full rounded-xl bg-[#050c16]">
      <defs>
        <filter id="patchBlur"><feGaussianBlur stdDeviation="6" /></filter>
      </defs>
      <rect width="180" height="96" fill="#050c16" />
      <g filter="url(#patchBlur)">
        <ellipse cx="46" cy="36" rx="24" ry="11" fill="#34d399" fillOpacity="0.52" />
        <ellipse cx="114" cy="28" rx="28" ry="12" fill="#2dd4bf" fillOpacity="0.45" />
        <ellipse cx="86" cy="56" rx="22" ry="9" fill="#34d399" fillOpacity="0.38" />
        <ellipse cx="144" cy="54" rx="18" ry="9" fill="#38bdf8" fillOpacity="0.35" />
      </g>
      <circle cx="30" cy="18" r="1.1" fill="#f8fafc" />
      <circle cx="152" cy="22" r="1.2" fill="#f8fafc" />
      <path d="M 0 82 L 56 72 Q 90 62, 114 74 L 180 80 L 180 96 L 0 96 Z" fill="#0b1523" />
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
      {/* Photorealistic Draggable Human Eye vs Phone Camera Slider */}
      <section
        aria-label="Human Eye versus Phone Camera aurora comparison"
        className="surface-card overflow-hidden p-5"
      >
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.11em] text-[var(--text-muted)]">
            Interactive Photo Comparison
          </h2>
          <p className="mt-1 text-base font-semibold text-[var(--text-primary)]">
            Your Eye vs. 4-Second Phone Shot
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
            Drag directly across the Abisko Lapporten photo! Human eyes see
            faint aurora as pale misty green, while phone sensors reveal vivid
            emerald &amp; pink.
          </p>
        </div>

        {/* Photorealistic Split Comparison */}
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
          {/* Right Base Layer: Phone Camera Full Color */}
          <img
            src="./images/aurora-lapporten.jpg"
            alt="Vibrant emerald and pink Northern Lights over Lapporten captured by a 4-second phone camera exposure"
            draggable={false}
            className="absolute inset-0 h-full w-full object-cover"
          />

          {/* Left Clipped Layer: Realistic Dim Scotopic Human Eye Vision */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{
              clipPath: `inset(0 ${100 - splitPct}% 0 0)`,
            }}
          >
            <img
              src="./images/aurora-lapporten.jpg"
              alt="How the same Northern Lights appear softer and paler to human night vision"
              draggable={false}
              className="h-full w-full object-cover"
              style={{
                filter:
                  "saturate(0.24) brightness(0.62) contrast(0.92) hue-rotate(-6deg)",
              }}
            />
          </div>

          {/* Center Handle */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 w-0.5 bg-white/85 shadow"
            style={{ left: `${splitPct}%` }}
          >
            <div className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/75 text-xs font-bold text-white ring-1 ring-white/60">
              ↔
            </div>
          </div>

          {/* Corner Labels */}
          <div className="pointer-events-none absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-black/65 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
            <Eye className="h-3 w-3" />
            Your Eye
          </div>
          <div className="pointer-events-none absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-black/65 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
            <Camera className="h-3 w-3" />
            Phone 4s Photo
          </div>
        </div>

        {/* Glove-friendly slider */}
        <div className="mt-4">
          <input
            id="eye-vs-camera-slider"
            type="range"
            min={5}
            max={95}
            value={splitPct}
            onChange={(e) => setSplitPct(Number(e.target.value))}
            aria-label="Slide to compare Human Eye view and Phone Camera view"
            className="nordic-slider"
          />
          <div className="mt-2 flex items-center justify-between text-[11px] text-[var(--text-muted)]">
            <span>More Human Eye</span>
            <span className="mono-num">{splitPct}%</span>
            <span>More Phone Photo</span>
          </div>
        </div>
      </section>

      {/* Illustrated Atmosphere Altitude Ladder */}
      <section aria-label="Aurora colors by altitude" className="surface-card p-5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.11em] text-[var(--text-muted)]">
              Atmosphere Cross-Section
            </h2>
            <p className="mt-1 text-base font-semibold text-[var(--text-primary)]">
              Height decides the color
            </p>
          </div>
          <Layers className="h-5 w-5 shrink-0 text-[var(--text-muted)]" />
        </div>

        {/* Visual Vertical Atmosphere Diagram */}
        <div className="night-media-filter mt-4 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#050b14]">
          <svg
            viewBox="0 0 420 220"
            className="h-auto w-full"
            role="img"
            aria-label="Atmosphere height chart showing Red aurora at 200 to 400 km, Green aurora at 100 to 200 km, and Pink nitrogen rim at 80 to 100 km above Abisko mountains"
          >
            <defs>
              <linearGradient id="altCurtain" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ef4444" stopOpacity="0.8" />
                <stop offset="32%" stopColor="#ef4444" stopOpacity="0.25" />
                <stop offset="46%" stopColor="#34d399" stopOpacity="0.92" />
                <stop offset="78%" stopColor="#10b981" stopOpacity="0.88" />
                <stop offset="94%" stopColor="#e879f9" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#e879f9" stopOpacity="0" />
              </linearGradient>
            </defs>

            <rect width="420" height="220" fill="#050b14" />

            {/* Horizontal altitude band guides */}
            <line x1="0" y1="68" x2="420" y2="68" stroke="#ffffff" strokeOpacity="0.08" strokeDasharray="4 4" />
            <line x1="0" y1="136" x2="420" y2="136" stroke="#ffffff" strokeOpacity="0.08" strokeDasharray="4 4" />
            <line x1="0" y1="176" x2="420" y2="176" stroke="#ffffff" strokeOpacity="0.08" strokeDasharray="4 4" />

            {/* Multi-layer glowing aurora curtain column */}
            <path
              d="M 186 16 C 218 22, 232 48, 224 94 C 216 132, 238 158, 212 178 L 288 178 C 306 152, 286 126, 294 86 C 302 44, 286 22, 258 16 Z"
              fill="url(#altCurtain)"
              fillOpacity="0.82"
            />
            <g stroke="#ffffff" strokeOpacity="0.22" strokeWidth="1.5">
              <line x1="215" y1="26" x2="218" y2="174" />
              <line x1="242" y1="22" x2="245" y2="174" />
              <line x1="268" y1="26" x2="264" y2="174" />
            </g>

            {/* Left Labels */}
            <text x="16" y="34" fill="#f87171" fontSize="12" fontWeight="700">Crimson Red</text>
            <text x="16" y="50" fill="#94a3b8" fontSize="10.5" fontFamily="monospace">200–400 km · Oxygen</text>

            <text x="16" y="98" fill="#3ce6a8" fontSize="12" fontWeight="700">Classic Green</text>
            <text x="16" y="114" fill="#94a3b8" fontSize="10.5" fontFamily="monospace">100–200 km · Oxygen</text>

            <text x="16" y="154" fill="#e879f9" fontSize="12" fontWeight="700">Pink / Violet Rim</text>
            <text x="16" y="170" fill="#94a3b8" fontSize="10.5" fontFamily="monospace">80–100 km · Nitrogen</text>

            {/* Right space badge */}
            <text x="404" y="24" textAnchor="end" fill="#64748b" fontSize="10" fontFamily="monospace">SPACE ↑</text>

            {/* Abisko Snow Peaks at Ground 0 km */}
            <path
              d="M 0 206 L 78 194 L 146 184 Q 178 198, 214 184 L 290 192 L 352 184 L 420 198 L 420 220 L 0 220 Z"
              fill="#101c2c"
              stroke="#334155"
              strokeWidth="1"
            />
            <text x="210" y="213" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontWeight="600" fontFamily="monospace">
              ABISKO VALLEY (0 km)
            </text>
          </svg>
        </div>

        <div className="mt-3.5 space-y-2">
          {AURORA_ALTITUDE_LAYERS.map((layer) => (
            <div
              key={layer.colorName}
              className="flex items-start gap-3 rounded-2xl bg-[var(--bg-surface-subtle)] p-3"
            >
              <span
                className="night-media-filter mt-1 h-8 w-2.5 shrink-0 rounded-full"
                style={{ background: layer.swatchHex }}
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                    {layer.colorName}
                  </h3>
                  <span className="mono-num text-[11px] text-[var(--text-muted)]">
                    {layer.altitude}
                  </span>
                </div>
                <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {layer.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4 Illustrated Aurora Shapes Gallery */}
      <section aria-label="Visual aurora shapes gallery" className="surface-card p-5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.11em] text-[var(--text-muted)]">
              Shape Spotter
            </h2>
            <p className="mt-1 text-base font-semibold text-[var(--text-primary)]">
              4 shapes you&apos;ll see in Abisko
            </p>
          </div>
          <Sparkles className="h-5 w-5 shrink-0 text-[var(--text-muted)]" />
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {AURORA_SHAPES.map((shape) => (
            <div
              key={shape.name}
              className="rounded-2xl bg-[var(--bg-surface-subtle)] p-3 border border-[var(--border-subtle)]"
            >
              <AuroraShapePicture name={shape.name} />
              <div className="mt-2.5 flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                  {shape.name}
                </h3>
                <span className="rounded-full bg-[var(--bg-surface-elevated)] px-2 py-0.5 text-[10px] font-semibold text-[var(--text-secondary)]">
                  {shape.tag}
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                {shape.detail}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
