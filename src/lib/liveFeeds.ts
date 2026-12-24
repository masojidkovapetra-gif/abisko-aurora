import type {
  AuroraSnapshot,
  HourlyCloudPoint,
  WeatherSnapshot,
} from "./types";

const MET_DIRECT_URL =
  "https://api.met.no/weatherapi/locationforecast/2.0/complete?lat=68.355&lon=18.784";
const OPEN_METEO_METNO_URL =
  "https://api.open-meteo.com/v1/forecast?latitude=68.355&longitude=18.784&models=metno_seamless&current=temperature_2m,wind_speed_10m,wind_direction_10m,cloud_cover,cloud_cover_low,cloud_cover_mid,cloud_cover_high&hourly=temperature_2m,cloud_cover_low,cloud_cover_mid,cloud_cover_high&forecast_hours=8&wind_speed_unit=ms&timezone=Europe%2FStockholm";

// Ultra-lightweight (~60 byte) official NOAA SWPC real-time summary JSON endpoints
const NOAA_MAG_SUMMARY_URL =
  "https://services.swpc.noaa.gov/products/summary/solar-wind-mag-field.json";
const NOAA_SPEED_SUMMARY_URL =
  "https://services.swpc.noaa.gov/products/summary/solar-wind-speed.json";
const NOAA_KP_URL =
  "https://services.swpc.noaa.gov/products/noaa-planetary-k-index.json";
const NOAA_KP_1M_URL =
  "https://services.swpc.noaa.gov/json/planetary_k_index_1m.json";

function isStaticGithubPagesHost(): boolean {
  if (typeof window === "undefined") return false;
  return window.location.hostname.endsWith("github.io");
}

function clampPct(value: unknown, fallback = 0): number {
  if (typeof value !== "number" || Number.isNaN(value)) return fallback;
  return Math.max(0, Math.min(100, Math.round(value)));
}

function formatCetHour(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso.slice(11, 16) || "";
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

function findClosestTimeseriesIndex(series: MetEntry[]): number {
  const nowMs = Date.now();
  let bestIdx = 0;
  let bestDiff = Infinity;
  for (let i = 0; i < Math.min(series.length, 12); i++) {
    const t = Date.parse(series[i].time);
    if (Number.isNaN(t)) continue;
    const diff = Math.abs(t - nowMs);
    if (diff < bestDiff) {
      bestDiff = diff;
      bestIdx = i;
    }
  }
  return bestIdx;
}

function summarizeHourlyPoints(points: HourlyCloudPoint[]): string {
  if (points.length < 2) return "Check local Abisko webcams for sky breaks.";
  const blocking = (p: HourlyCloudPoint) =>
    Math.max(p.low, Math.round(p.mid * 0.85));
  const nowB = blocking(points[0]);
  const future = points.slice(1);
  const vals = future.map(blocking);
  const end = points[points.length - 1].timeLabel;

  if (nowB <= 35 && Math.max(...vals) <= 40) {
    return `Clear low/mid skies expected to hold through ${end} CET.`;
  }
  if (nowB <= 35 && Math.max(...vals) > 55) {
    const idx = vals.findIndex((v) => v > 55);
    return `Clear now, with lower clouds building around ${future[idx].timeLabel} CET.`;
  }
  if (nowB > 55 && Math.min(...vals) <= 35) {
    const idx = vals.findIndex((v) => v <= 35);
    return `Clouds breaking up — clearer sky around ${future[idx].timeLabel} CET.`;
  }
  if (nowB > 55) {
    return `Low clouds staying through ${end} CET — watch webcams for Blue Hole gaps.`;
  }
  return `Patchy valley clouds expected through ${end} CET.`;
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

function unwrapFirstObject(payload: unknown): Record<string, unknown> | null {
  if (Array.isArray(payload) && payload.length > 0) {
    const item = payload[payload.length - 1];
    return typeof item === "object" && item !== null
      ? (item as Record<string, unknown>)
      : null;
  }
  if (typeof payload === "object" && payload !== null) {
    return payload as Record<string, unknown>;
  }
  return null;
}

async function fetchJson(url: string, timeoutMs = 8000): Promise<unknown> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

async function fetchMetNorwayDirect(): Promise<WeatherSnapshot | null> {
  try {
    const payload = (await fetchJson(MET_DIRECT_URL)) as {
      properties?: { meta?: { updated_at?: string }; timeseries?: MetEntry[] };
    };
    const series = payload.properties?.timeseries ?? [];
    if (series.length === 0) return null;

    const currentIdx = findClosestTimeseriesIndex(series);
    const current = series[currentIdx];
    const details = current?.data?.instant?.details;
    if (!details) return null;

    const hourlyForecast: HourlyCloudPoint[] = series
      .slice(currentIdx, currentIdx + 6)
      .map((entry) => {
        const d = entry.data?.instant?.details;
        return {
          timeLabel: formatCetHour(entry.time),
          low: clampPct(d?.cloud_area_fraction_low, 0),
          mid: clampPct(d?.cloud_area_fraction_medium, 0),
          high: clampPct(d?.cloud_area_fraction_high, 0),
          tempC:
            typeof d?.air_temperature === "number"
              ? Math.round(d.air_temperature)
              : -8,
        };
      });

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
      nextHoursCloudSummary: summarizeHourlyPoints(hourlyForecast),
      hourlyForecast,
      updatedAt: payload.properties?.meta?.updated_at ?? new Date().toISOString(),
      source: "live",
    };
  } catch {
    return null;
  }
}

async function fetchOpenMeteoMetno(): Promise<WeatherSnapshot | null> {
  try {
    const payload = (await fetchJson(OPEN_METEO_METNO_URL)) as {
      current?: {
        time?: string;
        temperature_2m?: number;
        wind_speed_10m?: number;
        wind_direction_10m?: number;
        cloud_cover?: number;
        cloud_cover_low?: number;
        cloud_cover_mid?: number;
        cloud_cover_high?: number;
      };
      hourly?: {
        time?: string[];
        temperature_2m?: number[];
        cloud_cover_low?: number[];
        cloud_cover_mid?: number[];
        cloud_cover_high?: number[];
      };
    };

    const cur = payload.current;
    if (!cur) return null;

    const times = payload.hourly?.time ?? [];
    const hourlyForecast: HourlyCloudPoint[] = times.slice(0, 6).map((t, i) => ({
      timeLabel: t.slice(11, 16) || formatCetHour(t),
      low: clampPct(payload.hourly?.cloud_cover_low?.[i], 0),
      mid: clampPct(payload.hourly?.cloud_cover_mid?.[i], 0),
      high: clampPct(payload.hourly?.cloud_cover_high?.[i], 0),
      tempC:
        typeof payload.hourly?.temperature_2m?.[i] === "number"
          ? Math.round(payload.hourly.temperature_2m[i])
          : -8,
    }));

    const low = clampPct(cur.cloud_cover_low, 0);
    const mid = clampPct(cur.cloud_cover_mid, 0);
    const high = clampPct(cur.cloud_cover_high, 0);
    const total = clampPct(cur.cloud_cover, Math.max(low, mid, high));

    return {
      temperatureC:
        typeof cur.temperature_2m === "number"
          ? Math.round(cur.temperature_2m)
          : -8,
      windSpeedMs:
        typeof cur.wind_speed_10m === "number"
          ? Number(cur.wind_speed_10m.toFixed(1))
          : 3.0,
      windDirectionDeg:
        typeof cur.wind_direction_10m === "number"
          ? Math.round(cur.wind_direction_10m)
          : 250,
      clouds: { low, mid, high, total },
      nextHoursCloudSummary: summarizeHourlyPoints(hourlyForecast),
      hourlyForecast,
      updatedAt: new Date().toISOString(),
      source: "live",
    };
  } catch {
    return null;
  }
}

/**
 * Fetches live Abisko weather:
 * - On Cloudflare Pages / server-backed hosts: tries /api/weather first.
 * - On static GitHub Pages (or if /api/weather fails): fetches MET Norway directly,
 *   falling back to Open-Meteo's MET Norway seamless model if browser headers are blocked.
 */
export async function fetchWeatherLive(): Promise<WeatherSnapshot | null> {
  if (!isStaticGithubPagesHost()) {
    try {
      const res = await fetch("/api/weather");
      const ct = res.headers.get("content-type") ?? "";
      if (res.ok && ct.includes("application/json")) {
        return (await res.json()) as WeatherSnapshot;
      }
    } catch {
      // Fall through to direct CORS fetch
    }
  }

  return (await fetchMetNorwayDirect()) ?? (await fetchOpenMeteoMetno());
}

/**
 * Fetches live NOAA SWPC solar wind & Kp:
 * - On Cloudflare Pages / server-backed hosts: tries /api/aurora first.
 * - On static GitHub Pages (or if /api/aurora fails): fetches NOAA SWPC's
 *   lightweight ~60-byte summary endpoints + planetary Kp JSON directly via CORS.
 */
export async function fetchAuroraLive(): Promise<AuroraSnapshot | null> {
  if (!isStaticGithubPagesHost()) {
    try {
      const res = await fetch("/api/aurora");
      const ct = res.headers.get("content-type") ?? "";
      if (res.ok && ct.includes("application/json")) {
        return (await res.json()) as AuroraSnapshot;
      }
    } catch {
      // Fall through to direct CORS fetch
    }
  }

  try {
    const [magRes, speedRes, kpRes, kp1mRes] = await Promise.allSettled([
      fetchJson(NOAA_MAG_SUMMARY_URL),
      fetchJson(NOAA_SPEED_SUMMARY_URL),
      fetchJson(NOAA_KP_URL),
      fetchJson(NOAA_KP_1M_URL),
    ]);

    const magObj =
      magRes.status === "fulfilled" ? unwrapFirstObject(magRes.value) : null;
    const speedObj =
      speedRes.status === "fulfilled" ? unwrapFirstObject(speedRes.value) : null;
    const kpObj =
      kpRes.status === "fulfilled" ? unwrapFirstObject(kpRes.value) : null;
    const kp1mObj =
      kp1mRes.status === "fulfilled" ? unwrapFirstObject(kp1mRes.value) : null;

    const bz = parseNumeric(magObj?.bz_gsm ?? magObj?.Bz ?? magObj?.bz);
    const bt = parseNumeric(magObj?.bt ?? magObj?.Bt);
    const speed = parseNumeric(
      speedObj?.proton_speed ?? speedObj?.WindSpeed ?? speedObj?.speed
    );
    const kp1m = parseNumeric(kp1mObj?.estimated_kp ?? kp1mObj?.kp_index);
    const kp3h = parseNumeric(kpObj?.Kp ?? kpObj?.kp);
    const kp = kp1m ?? kp3h;

    if (bz === null && speed === null && kp === null) {
      return null;
    }

    const finalBz = bz !== null ? Number(bz.toFixed(1)) : -2.0;
    const finalBt = bt !== null ? Number(bt.toFixed(1)) : Math.max(4, Math.abs(finalBz));
    const finalSpeed = speed !== null ? Math.round(speed) : 420;
    const finalKp = kp !== null ? Number(kp.toFixed(1)) : 2.3;

    const newestMs = Math.max(
      parseSwpcTimeMs(magObj?.time_tag ?? magObj?.TimeStamp),
      parseSwpcTimeMs(speedObj?.time_tag ?? speedObj?.TimeStamp),
      parseSwpcTimeMs(kp1mObj?.time_tag ?? kpObj?.time_tag)
    );

    return {
      bz: finalBz,
      bt: finalBt,
      speed: finalSpeed,
      density: null,
      kp: finalKp,
      activityLabel: classifyActivity(finalKp, finalBz, finalSpeed),
      updatedAt:
        newestMs > 0 ? new Date(newestMs).toISOString() : new Date().toISOString(),
      source: "live",
    };
  } catch {
    return null;
  }
}
