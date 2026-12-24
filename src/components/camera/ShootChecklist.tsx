
import { useSyncExternalStore, useCallback } from "react";
import { Check, RotateCcw } from "lucide-react";
import { PRE_SHOOT_CHECKLIST } from "@/data/cameraGuides";

const STORAGE_KEY = "abisko-aurora-shoot-checklist-v1";
const CHECKLIST_EVENT = "abisko-checklist-change";
const EMPTY_JSON = "{}";

function subscribeChecklist(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CHECKLIST_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CHECKLIST_EVENT, callback);
  };
}

function getChecklistSnapshot(): string {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? EMPTY_JSON;
  } catch {
    return EMPTY_JSON;
  }
}

export function ShootChecklist() {
  const raw = useSyncExternalStore(
    subscribeChecklist,
    getChecklistSnapshot,
    () => EMPTY_JSON
  );

  let checked: Record<string, boolean> = {};
  try {
    checked = JSON.parse(raw) as Record<string, boolean>;
  } catch {
    checked = {};
  }

  const toggleItem = useCallback((id: string) => {
    let current: Record<string, boolean> = {};
    try {
      current = JSON.parse(getChecklistSnapshot()) as Record<string, boolean>;
    } catch {
      current = {};
    }
    const next = { ...current, [id]: !current[id] };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
    window.dispatchEvent(new Event(CHECKLIST_EVENT));
  }, []);

  const resetAll = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    window.dispatchEvent(new Event(CHECKLIST_EVENT));
  }, []);

  const completedCount = PRE_SHOOT_CHECKLIST.filter((i) => checked[i.id]).length;
  const allDone = completedCount === PRE_SHOOT_CHECKLIST.length;

  return (
    <section aria-label="Pre-shoot camera checklist" className="surface-card p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.11em] text-[var(--text-muted)]">
            Step 4 · Quick Check Before Shooting
          </h2>
          <p className="mt-1 text-base font-semibold text-[var(--text-primary)]">
            {allDone
              ? "All set — take your photo!"
              : `${completedCount} of ${PRE_SHOOT_CHECKLIST.length} ready`}
          </p>
        </div>

        {completedCount > 0 && (
          <button
            id="checklist-reset-btn"
            type="button"
            onClick={resetAll}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-[var(--bg-surface-subtle)] px-3 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        )}
      </div>

      {/* Progress bar */}
      <div className="mt-3.5 h-2 w-full overflow-hidden rounded-full bg-[var(--bg-surface-subtle)]">
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{
            width: `${(completedCount / PRE_SHOOT_CHECKLIST.length) * 100}%`,
            background: "var(--accent-go)",
          }}
        />
      </div>

      <div className="mt-4 space-y-2">
        {PRE_SHOOT_CHECKLIST.map((item) => {
          const isChecked = Boolean(checked[item.id]);
          return (
            <button
              key={item.id}
              id={`checklist-item-${item.id}`}
              type="button"
              role="checkbox"
              aria-checked={isChecked}
              onClick={() => toggleItem(item.id)}
              className="flex min-h-14 w-full items-start gap-3 rounded-2xl p-3.5 text-left transition-all active:scale-[0.99]"
              style={{
                background: isChecked
                  ? "var(--accent-go-soft)"
                  : "var(--bg-surface-subtle)",
              }}
            >
              <span
                className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border transition-colors"
                style={{
                  background: isChecked ? "var(--accent-go)" : "transparent",
                  borderColor: isChecked
                    ? "var(--accent-go)"
                    : "var(--border-strong)",
                  color: "var(--bg-canvas)",
                }}
              >
                {isChecked && <Check className="h-4 w-4" strokeWidth={2.8} />}
              </span>
              <div className="min-w-0 flex-1">
                <div
                  className={`text-sm font-semibold ${
                    isChecked ? "line-through opacity-80" : ""
                  } text-[var(--text-primary)]`}
                >
                  {item.label}
                </div>
                <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {item.detail}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
