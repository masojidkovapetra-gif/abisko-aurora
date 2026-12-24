/// <reference types="@cloudflare/workers-types" />

const NOAA_MAG_SUMMARY_URL =
  "https://services.swpc.noaa.gov/products/summary/solar-wind-mag-field.json";
const NOAA_SPEED_SUMMARY_URL =
  "https://services.swpc.noaa.gov/products/summary/solar-wind-speed.json";
const NOAA_KP_URL =
  "https://services.swpc.noaa.gov/products/noaa-planetary-k-index.json";
const NOAA_KP_1M_URL =
  "https://services.swpc.noaa.gov/json/planetary_k_index_1m.json";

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

function unwrapLatestObject(payload: unknown): Record<string, unknown> | null {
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

function classifyActivity(kp: number, bz: number, speed: number) {
  if (kp >= 6 || bz <= -12) return "Strong Storm";
  if (kp >= 5 || bz <= -8) return "Minor Storm";
  if (kp >= 3.3 || bz <= -3.5 || speed >= 520) return "Active";
  if (kp >= 2 || bz <= -1.5 || speed >= 420) return "Unsettled";
  return "Quiet";
}

async function fetchJson(url: string): Promise<unknown> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": USER_AGENT, Accept: "application/json" },
      signal: controller.signal,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

function fallbackPayload() {
  return {
    bz: -2.4,
    bt: 5.5,
    speed: 430,
    density: null,
    kp: 2.3,
    activityLabel: "Unsettled",
    updatedAt: new Date().toISOString(),
    source: "fallback",
  };
}

export const onRequestGet: PagesFunction = async (context) => {
  const cache = caches.default;
  const cacheKey = new Request(
    new URL("/api/aurora", context.request.url).toString(),
    { method: "GET" }
  );

  const cached = await cache.match(cacheKey);
  if (cached) {
    const hitHeaders = new Headers(cached.headers);
    hitHeaders.set("X-Cache", "HIT");
    return new Response(cached.body, {
      status: cached.status,
      headers: hitHeaders,
    });
  }

  const [magRes, speedRes, kpRes, kp1mRes] = await Promise.allSettled([
    fetchJson(NOAA_MAG_SUMMARY_URL),
    fetchJson(NOAA_SPEED_SUMMARY_URL),
    fetchJson(NOAA_KP_URL),
    fetchJson(NOAA_KP_1M_URL),
  ]);

  const magObj =
    magRes.status === "fulfilled" ? unwrapLatestObject(magRes.value) : null;
  const speedObj =
    speedRes.status === "fulfilled" ? unwrapLatestObject(speedRes.value) : null;
  const kpObj =
    kpRes.status === "fulfilled" ? unwrapLatestObject(kpRes.value) : null;
  const kp1mObj =
    kp1mRes.status === "fulfilled" ? unwrapLatestObject(kp1mRes.value) : null;

  const bz = parseNumeric(magObj?.bz_gsm ?? magObj?.Bz ?? magObj?.bz);
  const bt = parseNumeric(magObj?.bt ?? magObj?.Bt);
  const speed = parseNumeric(
    speedObj?.proton_speed ?? speedObj?.WindSpeed ?? speedObj?.speed
  );
  const kp1m = parseNumeric(kp1mObj?.estimated_kp ?? kp1mObj?.kp_index);
  const kp3h = parseNumeric(kpObj?.Kp ?? kpObj?.kp);
  const kp = kp1m ?? kp3h;

  if (bz === null && speed === null && kp === null) {
    return new Response(JSON.stringify(fallbackPayload()), {
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Cache": "FALLBACK",
      },
    });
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

  const snapshot = {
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
