
import { useState, useRef, useEffect } from "react";
import { Eye, SlidersHorizontal, Check, WifiOff, Radio } from "lucide-react";
import type { DataMode } from "@/lib/types";
import { DEMO_SCENARIO_LIST } from "@/data/demoScenarios";

interface TopBarProps {
  redNightMode: boolean;
  onToggleRedNight: () => void;
  dataMode: DataMode;
  onSelectDataMode: (mode: DataMode) => void;
  localTimeStr: string;
  isOffline: boolean;
}

export function TopBar({
  redNightMode,
  onToggleRedNight,
  dataMode,
  onSelectDataMode,
  localTimeStr,
  isOffline,
}: TopBarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [menuOpen]);

  const isDemo = dataMode !== "live";
  const currentScenario = DEMO_SCENARIO_LIST.find((s) => s.id === dataMode);

  return (
    <header
      className="sticky top-0 z-40 px-4 pt-3 pb-2"
      style={{
        background:
          "linear-gradient(to bottom, var(--bg-canvas) 62%, transparent 100%)",
      }}
    >
      <div className="mx-auto max-w-lg">
        <div className="glass-bar flex items-center justify-between gap-2 rounded-2xl px-3.5 py-2">
          {/* Brand & Coordinates */}
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="truncate text-[15px] font-semibold tracking-tight text-[var(--text-primary)]">
                Abisko Aurora
              </span>
              {isOffline && (
                <span
                  className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium"
                  style={{
                    background: "var(--accent-wait-soft)",
                    color: "var(--accent-wait)",
                  }}
                >
                  <WifiOff className="h-3 w-3" />
                  Offline
                </span>
              )}
              {!isOffline && isDemo && (
                <span
                  className="inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
                  style={{
                    background: "var(--accent-sky-soft)",
                    color: "var(--accent-sky)",
                  }}
                >
                  Demo
                </span>
              )}
            </div>
            <div className="mono-num flex items-center gap-1.5 whitespace-nowrap text-[11px] text-[var(--text-muted)]">
              <span>68.35°N 18.83°E</span>
              <span aria-hidden="true">·</span>
              <span>{localTimeStr} CET</span>
            </div>
          </div>

          {/* Right Controls: Subtle Demo Mode Trigger + Glove-Friendly Red Night Toggle */}
          <div className="flex shrink-0 items-center gap-1.5" ref={menuRef}>
            <div className="relative">
              <button
                id="demo-mode-trigger"
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                aria-expanded={menuOpen}
                aria-label="Switch between live Abisko data and demo scenarios"
                title="Data source & Demo Mode"
                className="flex h-12 items-center gap-1.5 rounded-xl px-2.5 text-xs font-medium transition-colors hover:bg-[var(--bg-surface-subtle)] active:scale-[0.98]"
                style={{
                  color: isDemo
                    ? "var(--accent-sky)"
                    : "var(--text-secondary)",
                }}
              >
                <SlidersHorizontal className="h-4 w-4 shrink-0" />
                <span className="hidden sm:inline">
                  {isDemo ? (currentScenario?.shortLabel ?? "Demo") : "Live"}
                </span>
              </button>

              {menuOpen && (
                <div
                  role="menu"
                  aria-label="Live data and demo scenario presets"
                  className="surface-card absolute right-0 mt-2 w-68 p-2 shadow-2xl"
                  style={{ boxShadow: "var(--shadow-floating)" }}
                >
                  <div className="px-2.5 pt-1.5 pb-2">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      Data Source
                    </p>
                  </div>

                  {/* Live Option */}
                  <button
                    id="demo-scenario-live"
                    type="button"
                    role="menuitemradio"
                    aria-checked={dataMode === "live"}
                    onClick={() => {
                      onSelectDataMode("live");
                      setMenuOpen(false);
                    }}
                    className="flex min-h-12 w-full items-start justify-between gap-2 rounded-xl px-2.5 py-2 text-left transition-colors"
                    style={{
                      background:
                        dataMode === "live"
                          ? "var(--bg-surface-elevated)"
                          : "transparent",
                    }}
                  >
                    <div className="flex items-start gap-2">
                      <Radio
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: "var(--accent-go)" }}
                      />
                      <div>
                        <div className="text-sm font-medium text-[var(--text-primary)]">
                          Live Abisko Feeds
                        </div>
                        <div className="mt-0.5 text-xs leading-snug text-[var(--text-secondary)]">
                          MET Norway clouds &amp; NOAA SWPC solar wind
                        </div>
                      </div>
                    </div>
                    {dataMode === "live" && (
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: "var(--accent-go)" }}
                      />
                    )}
                  </button>

                  <div className="my-2 border-t border-[var(--border-subtle)]" />

                  <div className="px-2.5 pb-1.5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      Demo Mode Preview
                    </p>
                  </div>

                  <div className="space-y-1">
                    {DEMO_SCENARIO_LIST.map((scenario) => {
                      const active = scenario.id === dataMode;
                      return (
                        <button
                          key={scenario.id}
                          id={`demo-scenario-${scenario.id}`}
                          type="button"
                          role="menuitemradio"
                          aria-checked={active}
                          onClick={() => {
                            onSelectDataMode(scenario.id);
                            setMenuOpen(false);
                          }}
                          className="flex min-h-12 w-full items-start justify-between gap-2 rounded-xl px-2.5 py-2 text-left transition-colors"
                          style={{
                            background: active
                              ? "var(--bg-surface-elevated)"
                              : "transparent",
                          }}
                        >
                          <div>
                            <div className="text-sm font-medium text-[var(--text-primary)]">
                              {scenario.name}
                            </div>
                            <div className="mt-0.5 text-xs leading-snug text-[var(--text-secondary)]">
                              {scenario.description}
                            </div>
                          </div>
                          {active && (
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0"
                              style={{ color: "var(--accent-go)" }}
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <button
              id="red-night-toggle"
              type="button"
              onClick={onToggleRedNight}
              aria-pressed={redNightMode}
              aria-label={
                redNightMode
                  ? "Disable Red Night Mode"
                  : "Enable Red Night Mode to protect night vision"
              }
              className="flex h-12 w-[82px] items-center justify-center gap-1.5 rounded-xl px-2.5 text-xs font-semibold transition-all active:scale-[0.97]"
              style={{
                background: redNightMode
                  ? "var(--accent-go-soft)"
                  : "var(--bg-surface-elevated)",
                color: redNightMode
                  ? "var(--text-primary)"
                  : "var(--text-secondary)",
                border: "1px solid var(--border-subtle)",
              }}
            >
              <Eye className="h-4 w-4 shrink-0" />
              <span>{redNightMode ? "Red" : "Night"}</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
