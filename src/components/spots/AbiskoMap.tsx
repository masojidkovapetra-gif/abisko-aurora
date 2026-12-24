
import type { AuroraSpot } from "@/lib/types";
import { SPOT_POSITIONS } from "@/data/spots";

interface AbiskoMapProps {
  allSpots: AuroraSpot[];
  visibleSpotIds: Set<string>;
  selectedSpotId: string;
  onSelectSpot: (id: string) => void;
}

export function AbiskoMap({
  allSpots,
  visibleSpotIds,
  selectedSpotId,
  onSelectSpot,
}: AbiskoMapProps) {
  const selectedSpot = allSpots.find((s) => s.id === selectedSpotId);

  return (
    <section
      aria-label="Interactive map of Abisko aurora viewpoints"
      className="surface-card overflow-hidden"
    >
      <div className="flex items-center justify-between px-4 pt-4 pb-2">
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.11em] text-[var(--text-muted)]">
            Abisko Valley Map
          </h2>
          <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
            Tap any pin to jump to walking notes · Works offline
          </p>
        </div>
        <span className="mono-num rounded-full bg-[var(--bg-surface-elevated)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)]">
          N ↑
        </span>
      </div>

      <div className="relative px-2 pb-2">
        <svg
          viewBox="0 0 640 360"
          className="h-auto w-full rounded-2xl border border-[var(--border-subtle)]"
          role="img"
          aria-label="Map of Abisko Turiststation, Abisko Östra, Lake Torneträsk, E10 highway, railway, Lapporten, and 8 viewing spots"
        >
          <defs>
            <linearGradient id="lakeDepthGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--map-water-deep)" />
              <stop offset="100%" stopColor="var(--map-water)" />
            </linearGradient>
            <linearGradient id="northGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--accent-go)" stopOpacity="0.16" />
              <stop offset="100%" stopColor="var(--accent-go)" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Land base */}
          <rect width="640" height="360" fill="var(--map-land)" />

          {/* Subtle topographic elevation contours */}
          <path
            d="M 0 280 Q 110 260, 210 295 T 430 300 T 640 265"
            fill="none"
            stroke="var(--map-contour)"
            strokeWidth="1.2"
          />
          <path
            d="M 0 322 Q 160 302, 290 330 T 520 318 T 640 296"
            fill="none"
            stroke="var(--map-contour)"
            strokeWidth="1.2"
          />
          <path
            d="M 270 240 Q 345 225, 410 245 T 570 250"
            fill="none"
            stroke="var(--map-contour)"
            strokeWidth="1"
            strokeDasharray="4 4"
          />

          {/* Lake Torneträsk (North) */}
          <path
            d="M 0 0 L 640 0 L 640 128 C 585 138, 520 132, 470 126 C 415 119, 360 110, 305 104 C 245 97, 195 104, 145 116 C 95 128, 45 124, 0 112 Z"
            fill="url(#lakeDepthGrad)"
          />
          <rect x="0" y="0" width="640" height="44" fill="url(#northGlow)" />
          <path
            d="M 0 112 C 45 124, 95 128, 145 116 C 195 104, 245 97, 305 104 C 360 110, 415 119, 470 126 C 520 132, 585 138, 640 128"
            fill="none"
            stroke="var(--border-strong)"
            strokeWidth="1.2"
          />

          {/* Abiskojåkka River / Canyon (West side entering Torneträsk) */}
          <path
            d="M 102 360 C 98 310, 92 268, 96 225 C 100 185, 114 152, 134 118"
            fill="none"
            stroke="var(--map-water)"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M 102 360 C 98 310, 92 268, 96 225 C 100 185, 114 152, 134 118"
            fill="none"
            stroke="var(--accent-sky)"
            strokeOpacity="0.22"
            strokeWidth="2"
          />

          {/* Malmbanan Railway */}
          <path
            d="M 0 188 C 105 178, 225 186, 335 198 C 445 210, 540 218, 640 232"
            fill="none"
            stroke="var(--map-rail)"
            strokeWidth="2.5"
          />
          <path
            d="M 0 188 C 105 178, 225 186, 335 198 C 445 210, 540 218, 640 232"
            fill="none"
            stroke="var(--bg-canvas)"
            strokeWidth="1.2"
            strokeDasharray="5 6"
          />

          {/* E10 Highway */}
          <path
            d="M 0 176 C 110 166, 228 174, 340 186 C 450 198, 545 206, 640 220"
            fill="none"
            stroke="var(--map-road)"
            strokeWidth="3.2"
          />

          {/* Lapporten Mountain Silhouette (Southeast) */}
          <path
            d="M 488 358 L 534 300 Q 548 286, 560 304 Q 576 326, 594 302 Q 608 284, 624 302 L 640 326 L 640 358 Z"
            fill="var(--map-mountain)"
            stroke="var(--border-subtle)"
            strokeWidth="1.2"
          />

          {/* Settlement zones (subtle reference dots) */}
          <rect
            x="148"
            y="206"
            width="42"
            height="28"
            rx="7"
            fill="var(--bg-surface-subtle)"
            stroke="var(--border-subtle)"
            strokeWidth="1"
          />
          <rect
            x="412"
            y="222"
            width="66"
            height="32"
            rx="8"
            fill="var(--bg-surface-subtle)"
            stroke="var(--border-subtle)"
            strokeWidth="1"
          />

          {/* Geographic Labels */}
          <text
            x="320"
            y="54"
            textAnchor="middle"
            fill="var(--text-secondary)"
            fontSize="13"
            fontWeight="600"
            letterSpacing="0.18em"
          >
            LAKE TORNETRÄSK
          </text>
          <text
            x="320"
            y="72"
            textAnchor="middle"
            fill="var(--text-muted)"
            fontSize="10"
            fontFamily="var(--font-mono)"
          >
            NORTH HORIZON · CLEAR VIEW
          </text>

          <text
            x="156"
            y="296"
            textAnchor="middle"
            fill="var(--text-secondary)"
            fontSize="11"
            fontWeight="600"
          >
            Abisko Turiststation
          </text>
          <text
            x="156"
            y="310"
            textAnchor="middle"
            fill="var(--text-muted)"
            fontSize="9.5"
          >
            STF · Kungsleden
          </text>

          <text
            x="445"
            y="296"
            textAnchor="middle"
            fill="var(--text-secondary)"
            fontSize="11"
            fontWeight="600"
          >
            Abisko Östra
          </text>
          <text
            x="445"
            y="310"
            textAnchor="middle"
            fill="var(--text-muted)"
            fontSize="9.5"
          >
            Village &amp; Train
          </text>

          <text
            x="574"
            y="344"
            textAnchor="middle"
            fill="var(--text-secondary)"
            fontSize="10.5"
            fontWeight="600"
          >
            Lapporten (SE)
          </text>

          {/* E10 & Railway badges */}
          <g transform="translate(306, 166)">
            <rect
              x="0"
              y="0"
              width="32"
              height="16"
              rx="5"
              fill="var(--bg-surface-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1"
            />
            <text
              x="16"
              y="11.5"
              textAnchor="middle"
              fill="var(--text-primary)"
              fontSize="9.5"
              fontWeight="700"
              fontFamily="var(--font-mono)"
            >
              E10
            </text>
          </g>
          <text
            x="322"
            y="211"
            textAnchor="middle"
            fill="var(--text-muted)"
            fontSize="9"
            fontFamily="var(--font-mono)"
          >
            RAILWAY
          </text>

          {/* Clickable Viewpoint Pins */}
          {allSpots.map((spot) => {
            const pos = SPOT_POSITIONS[spot.id];
            if (!pos) return null;
            const isSelected = spot.id === selectedSpotId;
            const isVisible = visibleSpotIds.has(spot.id);

            return (
              <g
                key={spot.id}
                transform={`translate(${pos.x}, ${pos.y})`}
                onClick={() => onSelectSpot(spot.id)}
                role="button"
                tabIndex={0}
                aria-label={`Select ${spot.name} (${spot.walkMinutes} min walk)`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelectSpot(spot.id);
                  }
                }}
                style={{
                  cursor: "pointer",
                  opacity: isVisible || isSelected ? 1 : 0.28,
                  transition: "opacity 160ms ease",
                }}
              >
                {/* Generous invisible hit zone for gloved thumbs */}
                <circle r="22" fill="transparent" />

                {isSelected && (
                  <circle
                    r="18"
                    fill="var(--map-pin-active)"
                    fillOpacity="0.22"
                  />
                )}
                <circle
                  r={isSelected ? "12" : "9.5"}
                  fill={isSelected ? "var(--map-pin-active)" : "var(--map-pin)"}
                  stroke="var(--bg-canvas)"
                  strokeWidth="2.2"
                />
                <text
                  x="0"
                  y="3.5"
                  textAnchor="middle"
                  fill="var(--map-pin-text)"
                  fontSize={isSelected ? "10.5" : "9.5"}
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  pointerEvents="none"
                >
                  {pos.num}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Synced selected spot readout strip */}
      {selectedSpot && (
        <div className="flex items-center justify-between gap-3 border-t border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)] px-4 py-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span
                className="mono-num inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold"
                style={{
                  background: "var(--map-pin-active)",
                  color: "var(--map-pin-text)",
                }}
              >
                {SPOT_POSITIONS[selectedSpot.id]?.num}
              </span>
              <span className="truncate text-sm font-semibold text-[var(--text-primary)]">
                {selectedSpot.name}
              </span>
            </div>
            <p className="mt-0.5 truncate text-xs text-[var(--text-secondary)]">
              {selectedSpot.area} · {selectedSpot.walkMinutes} min walk ·{" "}
              {selectedSpot.lightPollution} light pollution
            </p>
          </div>
          <a
            href={`https://maps.google.com/?q=${selectedSpot.coordinates.lat},${selectedSpot.coordinates.lng}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mono-num shrink-0 rounded-xl bg-[var(--bg-surface-elevated)] px-3 py-2 text-[11px] font-semibold text-[var(--text-primary)] transition-colors hover:opacity-90"
          >
            GPS ↗
          </a>
        </div>
      )}
    </section>
  );
}
