
import { useState } from "react";
import { ZapOff, Timer, Focus, Shield } from "lucide-react";
import type { DeviceId } from "@/data/cameraGuides";
import { DeviceSwitcher } from "./DeviceSwitcher";
import { ShootChecklist } from "./ShootChecklist";
import { ShutterGuide } from "./ShutterGuide";
import { BatteryTips } from "./BatteryTips";

const GOLDEN_RULES = [
  {
    icon: ZapOff,
    title: "Flash OFF",
    note: "Flash ruins night shots & blinds nearby people",
    accent: "var(--accent-stop)",
    soft: "var(--accent-stop-soft)",
  },
  {
    icon: Shield,
    title: "Hold Still",
    note: "Use a mini tripod or lean on a rail or bag",
    accent: "var(--accent-go)",
    soft: "var(--accent-go-soft)",
  },
  {
    icon: Focus,
    title: "Use 1x Lens",
    note: "Main 1x lens captures far more light than 0.5x",
    accent: "var(--accent-sky)",
    soft: "var(--accent-sky-soft)",
  },
  {
    icon: Timer,
    title: "3-Sec Timer",
    note: "Stops your hand from shaking the photo",
    accent: "var(--accent-wait)",
    soft: "var(--accent-wait-soft)",
  },
];

export function CameraTab() {
  const [device, setDevice] = useState<DeviceId>("iphone");

  return (
    <div className="space-y-4">
      <div className="px-1">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
          Easy Photo Guide
        </h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          No camera experience needed — just follow the pictures below.
        </p>
      </div>

      {/* 4 Visual Golden Rules Picture Grid */}
      <section aria-label="4 golden rules for aurora photos" className="surface-card p-5">
        <h2 className="text-xs font-semibold uppercase tracking-[0.11em] text-[var(--text-muted)]">
          Step 1 · The 4 Golden Rules
        </h2>
        <div className="mt-3.5 grid grid-cols-2 gap-2.5">
          {GOLDEN_RULES.map(({ icon: Icon, title, note, accent, soft }) => (
            <div
              key={title}
              className="rounded-2xl bg-[var(--bg-surface-subtle)] p-3.5 border border-[var(--border-subtle)]"
            >
              <span
                className="flex h-10 w-10 items-center justify-center rounded-xl"
                style={{ background: soft, color: accent }}
              >
                <Icon className="h-5 w-5" />
              </span>
              <div className="mt-2.5 text-sm font-semibold text-[var(--text-primary)]">
                {title}
              </div>
              <p className="mt-1 text-xs leading-snug text-[var(--text-secondary)]">
                {note}
              </p>
            </div>
          ))}
        </div>
      </section>

      <DeviceSwitcher device={device} onChangeDevice={setDevice} />

      <ShutterGuide />

      <ShootChecklist />

      <BatteryTips />
    </div>
  );
}
