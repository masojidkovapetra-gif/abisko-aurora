
import { Sparkles, MapPin, Camera, Telescope } from "lucide-react";
import type { TabId } from "@/lib/types";

interface BottomNavProps {
  activeTab: TabId;
  onChangeTab: (tab: TabId) => void;
}

const NAV_ITEMS: {
  id: TabId;
  label: string;
  icon: typeof Sparkles;
}[] = [
  { id: "now", label: "Now", icon: Sparkles },
  { id: "spots", label: "Spots", icon: MapPin },
  { id: "camera", label: "Camera", icon: Camera },
  { id: "sky", label: "Sky", icon: Telescope },
];

export function BottomNav({ activeTab, onChangeTab }: BottomNavProps) {
  return (
    <nav
      aria-label="Primary navigation"
      className="fixed inset-x-0 bottom-0 z-40 px-4 pb-[max(0.85rem,env(safe-area-inset-bottom))] pt-2 pointer-events-none"
    >
      <div className="mx-auto max-w-md pointer-events-auto">
        <div className="glass-bar grid grid-cols-4 gap-1 rounded-[24px] p-1.5">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                id={`nav-tab-${id}`}
                type="button"
                onClick={() => onChangeTab(id)}
                aria-current={active ? "page" : undefined}
                className="flex min-h-[54px] flex-col items-center justify-center gap-1 rounded-[18px] px-2 py-1.5 transition-all active:scale-[0.96]"
                style={{
                  background: active ? "var(--bg-surface-elevated)" : "transparent",
                  color: active ? "var(--text-primary)" : "var(--text-muted)",
                }}
              >
                <Icon
                  className="h-5 w-5"
                  strokeWidth={active ? 2.2 : 1.75}
                />
                <span className="text-[11px] font-semibold tracking-wide">
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
