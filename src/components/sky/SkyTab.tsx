import { useState } from "react";
import { MoonStar, Sparkles, CloudSun } from "lucide-react";
import type { AstronomyData, WeatherSnapshot } from "@/lib/types";
import { TonightView } from "./TonightView";
import { AuroraGuide } from "./AuroraGuide";
import { BlueHoleView } from "./BlueHoleView";

type SkySubTab = "tonight" | "aurora" | "blue-hole";

interface SkyTabProps {
  astronomy: AstronomyData;
  weather: WeatherSnapshot;
}

const SUB_TABS: {
  id: SkySubTab;
  label: string;
  icon: typeof MoonStar;
}[] = [
  { id: "tonight", label: "Tonight", icon: MoonStar },
  { id: "aurora", label: "Aurora", icon: Sparkles },
  { id: "blue-hole", label: "Blue Hole", icon: CloudSun },
];

export function SkyTab({ astronomy, weather }: SkyTabProps) {
  const [subTab, setSubTab] = useState<SkySubTab>("tonight");

  return (
    <div className="space-y-4">
      <div className="px-1">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
          Night Sky Guide
        </h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Visual star maps, aurora colors &amp; Abisko&apos;s clear-sky secret.
        </p>
      </div>

      {/* Visual Icon Sub-tab Switcher */}
      <div
        role="tablist"
        aria-label="Sky guide sections"
        className="surface-card grid grid-cols-3 gap-1.5 p-1.5"
      >
        {SUB_TABS.map(({ id, label, icon: Icon }) => {
          const active = subTab === id;
          return (
            <button
              key={id}
              id={`sky-subtab-${id}`}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSubTab(id)}
              className="flex min-h-12 items-center justify-center gap-1.5 rounded-2xl px-2 text-xs font-semibold transition-all active:scale-[0.97]"
              style={{
                background: active
                  ? "var(--bg-surface-elevated)"
                  : "transparent",
                color: active ? "var(--text-primary)" : "var(--text-muted)",
              }}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {subTab === "tonight" && <TonightView astronomy={astronomy} />}
      {subTab === "aurora" && <AuroraGuide />}
      {subTab === "blue-hole" && <BlueHoleView weather={weather} />}
    </div>
  );
}
