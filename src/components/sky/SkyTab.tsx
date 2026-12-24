
import { useState } from "react";
import type { AstronomyData } from "@/lib/types";
import { TonightView } from "./TonightView";
import { AuroraGuide } from "./AuroraGuide";
import { BlueHoleView } from "./BlueHoleView";

type SkySubTab = "tonight" | "aurora" | "blue-hole";

interface SkyTabProps {
  astronomy: AstronomyData;
}

const SUB_TABS: { id: SkySubTab; label: string }[] = [
  { id: "tonight", label: "Tonight" },
  { id: "aurora", label: "Aurora Guide" },
  { id: "blue-hole", label: "Blue Hole" },
];

export function SkyTab({ astronomy }: SkyTabProps) {
  const [subTab, setSubTab] = useState<SkySubTab>("tonight");

  return (
    <div className="space-y-4">
      <div className="px-1">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
          Sky Guide
        </h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Read warm indoors — works completely offline.
        </p>
      </div>

      {/* Sub-tab Segmented Control */}
      <div
        role="tablist"
        aria-label="Sky guide sections"
        className="surface-card grid grid-cols-3 gap-1.5 p-1.5"
      >
        {SUB_TABS.map((tab) => {
          const active = subTab === tab.id;
          return (
            <button
              key={tab.id}
              id={`sky-subtab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSubTab(tab.id)}
              className="min-h-12 rounded-2xl px-2 text-xs font-semibold transition-all active:scale-[0.97]"
              style={{
                background: active
                  ? "var(--bg-surface-elevated)"
                  : "transparent",
                color: active ? "var(--text-primary)" : "var(--text-muted)",
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {subTab === "tonight" && <TonightView astronomy={astronomy} />}
      {subTab === "aurora" && <AuroraGuide />}
      {subTab === "blue-hole" && <BlueHoleView />}
    </div>
  );
}
