
import { Smartphone, Camera } from "lucide-react";
import type { DeviceId } from "@/data/cameraGuides";

interface DeviceSwitcherProps {
  device: DeviceId;
  onChangeDevice: (device: DeviceId) => void;
}

const DEVICE_TABS: { id: DeviceId; label: string }[] = [
  { id: "iphone", label: "iPhone" },
  { id: "android", label: "Android" },
  { id: "camera", label: "DSLR / Pro" },
];

const SIMPLE_STEPS: Record<
  DeviceId,
  {
    heading: string;
    subtitle: string;
    callouts: { num: string; title: string; detail: string }[];
    tip: string;
  }
> = {
  iphone: {
    heading: "Where to Tap on iPhone",
    subtitle: "iPhone 12–16 / Pro",
    callouts: [
      {
        num: "1",
        title: "Turn Flash & Live Photos OFF",
        detail: "Tap the lightning bolt (top-left) so it has a slash through it.",
      },
      {
        num: "2",
        title: "Tap Night Mode Moon → Slide to Max",
        detail: "Slide all the way right (3–10s handheld, or 30s on a tripod).",
      },
      {
        num: "3",
        title: "Tap a Bright Star, Slide Sun Down",
        detail: "Nudge brightness slightly down so the sky stays deep dark.",
      },
      {
        num: "4",
        title: "Stay on 1x Lens + 3s Timer",
        detail: "Use 1x for brightest light. Tap top arrow (^) to pick 3s timer.",
      },
    ],
    tip: "Hold your elbows tight against your body or rest your phone on a railing while the countdown finishes.",
  },
  android: {
    heading: "Where to Tap on Android",
    subtitle: "Pixel / Samsung Galaxy / OnePlus",
    callouts: [
      {
        num: "1",
        title: "Open Night Mode (or Pro Mode)",
        detail: "Night Sight / Night Mode works automatically with Flash OFF.",
      },
      {
        num: "2",
        title: "In Pro Mode: Set Focus to ∞ (Mountain)",
        detail: "Manual Infinity keeps stars and green curtains sharp.",
      },
      {
        num: "3",
        title: "Set Shutter 4–6s & ISO 1600",
        detail: "Use 2s if the lights are dancing fast; 8s if very faint.",
      },
      {
        num: "4",
        title: "Use 1x Main Lens + 3s Timer",
        detail: "Rest phone steady on a tripod, fence, or snowbank.",
      },
    ],
    tip: "On Google Pixel, stop 4-minute Astrophotography early (around 10–15s) so moving aurora doesn't blur.",
  },
  camera: {
    heading: "Quick Camera Dial Settings",
    subtitle: "Mirrorless / DSLR on Tripod",
    callouts: [
      {
        num: "1",
        title: "Aperture: Widest Open (f/1.4 – f/2.8)",
        detail: "Lets the maximum amount of starlight and aurora in.",
      },
      {
        num: "2",
        title: "Shutter: 2–6 sec · ISO 1600–3200",
        detail: "Shorter (1–2s) for fast storms, longer (8s) for quiet arcs.",
      },
      {
        num: "3",
        title: "Manual Focus on a Bright Star",
        detail: "Zoom Live View 10x on a star, twist until tiny & sharp, then tape ring.",
      },
      {
        num: "4",
        title: "Shoot RAW · Turn Stabilization OFF",
        detail: "Set White Balance to 3800K and use a 2-second self-timer.",
      },
    ],
    tip: "Put your cold camera inside a sealed zip-lock bag before walking indoors so moisture doesn't fog the lens.",
  },
};

function DeviceScreenMockup({ device }: { device: DeviceId }) {
  if (device === "camera") {
    return (
      <div className="night-media-filter rounded-2xl border border-[var(--border-subtle)] bg-[#080f18] p-3">
        <svg
          viewBox="0 0 360 155"
          className="h-auto w-full"
          role="img"
          aria-label="Camera LCD quick settings diagram showing f/1.8 aperture, 4 second shutter, ISO 1600, and Manual Focus infinity"
        >
          {/* Camera body outline */}
          <rect
            x="16"
            y="14"
            width="328"
            height="128"
            rx="18"
            fill="#101a27"
            stroke="#2a3b52"
            strokeWidth="2"
          />
          {/* LCD Display */}
          <rect
            x="32"
            y="28"
            width="296"
            height="100"
            rx="12"
            fill="#060c14"
            stroke="#1e2d40"
            strokeWidth="1.5"
          />
          {/* 4 Big Setting Tiles inside LCD */}
          <g>
            <rect x="44" y="42" width="62" height="72" rx="10" fill="#111d2c" />
            <circle cx="56" cy="54" r="8" fill="#3ce6a8" />
            <text x="56" y="58" textAnchor="middle" fill="#051018" fontSize="10" fontWeight="700">1</text>
            <text x="75" y="84" textAnchor="middle" fill="#f4f7fb" fontSize="15" fontWeight="700" fontFamily="monospace">f/2.0</text>
            <text x="75" y="102" textAnchor="middle" fill="#8ea1b8" fontSize="9.5">Widest</text>
          </g>
          <g>
            <rect x="114" y="42" width="62" height="72" rx="10" fill="#111d2c" />
            <circle cx="126" cy="54" r="8" fill="#38bdf8" />
            <text x="126" y="58" textAnchor="middle" fill="#051018" fontSize="10" fontWeight="700">2</text>
            <text x="145" y="84" textAnchor="middle" fill="#3ce6a8" fontSize="15" fontWeight="700" fontFamily="monospace">4 sec</text>
            <text x="145" y="102" textAnchor="middle" fill="#8ea1b8" fontSize="9.5">Shutter</text>
          </g>
          <g>
            <rect x="184" y="42" width="62" height="72" rx="10" fill="#111d2c" />
            <circle cx="196" cy="54" r="8" fill="#fbbf24" />
            <text x="196" y="58" textAnchor="middle" fill="#051018" fontSize="10" fontWeight="700">3</text>
            <text x="215" y="84" textAnchor="middle" fill="#f4f7fb" fontSize="14" fontWeight="700" fontFamily="monospace">1600</text>
            <text x="215" y="102" textAnchor="middle" fill="#8ea1b8" fontSize="9.5">ISO</text>
          </g>
          <g>
            <rect x="254" y="42" width="62" height="72" rx="10" fill="#111d2c" />
            <circle cx="266" cy="54" r="8" fill="#a78bfa" />
            <text x="266" y="58" textAnchor="middle" fill="#051018" fontSize="10" fontWeight="700">4</text>
            <text x="285" y="84" textAnchor="middle" fill="#f4f7fb" fontSize="16" fontWeight="700" fontFamily="monospace">MF ∞</text>
            <text x="285" y="102" textAnchor="middle" fill="#8ea1b8" fontSize="9.5">RAW·2s</text>
          </g>
        </svg>
      </div>
    );
  }

  const isIphone = device === "iphone";

  return (
    <div className="night-media-filter rounded-2xl border border-[var(--border-subtle)] bg-[#080f18] p-3">
      <svg
        viewBox="0 0 360 198"
        className="h-auto w-full"
        role="img"
        aria-label={
          isIphone
            ? "Illustrated iPhone camera screen showing numbered taps for Flash Off, Night Mode Max, Focus and Sun slider, and 1x lens"
            : "Illustrated Android camera screen showing numbered taps for Night or Pro mode, Manual Focus infinity, ISO and Shutter, and 1x lens"
        }
      >
        {/* Phone Frame */}
        <rect
          x="76"
          y="8"
          width="208"
          height="182"
          rx="22"
          fill="#0a131f"
          stroke="#31445c"
          strokeWidth="2"
        />

        {/* Top Camera Controls Bar */}
        <rect x="86" y="18" width="188" height="28" rx="10" fill="#111d2c" />
        {/* Icon 1: Flash OFF */}
        <circle cx="106" cy="32" r="10" fill="#2a161c" stroke="#fb7185" strokeWidth="1.2" />
        <text x="106" y="36" textAnchor="middle" fill="#fb7185" fontSize="10" fontWeight="700">⚡</text>
        <line x1="99" y1="25" x2="113" y2="39" stroke="#fb7185" strokeWidth="1.8" />
        {/* Callout 1 */}
        <circle cx="48" cy="32" r="11" fill="#fb7185" />
        <text x="48" y="36" textAnchor="middle" fill="#051018" fontSize="11" fontWeight="700">1</text>
        <line x1="59" y1="32" x2="94" y2="32" stroke="#fb7185" strokeWidth="1.5" strokeDasharray="3 3" />

        {/* Icon 2: Night Mode Moon / Pro */}
        <rect x="132" y="22" width="60" height="20" rx="10" fill="#2b2410" stroke="#fbbf24" strokeWidth="1.2" />
        <text x="162" y="35.5" textAnchor="middle" fill="#fbbf24" fontSize="10" fontWeight="700">
          {isIphone ? "☾ Max" : "PRO · ∞"}
        </text>
        {/* Callout 2 */}
        <circle cx="312" cy="32" r="11" fill="#fbbf24" />
        <text x="312" y="36" textAnchor="middle" fill="#051018" fontSize="11" fontWeight="700">2</text>
        <line x1="194" y1="32" x2="300" y2="32" stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="3 3" />

        {/* 3s Timer badge top right */}
        <rect x="228" y="22" width="38" height="20" rx="10" fill="#142838" />
        <text x="247" y="35.5" textAnchor="middle" fill="#38bdf8" fontSize="9.5" fontWeight="700">3s</text>

        {/* Viewfinder Aurora Scene */}
        <rect x="86" y="52" width="188" height="90" rx="10" fill="#06111c" />
        <path
          d="M 86 112 C 130 92, 175 114, 220 88 C 245 76, 262 88, 274 82 L 274 60 C 250 72, 215 62, 175 78 C 135 94, 108 78, 86 92 Z"
          fill="#34d399"
          fillOpacity="0.45"
        />
        <path
          d="M 86 132 L 132 122 Q 168 106, 192 124 Q 222 104, 250 120 L 274 126 L 274 142 L 86 142 Z"
          fill="#0c1824"
        />

        {/* Focus Square + Sun / Exposure Indicator (Callout 3) */}
        <rect
          x="160"
          y="76"
          width="32"
          height="32"
          rx="4"
          fill="none"
          stroke="#fbbf24"
          strokeWidth="1.5"
        />
        <line x1="202" y1="74" x2="202" y2="112" stroke="#fbbf24" strokeWidth="1.3" strokeOpacity="0.6" />
        <circle cx="202" cy="100" r="4.5" fill="#fbbf24" />
        <circle cx="312" cy="96" r="11" fill="#38bdf8" />
        <text x="312" y="100" textAnchor="middle" fill="#051018" fontSize="11" fontWeight="700">3</text>
        <line x1="208" y1="96" x2="300" y2="96" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 3" />

        {/* Bottom Lens Selector & Shutter Bar (Callout 4) */}
        <rect x="148" y="148" width="64" height="20" rx="10" fill="#111d2c" />
        <text x="163" y="161" textAnchor="middle" fill="#6f829b" fontSize="9.5">0.5</text>
        <circle cx="182" cy="158" r="9" fill="#3ce6a8" />
        <text x="182" y="161.5" textAnchor="middle" fill="#051018" fontSize="9.5" fontWeight="700">1x</text>
        <text x="200" y="161" textAnchor="middle" fill="#6f829b" fontSize="9.5">2</text>

        <circle cx="48" cy="158" r="11" fill="#3ce6a8" />
        <text x="48" y="162" textAnchor="middle" fill="#051018" fontSize="11" fontWeight="700">4</text>
        <line x1="59" y1="158" x2="146" y2="158" stroke="#3ce6a8" strokeWidth="1.5" strokeDasharray="3 3" />

        {/* Shutter button */}
        <circle cx="180" cy="179" r="7" fill="#f4f7fb" />
      </svg>
    </div>
  );
}

export function DeviceSwitcher({
  device,
  onChangeDevice,
}: DeviceSwitcherProps) {
  const guide = SIMPLE_STEPS[device];

  return (
    <section aria-label="Device camera settings" className="surface-card p-5">
      <div className="mb-3 text-xs font-semibold uppercase tracking-[0.11em] text-[var(--text-muted)]">
        Step 2 · Pick Your Device
      </div>

      <div
        role="tablist"
        aria-label="Choose your camera device"
        className="grid grid-cols-3 gap-1.5 rounded-2xl bg-[var(--bg-surface-subtle)] p-1.5"
      >
        {DEVICE_TABS.map((item) => {
          const active = device === item.id;
          return (
            <button
              key={item.id}
              id={`device-tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChangeDevice(item.id)}
              className="flex min-h-12 items-center justify-center gap-1.5 rounded-xl px-2 text-xs font-semibold transition-all active:scale-[0.97]"
              style={{
                background: active
                  ? "var(--bg-surface-elevated)"
                  : "transparent",
                color: active ? "var(--text-primary)" : "var(--text-muted)",
              }}
            >
              {item.id === "camera" ? (
                <Camera className="h-3.5 w-3.5 shrink-0" />
              ) : (
                <Smartphone className="h-3.5 w-3.5 shrink-0" />
              )}
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-4">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="text-base font-semibold text-[var(--text-primary)]">
            {guide.heading}
          </h2>
          <span className="text-xs text-[var(--text-muted)]">
            {guide.subtitle}
          </span>
        </div>

        {/* Visual Screen Mockup with Numbered Pins */}
        <div className="mt-3">
          <DeviceScreenMockup device={device} />
        </div>

        {/* Matching Numbered Visual Steps */}
        <div className="mt-4 space-y-2.5">
          {guide.callouts.map((step) => (
            <div
              key={step.num}
              className="flex items-start gap-3 rounded-2xl bg-[var(--bg-surface-subtle)] p-3"
            >
              <span className="mono-num flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--bg-surface-elevated)] text-xs font-bold text-[var(--text-primary)] border border-[var(--border-subtle)]">
                {step.num}
              </span>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-[var(--text-primary)]">
                  {step.title}
                </div>
                <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {step.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3.5 rounded-2xl bg-[var(--bg-surface-subtle)] p-3.5 text-xs leading-relaxed text-[var(--text-secondary)]">
          <strong className="text-[var(--text-primary)]">Quick tip: </strong>
          {guide.tip}
        </div>
      </div>
    </section>
  );
}
