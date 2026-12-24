
import { useEffect, useRef } from "react";
import {
  Clock,
  Compass,
  Camera,
  ShieldAlert,
  Footprints,
  ExternalLink,
} from "lucide-react";
import type { AuroraSpot } from "@/lib/types";
import { SPOT_POSITIONS } from "@/data/spots";

interface SpotListProps {
  spots: AuroraSpot[];
  selectedSpotId: string;
  onSelectSpot: (id: string) => void;
  scrollTrigger: number;
}

export function SpotList({
  spots,
  selectedSpotId,
  onSelectSpot,
  scrollTrigger,
}: SpotListProps) {
  const cardRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    if (scrollTrigger === 0) return;
    const el = cardRefs.current[selectedSpotId];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [selectedSpotId, scrollTrigger]);

  return (
    <div className="space-y-3">
      {spots.map((spot) => {
        const isSelected = spot.id === selectedSpotId;
        const pinNum = SPOT_POSITIONS[spot.id]?.num;

        const lightTone =
          spot.lightPollution === "Very Low"
            ? { bg: "var(--accent-go-soft)", text: "var(--accent-go)" }
            : spot.lightPollution === "Low"
              ? { bg: "var(--accent-sky-soft)", text: "var(--accent-sky)" }
              : { bg: "var(--accent-wait-soft)", text: "var(--accent-wait)" };

        return (
          <article
            key={spot.id}
            ref={(el) => {
              cardRefs.current[spot.id] = el;
            }}
            id={`spot-card-${spot.id}`}
            onClick={() => onSelectSpot(spot.id)}
            className="surface-card cursor-pointer p-4 transition-all"
            style={{
              borderColor: isSelected
                ? "var(--border-strong)"
                : "var(--border-subtle)",
              background: isSelected
                ? "var(--bg-surface-elevated)"
                : "var(--bg-surface)",
            }}
          >
            {/* Card Header */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-2.5 min-w-0">
                <span
                  className="mono-num mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold"
                  style={{
                    background: isSelected
                      ? "var(--map-pin-active)"
                      : "var(--bg-surface-subtle)",
                    color: isSelected
                      ? "var(--map-pin-text)"
                      : "var(--text-primary)",
                  }}
                >
                  {pinNum}
                </span>
                <div className="min-w-0">
                  <h3 className="text-base font-semibold leading-snug text-[var(--text-primary)]">
                    {spot.name}
                  </h3>
                  <div className="mt-0.5 text-xs text-[var(--text-muted)]">
                    {spot.area} · {spot.difficulty}
                  </div>
                </div>
              </div>

              <span className="mono-num inline-flex shrink-0 items-center gap-1 rounded-full bg-[var(--bg-surface-subtle)] px-2.5 py-1 text-xs font-semibold text-[var(--text-primary)]">
                <Clock className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                {spot.walkMinutes} min
              </span>
            </div>

            {/* Meta Badges */}
            <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] font-medium">
              <span
                className="rounded-full px-2.5 py-1"
                style={{ background: lightTone.bg, color: lightTone.text }}
              >
                {spot.lightPollution} Light Pollution
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-surface-subtle)] px-2.5 py-1 text-[var(--text-secondary)]">
                <Footprints className="h-3 w-3" />
                {spot.surface}
              </span>
            </div>

            {/* Summary */}
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {spot.summary}
            </p>

            {/* Look direction */}
            <div className="mt-3 flex items-center gap-2 text-xs text-[var(--text-primary)]">
              <Compass className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" />
              <span>
                <span className="text-[var(--text-muted)]">Look: </span>
                {spot.lookDirection}
              </span>
            </div>

            {/* Expanded Details when Selected */}
            {isSelected && (
              <div className="mt-4 space-y-2.5 border-t border-[var(--border-subtle)] pt-3.5">
                <div className="flex items-start gap-2.5 rounded-xl bg-[var(--bg-surface-subtle)] p-3">
                  <Camera
                    className="mt-0.5 h-4 w-4 shrink-0"
                    style={{ color: "var(--accent-sky)" }}
                  />
                  <div className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    <span className="font-semibold text-[var(--text-primary)]">
                      Photo tip:{" "}
                    </span>
                    {spot.photoTip}
                  </div>
                </div>

                <div className="flex items-start gap-2.5 rounded-xl bg-[var(--bg-surface-subtle)] p-3">
                  <ShieldAlert
                    className="mt-0.5 h-4 w-4 shrink-0"
                    style={{ color: "var(--accent-wait)" }}
                  />
                  <div className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    <span className="font-semibold text-[var(--text-primary)]">
                      Safety:{" "}
                    </span>
                    {spot.safetyNote}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="mono-num text-[11px] text-[var(--text-muted)]">
                    {spot.coordinates.lat.toFixed(4)}° N,{" "}
                    {spot.coordinates.lng.toFixed(4)}° E
                  </span>
                  <a
                    href={`https://maps.google.com/?q=${spot.coordinates.lat},${spot.coordinates.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] border border-[var(--border-subtle)]"
                  >
                    Open in Maps
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}
