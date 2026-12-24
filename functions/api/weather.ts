/// <reference types="@cloudflare/workers-types" />

const MET_URL =
  "https://api.met.no/weatherapi/locationforecast/2.0/complete?lat=68.355&lon=18.784";
const MET_USER_AGENT =
  "AbiskoAuroraPWA/1.0 (https://abisko-aurora.pages.dev; support@abisko-aurora.app)";
const CACHE_TTL_SECONDS = 900; // 15 minutes

interface MetInstantDetails {
  air_temperature?: number;
  wind_speed?: number;
  wind_from_direction?: number;
  cloud_area_fraction?: number;
  cloud_area_fraction_low?: number;
  cloud_area_fraction_medium?: number;
  cloud_area_fraction_high?: number;
}

interface MetTimeseriesEntry {
  time: string;
  data?: {
    instant?: {
      details?: MetInstantDetails;
    };
  };
}

interface MetResponse {
  properties?: {
    meta?: { updated_at?: string };
    timeseries?: MetTimeseriesEntry[];
  };
}

function clampPct(value: unknown, fallback = 0): number {
  if (typeof value !== "number" || Number.isNaN(value)) return fallback;
  return Math.max(0, Math.min(100, Math.round(value)));
}

function formatCetHour(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Stockholm",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(d);
}

function summarizeNextHours(series: MetTimeseriesEntry[]): string {
  const window = series.slice(0, 7);
  if (window.length < 2) {
    return "Forecast trend unavailable — check local sky webcams.";
  }

  const getBlocking = (entry: MetTimeseriesEntry): number => {
    const det = entry.data?.instant?.details;
    const low = clampPct(det?.cloud_area_fraction_low, 0);
    const mid = clampPct(det?.cloud_area_fraction_medium, 0);
    return Math.max(low, Math.round(mid * 0.85));
  };

  const nowBlocking = getBlocking(window[0]);
  const future = window.slice(1);
  const futureValues = future.map(getBlocking);
  const minFuture = Math.min(...futureValues);
  const maxFuture = Math.max(...futureValues);
  const endTime = formatCetHour(window[window.length - 1].time);

  if (nowBlocking <= 35 && maxFuture <= 40) {
    return `Clear low/mid skies expected to hold through ${endTime} CET.`;
  }
  if (nowBlocking <= 35 && maxFuture > 55) {
    const idx = futureValues.findIndex((v) => v > 55);
    return `Clear now, with lower clouds building around ${formatCetHour(future[idx].time)} CET.`;
  }
  if (nowBlocking > 55 && minFuture <= 35) {
    const idx = futureValues.findIndex((v) => v <= 35);
    return `Low clouds breaking up — clearer window expected around ${formatCetHour(future[idx].time)} CET.`;
  }
  if (nowBlocking > 55 && minFuture <= 55) {
    return `Mostly cloudy next few hours with thin breaks before ${endTime} CET.`;
  }
  if (nowBlocking > 55) {
    return `Low cloud deck persisting through ${endTime} CET — watch Abisko webcam for Blue Hole gaps.`;
  }
  return `Variable patchy valley clouds expected through ${endTime} CET.`;
}

function fallbackPayload() {
  return {
    temperatureC: -10,
    windSpeedMs: 3.4,
    windDirectionDeg: 255,
    clouds: { low: 22, mid: 28, high: 40, total: 45 },
    nextHoursCloudSummary:
      "Live MET Norway feed temporarily unreachable — showing safe fallback estimate.",
    updatedAt: new Date().toISOString(),
    source: "fallback",
  };
}

export const onRequestGet: PagesFunction = async (context) => {
  const cache = caches.default;
  const cacheKey = new Request(new URL("/api/weather", context.request.url).toString(), {
    method: "GET",
  });

  const cached = await cache.match(cacheKey);
  if (cached) {
    const hitHeaders = new Headers(cached.headers);
    hitHeaders.set("X-Cache", "HIT");
    return new Response(cached.body, {
      status: cached.status,
      headers: hitHeaders,
    });
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);

    const upstream = await fetch(MET_URL, {
      headers: {
        "User-Agent": MET_USER_AGENT,
        Accept: "application/json",
      },
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (!upstream.ok) {
      throw new Error(`MET Norway HTTP ${upstream.status}`);
    }

    const data = (await upstream.json()) as MetResponse;
    const series = data.properties?.timeseries ?? [];
    const details = series[0]?.data?.instant?.details;
    if (!details) {
      throw new Error("MET Norway missing instant details");
    }

    const low = clampPct(details.cloud_area_fraction_low, 0);
    const mid = clampPct(details.cloud_area_fraction_medium, 0);
    const high = clampPct(details.cloud_area_fraction_high, 0);
    const total = clampPct(details.cloud_area_fraction, Math.max(low, mid, high));

    const snapshot = {
      temperatureC:
        typeof details.air_temperature === "number"
          ? Math.round(details.air_temperature)
          : -8,
      windSpeedMs:
        typeof details.wind_speed === "number"
          ? Number(details.wind_speed.toFixed(1))
          : 3.0,
      windDirectionDeg:
        typeof details.wind_from_direction === "number"
          ? Math.round(details.wind_from_direction)
          : 250,
      clouds: { low, mid, high, total },
      nextHoursCloudSummary: summarizeNextHours(series),
      updatedAt: data.properties?.meta?.updated_at ?? new Date().toISOString(),
      source: "live",
    };

    const response = new Response(JSON.stringify(snapshot), {
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": `public, max-age=${CACHE_TTL_SECONDS}, s-maxage=${CACHE_TTL_SECONDS}, stale-while-revalidate=300`,
        "X-Cache": "MISS",
      },
    });

    context.waitUntil(cache.put(cacheKey, response.clone()));
    return response;
  } catch {
    return new Response(JSON.stringify(fallbackPayload()), {
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Cache": "FALLBACK",
      },
    });
  }
};
