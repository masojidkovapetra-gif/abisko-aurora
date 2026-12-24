
import { useState, useMemo } from "react";
import { Sparkles, ArrowRight } from "lucide-react";
import type { AuroraSnapshot, WeatherSnapshot } from "@/lib/types";
import { ABISKO_SPOTS } from "@/data/spots";
import { AbiskoMap } from "./AbiskoMap";
import { SpotFilters, type SpotFilterValue } from "./SpotFilters";
import { SpotList } from "./SpotList";
import { SafetyNotes } from "./SafetyNotes";

interface SpotsTabProps {
  weather: WeatherSnapshot;
  aurora: AuroraSnapshot;
}

export function SpotsTab({ weather, aurora }: SpotsTabProps) {
  const [filter, setFilter] = useState<SpotFilterValue>("all");
  const [selectedSpotId, setSelectedSpotId] = useState<string>(
    ABISKO_SPOTS[0].id
  );
  const [scrollTrigger, setScrollTrigger] = useState(0);

  // Smart plain-English spot pick based on live temperature, wind, clouds & storm strength
  const recommended = useMemo(() => {
    if (weather.temperatureC <= -15 || aurora.kp >= 5.0) {
      return {
        spot: ABISKO_SPOTS[0], // STF Backyard Knoll
        reason:
          aurora.kp >= 5.0
            ? "Activity is strong overhead — save the long walk and step right onto this 4-minute knoll."
            : `It's ${weather.temperatureC}°C outside — stay 4 minutes from warmth with an open view above the roofs.`,
      };
    }
    if (weather.clouds.low <= 30 && weather.windSpeedMs <= 4.5) {
      return {
        spot: ABISKO_SPOTS[4], // Lake Torneträsk Shore
        reason:
          "Calm winds and clear low skies make tonight ideal for wide northern arcs right on the shoreline.",
      };
    }
    return {
      spot: ABISKO_SPOTS[3], // North Side Tundra Rise
      reason:
        "7-minute walk past the E10 underpass — blocks station glare while keeping you close to shelter.",
    };
  }, [weather, aurora]);

  const counts = useMemo<Record<SpotFilterValue, number>>(
    () => ({
      all: ABISKO_SPOTS.length,
      "small-hills": ABISKO_SPOTS.filter((s) =>
        s.categories.includes("small-hills")
      ).length,
      "under-10-min": ABISKO_SPOTS.filter((s) =>
        s.categories.includes("under-10-min")
      ).length,
      "near-stf": ABISKO_SPOTS.filter((s) => s.categories.includes("near-stf"))
        .length,
      "abisko-ostra": ABISKO_SPOTS.filter((s) =>
        s.categories.includes("abisko-ostra")
      ).length,
    }),
    []
  );

  const filteredSpots = useMemo(() => {
    if (filter === "all") return ABISKO_SPOTS;
    return ABISKO_SPOTS.filter((spot) => spot.categories.includes(filter));
  }, [filter]);

  const visibleSpotIds = useMemo(
    () => new Set(filteredSpots.map((s) => s.id)),
    [filteredSpots]
  );

  const handleChangeFilter = (next: SpotFilterValue) => {
    setFilter(next);
    const nextList =
      next === "all"
        ? ABISKO_SPOTS
        : ABISKO_SPOTS.filter((s) => s.categories.includes(next));
    if (nextList.length > 0 && !nextList.some((s) => s.id === selectedSpotId)) {
      setSelectedSpotId(nextList[0].id);
    }
  };

  const handleSelectAndFocus = (id: string) => {
    if (!visibleSpotIds.has(id)) {
      setFilter("all");
    }
    setSelectedSpotId(id);
    setScrollTrigger((n) => n + 1);
  };

  return (
    <div className="space-y-4">
      <div className="px-1">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
          Easy Walking Spots
        </h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          8 safe viewpoints &amp; local knolls reachable in regular winter boots.
        </p>
      </div>

      {/* Smart "Best Pick Tonight" Card */}
      <button
        id="recommended-spot-card"
        type="button"
        onClick={() => handleSelectAndFocus(recommended.spot.id)}
        className="surface-card flex w-full items-center justify-between gap-3 p-4 text-left transition-all active:scale-[0.99]"
        style={{
          background:
            "linear-gradient(135deg, var(--accent-go-soft) 0%, var(--bg-surface-solid) 68%)",
        }}
      >
        <div className="min-w-0 flex-1">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.11em]" style={{ color: "var(--accent-go)" }}>
            <Sparkles className="h-3.5 w-3.5" />
            Best Pick Right Now · {recommended.spot.walkMinutes} min walk
          </div>
          <div className="mt-1 text-base font-semibold text-[var(--text-primary)]">
            {recommended.spot.name}
          </div>
          <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-secondary)]">
            {recommended.reason}
          </p>
        </div>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--bg-surface-elevated)] text-[var(--text-primary)] border border-[var(--border-subtle)]">
          <ArrowRight className="h-4 w-4" />
        </span>
      </button>

      <SpotFilters
        activeFilter={filter}
        onChangeFilter={handleChangeFilter}
        counts={counts}
      />

      <AbiskoMap
        allSpots={ABISKO_SPOTS}
        visibleSpotIds={visibleSpotIds}
        selectedSpotId={selectedSpotId}
        onSelectSpot={handleSelectAndFocus}
      />

      <SpotList
        spots={filteredSpots}
        selectedSpotId={selectedSpotId}
        onSelectSpot={setSelectedSpotId}
        scrollTrigger={scrollTrigger}
      />

      <SafetyNotes />
    </div>
  );
}
