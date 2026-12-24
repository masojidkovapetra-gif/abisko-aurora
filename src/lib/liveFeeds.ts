import type { AuroraSnapshot, WeatherSnapshot } from "./types";

const MET_DIRECT_URL =
  "https://api.met.no/weatherapi/locationforecast/2.0/complete?lat=68.355&lon=18.784";
const NOAA_MAG_URL =
  "https://services.swpc.noaa.gov/json/rtsw/rtsw_mag_1m.json";
const NOAA_WIND_URL =
  "https://services.swpc.noaa.gov/json/rtsw/rtsw_wind_1m.json";
const NOAA_KP_URL =
  "https://services.swpc.noaa.gov/products/noaa-planetary-k-index.json";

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

function parseNumeric(val: unknown): number | null {
  if (typeof val === "number" && Number.isFinite(val)) return val;
  if (typeof val === "string" && val.trim() !== "") {
    const n = Number(val);
    if (Number.isFinite(n)) return n;
  }
  return null;
}

function parseSwpcTimeMs(raw: unknown): number {
  if (typeof raw !== "string" || raw.trim() === "") return 0;
  const iso = raw.includes("T") ? raw : raw.replace(" ", "T");
  const normalized = iso.endsWith("Z") ? iso : `${iso}Z`;
  const ms = Date.parse(normalized);
  return Number.isNaN(ms) ? 0 : ms;
}

interface MetEntry {
  time: string;
  data?: {
    instant?: {
      details?: {
        air_temperature?: number;
        wind_speed?: number;
        wind_from_direction?: number;
        cloud_area_fraction?: number;
        cloud_area_fraction_low?: number;
        cloud_area_fraction_medium?: number;
        cloud_area_fraction_high?: number;
      };
    };
  };
}

function summarizeNextHours(series: MetEntry[]): string {
  const window = series.slice(0, 7);
  if (window.length < 2) return "Check local Abisko webcams for sky breaks.";
  const getBlocking = (e: MetEntry) => {
    const d = e.data?.instant?.details;
    return Math.max(
      clampPct(d?.cloud_area_fraction_low, 0),
      Math.round(clampPct(d?.cloud_area_fraction_medium, 0) * 0.85)
    );
  };
  const nowB = getBlocking(window[0]);
  const future = window.slice(1);
  const vals = future.map(getBlocking);
  const end = formatCetHour(window[window.length - 1].time);
  if (nowB <= 35 && Math.max(...vals) <= 40) {
    return `Clear low/mid skies expected to hold through ${end} CET.`;
  }
  if (nowB > 55 && Math.min(...vals) <= 35) {
    const idx = vals.findIndex((v) => v <= 35);
    return `Clouds breaking up — clearer sky around ${formatCetHour(future[idx].time)} CET.`;
  }
  if (nowB > 55) {
    return `Low clouds staying through ${end} CET — watch webcams for Blue Hole gaps.`;
  }
  return `Patchy valley clouds expected through ${end} CET.`;
}

function extractLatest(
  rows: unknown,
  fields: { target: string; aliases: string[] }[]
): { values: Record<string, number>; timeMs: number } | null {
  if (!Array.isArray(rows) || rows.length === 0) return null;
  let bestActive: { values: Record<string, number>; timeMs: number } | null = null;
  let bestAny: { values: Record<string, number>; timeMs: number } | null = null;

  for (const row of rows) {
    if (typeof row !== "object" || row === null || Array.isArray(row)) continue;
    const map = new Map<string, unknown>();
    for (const [k, v] of Object.entries(row as Record<string, unknown>)) {
      map.set(k.toLowerCase(), v);
    }
    const values: Record<string, number> = {};
    let valid = true;
    for (const f of fields) {
      let found: number | null = null;
      for (const a of f.aliases) {
        const n = parseNumeric(map.get(a.toLowerCase()));
        if (n !== null) {
          found = n;
          break;
        }
      }
      if (found === null) {
        valid = false;
        break;
      }
      values[f.target] = found;
    }
    if (!valid) continue;
    const timeMs = parseSwpcTimeMs(map.get("time_tag"));
    if (map.get("active") === true && (!bestActive || timeMs >= bestActive.timeMs)) {
      bestActive = { values, timeMs };
    }
    if (!bestAny || timeMs >= bestAny.timeMs) {
      bestAny = { values, timeMs };
    }
  }
  return bestActive ?? bestAny;
}

function classifyActivity(
  kp: number,
  bz: number,
  speed: number
): AuroraSnapshot["activityLabel"] {
  if (kp >= 6 || bz <= -12) return "Strong Storm";
  if (kp >= 5 || bz <= -8) return "Minor Storm";
  if (kp >= 3.3 || bz <= -3.5 || speed >= 520) return "Active";
  if (kp >= 2 || bz <= -1.5 || speed >= 420) return "Unsettled";
  return "Quiet";
}

/**
 * Fetches live Abisko weather: tries Cloudflare Pages Function /api/weather first,
 * then falls back to direct MET Norway CORS fetch (e.g., on GitHub Pages).
 */
export async function fetchWeatherLive(): Promise<WeatherSnapshot | null> {
  try {
    const res = await fetch("/api/weather");
    const ct = res.headers.get("content-type") ?? "";
    if (res.ok && ct.includes("application/json")) {
      return (await res.json()) as WeatherSnapshot;
    }
  } catch {
    // Fall through to direct CORS fetch
  }

  try {
    const res = await fetch(MET_DIRECT_URL);
    if (!res.ok) return null;
    const payload = (await res.json()) as {
      properties?: { meta?: { updated_at?: string }; timeseries?: MetEntry[] };
    };
    const series = payload.properties?.timeseries ?? [];
    const details = series[0]?.data?.instant?.details;
    if (!details) return null;

    const low = clampPct(details.cloud_area_fraction_low, 0);
    const mid = clampPct(details.cloud_area_fraction_medium, 0);
    const high = clampPct(details.cloud_area_fraction_high, 0);
    const total = clampPct(details.cloud_area_fraction, Math.max(low, mid, high));

    return {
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
      updatedAt: payload.properties?.meta?.updated_at ?? new Date().toISOString(),
      source: "live",
    };
  } catch {
    return null;
  }
}

/**
 * Fetches live NOAA SWPC solar wind & Kp: tries Cloudflare Pages Function /api/aurora first,
 * then falls back to direct NOAA SWPC CORS feeds (e.g., on GitHub Pages).
 */
export async function fetchAuroraLive(): Promise<AuroraSnapshot | null> {
  try {
    const res = await fetch("/api/aurora");
    const ct = res.headers.get("content-type") ?? "";
    if (res.ok && ct.includes("application/json")) {
      return (await res.json()) as AuroraSnapshot;
    }
  } catch {
    // Fall through to direct CORS fetch
  }

  try {
    const [magRes, windRes, kpRes] = await Promise.allSettled([
      fetch(NOAA_MAG_URL).then((r) => (r.ok ? r.json() : null)),
      fetch(NOAA_WIND_URL).then((r) => (r.ok ? r.json() : null)),
      fetch(NOAA_KP_URL).then((r) => (r.ok ? r.json() : null)),
    ]);

    const mag =
      magRes.status === "fulfilled" && magRes.value
        ? extractLatest(magRes.value, [
            { target: "bz", aliases: ["bz_gsm", "bz_gse"] },
            { target: "bt", aliases: ["bt"] },
          ])
        : null;
    const wind =
      windRes.status === "fulfilled" && windRes.value
        ? extractLatest(windRes.value, [
            { target: "speed", aliases: ["proton_speed", "speed"] },
            { target: "density", aliases: ["proton_density", "density"] },
          ])
        : null;
    const kpData =
      kpRes.status === "fulfilled" && kpRes.value
        ? extractLatest(kpRes.value, [{ target: "kp", aliases: ["kp", "kp_index"] }])
        : null;

    if (!mag && !wind && !kpData) return null;

    const bz = mag ? Number(mag.values.bz.toFixed(1)) : -2.4;
    const bt = mag ? Number(mag.values.bt.toFixed(1)) : 5.5;
    const speed = wind ? Math.round(wind.values.speed) : 430;
    const density = wind ? Number(wind.values.density.toFixed(1)) : 4.8;
    const kp = kpData ? Number(kpData.values.kp.toFixed(1)) : 2.3;

    const newestMs = Math.max(mag?.timeMs ?? 0, wind?.timeMs ?? 0, kpData?.timeMs ?? 0);
    return {
      bz,
      bt,
      speed,
      density,
      kp,
      activityLabel: classifyActivity(kp, bz, speed),
      updatedAt: newestMs > 0 ? new Date(newestMs).toISOString() : new Date().toISOString(),
      source: "live",
    };
  } catch {
    return null;
  }
}
