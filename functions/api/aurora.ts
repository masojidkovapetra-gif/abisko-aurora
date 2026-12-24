/// <reference types="@cloudflare/workers-types" />

const MAG_URLS = [
  "https://services.swpc.noaa.gov/json/rtsw/rtsw_mag_1m.json",
  "https://services.swpc.noaa.gov/products/solar-wind/mag-1-day.json",
];
const PLASMA_URLS = [
  "https://services.swpc.noaa.gov/json/rtsw/rtsw_wind_1m.json",
  "https://services.swpc.noaa.gov/products/solar-wind/plasma-1-day.json",
];
const KP_URL =
  "https://services.swpc.noaa.gov/products/noaa-planetary-k-index.json";

const USER_AGENT =
  "AbiskoAuroraPWA/1.0 (https://abisko-aurora.pages.dev; support@abisko-aurora.app)";
const CACHE_TTL_SECONDS = 300; // 5 minutes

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

interface FieldExtractor {
  target: string;
  aliases: string[];
}

function extractLatestRecord(
  rows: unknown,
  fields: FieldExtractor[]
): { values: Record<string, number>; timeMs: number } | null {
  if (!Array.isArray(rows) || rows.length === 0) return null;

  const first = rows[0];

  if (Array.isArray(first)) {
    const headers = first.map((h) => String(h).toLowerCase());
    const timeIdx = headers.indexOf("time_tag");
    const colIndices = fields.map((f) => {
      for (const alias of f.aliases) {
        const idx = headers.indexOf(alias.toLowerCase());
        if (idx !== -1) return idx;
      }
      return -1;
    });
    if (colIndices.some((idx) => idx === -1)) return null;

    let best: { values: Record<string, number>; timeMs: number } | null = null;
    for (let i = 1; i < rows.length; i++) {
      const row = rows[i];
      if (!Array.isArray(row)) continue;
      const values: Record<string, number> = {};
      let valid = true;
      for (let f = 0; f < fields.length; f++) {
        const num = parseNumeric(row[colIndices[f]]);
        if (num === null) {
          valid = false;
          break;
        }
        values[fields[f].target] = num;
      }
      if (!valid) continue;
      const timeMs = parseSwpcTimeMs(timeIdx >= 0 ? row[timeIdx] : null);
      if (!best || timeMs >= best.timeMs) {
        best = { values, timeMs };
      }
    }
    return best;
  }

  if (typeof first === "object" && first !== null) {
    let bestActive: { values: Record<string, number>; timeMs: number } | null = null;
    let bestAny: { values: Record<string, number>; timeMs: number } | null = null;

    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];
      if (typeof row !== "object" || row === null) continue;
      const lowerMap = new Map<string, unknown>();
      for (const [k, v] of Object.entries(row as Record<string, unknown>)) {
        lowerMap.set(k.toLowerCase(), v);
      }

      const values: Record<string, number> = {};
      let valid = true;
      for (const field of fields) {
        let found: number | null = null;
        for (const alias of field.aliases) {
          const num = parseNumeric(lowerMap.get(alias.toLowerCase()));
          if (num !== null) {
            found = num;
            break;
          }
        }
        if (found === null) {
          valid = false;
          break;
        }
        values[field.target] = found;
      }
      if (!valid) continue;

      const timeMs = parseSwpcTimeMs(lowerMap.get("time_tag"));
      const isActive = lowerMap.get("active") === true;
      if (isActive && (!bestActive || timeMs >= bestActive.timeMs)) {
        bestActive = { values, timeMs };
      }
      if (!bestAny || timeMs >= bestAny.timeMs) {
        bestAny = { values, timeMs };
      }
    }
    return bestActive ?? bestAny;
  }

  return null;
}

function classifyActivity(kp: number, bz: number, speed: number) {
  if (kp >= 6 || bz <= -12) return "Strong Storm";
  if (kp >= 5 || bz <= -8) return "Minor Storm";
  if (kp >= 3.3 || bz <= -3.5 || speed >= 520) return "Active";
  if (kp >= 2 || bz <= -1.5 || speed >= 420) return "Unsettled";
  return "Quiet";
}

async function fetchJsonWithTimeout(url: string): Promise<unknown[]> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": USER_AGENT, Accept: "application/json" },
      signal: controller.signal,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()) as unknown[];
  } finally {
    clearTimeout(timer);
  }
}

async function fetchFirstAvailable(urls: string[]): Promise<unknown[] | null> {
  for (const url of urls) {
    try {
      return await fetchJsonWithTimeout(url);
    } catch {
      // Try next fallback URL
    }
  }
  return null;
}

function fallbackPayload() {
  return {
    bz: -2.4,
    bt: 5.5,
    speed: 430,
    density: 4.8,
    kp: 2.3,
    activityLabel: "Unsettled",
    updatedAt: new Date().toISOString(),
    source: "fallback",
  };
}

export const onRequestGet: PagesFunction = async (context) => {
  const cache = caches.default;
  const cacheKey = new Request(new URL("/api/aurora", context.request.url).toString(), {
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

  const [magPayload, plasmaPayload, kpPayload] = await Promise.all([
    fetchFirstAvailable(MAG_URLS),
    fetchFirstAvailable(PLASMA_URLS),
    fetchJsonWithTimeout(KP_URL).catch(() => null),
  ]);

  const mag = magPayload
    ? extractLatestRecord(magPayload, [
        { target: "bz", aliases: ["bz_gsm", "bz_gse"] },
        { target: "bt", aliases: ["bt"] },
      ])
    : null;

  const plasma = plasmaPayload
    ? extractLatestRecord(plasmaPayload, [
        { target: "speed", aliases: ["proton_speed", "speed"] },
        { target: "density", aliases: ["proton_density", "density"] },
      ])
    : null;

  const kpData = kpPayload
    ? extractLatestRecord(kpPayload, [{ target: "kp", aliases: ["kp", "kp_index"] }])
    : null;

  if (!mag && !plasma && !kpData) {
    return new Response(JSON.stringify(fallbackPayload()), {
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Cache": "FALLBACK",
      },
    });
  }

  const fb = fallbackPayload();
  const bz = mag ? Number(mag.values.bz.toFixed(1)) : fb.bz;
  const bt = mag ? Number(mag.values.bt.toFixed(1)) : fb.bt;
  const speed = plasma ? Math.round(plasma.values.speed) : fb.speed;
  const density = plasma ? Number(plasma.values.density.toFixed(1)) : fb.density;
  const kp = kpData ? Number(kpData.values.kp.toFixed(1)) : fb.kp;

  const newestMs = Math.max(mag?.timeMs ?? 0, plasma?.timeMs ?? 0, kpData?.timeMs ?? 0);
  const updatedAt = newestMs > 0 ? new Date(newestMs).toISOString() : new Date().toISOString();

  const snapshot = {
    bz,
    bt,
    speed,
    density,
    kp,
    activityLabel: classifyActivity(kp, bz, speed),
    updatedAt,
    source: "live",
  };

  const response = new Response(JSON.stringify(snapshot), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": `public, max-age=${CACHE_TTL_SECONDS}, s-maxage=${CACHE_TTL_SECONDS}, stale-while-revalidate=120`,
      "X-Cache": "MISS",
    },
  });

  context.waitUntil(cache.put(cacheKey, response.clone()));
  return response;
};
