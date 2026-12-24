
import { BLUE_HOLE_STEPS } from "@/data/skyContent";

export function BlueHoleView() {
  return (
    <div className="space-y-4">
      <section
        aria-label="Abisko Blue Hole rain shadow visual explainer"
        className="surface-card overflow-hidden p-5"
      >
        <h2 className="text-xs font-semibold uppercase tracking-[0.11em] text-[var(--text-muted)]">
          Local Microclimate
        </h2>
        <p className="mt-1 text-lg font-semibold text-[var(--text-primary)]">
          Why Abisko Has the &ldquo;Blue Hole&rdquo;
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
          Abisko receives some of the lowest precipitation in Sweden (~300 mm a
          year), creating a famous pocket of clear sky over Lake Torneträsk even
          when Kiruna and Narvik are socked in with clouds.
        </p>

        {/* Cross-section Rain Shadow SVG Diagram */}
        <div className="mt-4 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2">
          <svg
            viewBox="0 0 600 280"
            className="h-auto w-full"
            role="img"
            aria-label="Cross-section diagram showing moist Atlantic air rising over Norwegian mountains, dumping snow at Riksgränsen, and descending dry to create clear skies over Abisko and Lake Torneträsk"
          >
            {/* Clear Blue Hole Sky Wash on the right */}
            <rect
              x="315"
              y="0"
              width="285"
              height="215"
              fill="var(--accent-sky)"
              fillOpacity="0.08"
            />

            {/* Stars + Aurora ribbon inside the Blue Hole */}
            {[365, 415, 468, 522, 560].map((x, idx) => (
              <circle
                key={x}
                cx={x}
                cy={28 + (idx % 3) * 16}
                r="1.6"
                fill="var(--text-primary)"
                fillOpacity="0.75"
              />
            ))}
            <path
              d="M 355 82 Q 430 56, 515 74 T 588 58"
              fill="none"
              stroke="var(--accent-go)"
              strokeWidth="4"
              strokeOpacity="0.65"
              strokeLinecap="round"
            />
            <text
              x="462"
              y="42"
              textAnchor="middle"
              fill="var(--accent-go)"
              fontSize="11"
              fontWeight="700"
              letterSpacing="0.08em"
            >
              CLEAR &ldquo;BLUE HOLE&rdquo;
            </text>

            {/* Thick Clouds piled on West Slope */}
            <g fill="var(--text-secondary)" fillOpacity="0.34">
              <ellipse cx="75" cy="96" rx="48" ry="22" />
              <ellipse cx="135" cy="84" rx="56" ry="26" />
              <ellipse cx="205" cy="76" rx="58" ry="28" />
              <ellipse cx="268" cy="82" rx="42" ry="20" />
            </g>

            {/* Snowflakes falling on Western / Riksgränsen side */}
            <g
              stroke="var(--text-secondary)"
              strokeWidth="1.5"
              strokeDasharray="3 5"
              strokeOpacity="0.55"
            >
              <line x1="158" y1="112" x2="148" y2="164" />
              <line x1="186" y1="106" x2="176" y2="152" />
              <line x1="214" y1="106" x2="204" y2="142" />
            </g>

            {/* Airflow arrow rising and descending */}
            <path
              d="M 24 138 C 95 134, 150 96, 226 62 C 280 42, 332 94, 405 148"
              fill="none"
              stroke="var(--accent-sky)"
              strokeWidth="2.2"
              strokeDasharray="6 4"
            />
            <polygon
              points="410,152 397,149 404,139"
              fill="var(--accent-sky)"
            />

            {/* Mountain Profile: Coast -> Scandes Peaks -> Abisko Valley -> Torneträsk */}
            <path
              d="M 0 218 L 76 218 L 156 172 L 222 104 L 266 118 L 326 168 L 388 214 L 468 218 L 600 218 L 600 280 L 0 280 Z"
              fill="var(--map-mountain)"
              stroke="var(--border-strong)"
              strokeWidth="1.4"
            />

            {/* Lake Torneträsk surface basin */}
            <rect
              x="440"
              y="214"
              width="145"
              height="10"
              rx="4"
              fill="var(--map-water)"
              stroke="var(--accent-sky)"
              strokeOpacity="0.45"
              strokeWidth="1"
            />

            {/* Labels */}
            <text
              x="62"
              y="246"
              textAnchor="middle"
              fill="var(--text-muted)"
              fontSize="10"
              fontFamily="var(--font-mono)"
            >
              WEST (NARVIK)
            </text>
            <text
              x="224"
              y="246"
              textAnchor="middle"
              fill="var(--text-secondary)"
              fontSize="10"
              fontWeight="600"
            >
              Scandes Peaks
            </text>
            <text
              x="224"
              y="260"
              textAnchor="middle"
              fill="var(--text-muted)"
              fontSize="9"
            >
              Heavy Snowfall
            </text>

            <text
              x="388"
              y="246"
              textAnchor="middle"
              fill="var(--text-primary)"
              fontSize="10.5"
              fontWeight="700"
            >
              Abisko
            </text>
            <text
              x="388"
              y="260"
              textAnchor="middle"
              fill="var(--text-muted)"
              fontSize="9"
            >
              Rain Shadow
            </text>

            <text
              x="512"
              y="246"
              textAnchor="middle"
              fill="var(--text-secondary)"
              fontSize="10"
              fontWeight="600"
            >
              Torneträsk
            </text>
            <text
              x="512"
              y="260"
              textAnchor="middle"
              fill="var(--text-muted)"
              fontSize="9"
            >
              70 km open lake
            </text>

            <text
              x="88"
              y="56"
              textAnchor="middle"
              fill="var(--text-secondary)"
              fontSize="10"
            >
              Moist Atlantic Wind →
            </text>
            <text
              x="360"
              y="112"
              textAnchor="start"
              fill="var(--accent-sky)"
              fontSize="10"
              fontWeight="600"
            >
              Dry sinking air
            </text>
          </svg>
        </div>

        {/* 3-Step Breakdown */}
        <div className="mt-4 space-y-2.5">
          {BLUE_HOLE_STEPS.map((item) => (
            <div
              key={item.step}
              className="flex items-start gap-3 rounded-2xl bg-[var(--bg-surface-subtle)] p-3.5"
            >
              <span className="mono-num flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--bg-surface-elevated)] text-xs font-bold text-[var(--text-primary)]">
                {item.step}
              </span>
              <div>
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-2xl bg-[var(--bg-surface-subtle)] p-3.5 text-xs leading-relaxed text-[var(--text-secondary)]">
          <span className="font-semibold text-[var(--text-primary)]">
            When the Blue Hole pauses:{" "}
          </span>
          It relies on westerly winds. When wind shifts to the east (from inland
          Sweden / Kiruna), clouds can pool against the mountains above Abisko
          instead — check the wind direction &amp; Low Cloud layer on the Now tab.
        </div>
      </section>
    </div>
  );
}
