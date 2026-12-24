
import {
  useState,
  useEffect,
  useMemo,
  useSyncExternalStore,
  useCallback,
} from "react";
import type {
  AuroraSnapshot,
  DataMode,
  TabId,
  WeatherSnapshot,
} from "@/lib/types";
import { DEMO_SCENARIOS } from "@/data/demoScenarios";
import { computeAbiskoAstronomy } from "@/lib/astronomy";
import { evaluateVerdict } from "@/lib/verdict";
import { TopBar } from "./layout/TopBar";
import { BottomNav } from "./layout/BottomNav";
import { NowTab } from "./now/NowTab";
import { SpotsTab } from "./spots/SpotsTab";
import { CameraTab } from "./camera/CameraTab";
import { SkyTab } from "./sky/SkyTab";

const THEME_STORAGE_KEY = "abisko-aurora-red-night-v1";
const THEME_EVENT = "abisko-theme-change";
const LIVE_CACHE_KEY = "abisko-aurora-live-cache-v1";
const INITIAL_SSR_DATE = new Date("2026-12-24T21:00:00Z");

const INITIAL_WEATHER_FALLBACK: WeatherSnapshot = {
  temperatureC: -10,
  windSpeedMs: 3.2,
  windDirectionDeg: 255,
  clouds: {
    low: 18,
    mid: 22,
    high: 35,
    total: 40,
  },
  nextHoursCloudSummary: "Fetching live MET Norway cloud layers for Abisko…",
  updatedAt: "2026-12-24T21:00:00.000Z",
  source: "fallback",
};

const INITIAL_AURORA_FALLBACK: AuroraSnapshot = {
  bz: -2.8,
  bt: 5.8,
  speed: 440,
  density: 5.2,
  kp: 2.7,
  activityLabel: "Unsettled",
  updatedAt: "2026-12-24T21:00:00.000Z",
  source: "fallback",
};

interface CachedLiveBundle {
  weather: WeatherSnapshot;
  aurora: AuroraSnapshot;
  syncedAt: string;
}

function subscribeRedNight(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(THEME_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(THEME_EVENT, callback);
  };
}

function getRedNightSnapshot(): boolean {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

function subscribeOnlineStatus(callback: () => void) {
  window.addEventListener("online", callback);
  window.addEventListener("offline", callback);
  return () => {
    window.removeEventListener("online", callback);
    window.removeEventListener("offline", callback);
  };
}

function getOfflineSnapshot(): boolean {
  return !navigator.onLine;
}

export function AbiskoApp() {
  const [activeTab, setActiveTab] = useState<TabId>("now");
  const [dataMode, setDataMode] = useState<DataMode>("live");
  const [nowDate, setNowDate] = useState<Date>(INITIAL_SSR_DATE);

  const [liveWeather, setLiveWeather] = useState<WeatherSnapshot>(
    INITIAL_WEATHER_FALLBACK
  );
  const [liveAurora, setLiveAurora] = useState<AuroraSnapshot>(
    INITIAL_AURORA_FALLBACK
  );
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const redNightMode = useSyncExternalStore(
    subscribeRedNight,
    getRedNightSnapshot,
    () => false
  );

  const isOffline = useSyncExternalStore(
    subscribeOnlineStatus,
    getOfflineSnapshot,
    () => false
  );

  const handleToggleRedNight = useCallback(() => {
    const next = !getRedNightSnapshot();
    try {
      localStorage.setItem(THEME_STORAGE_KEY, String(next));
    } catch {
      // Ignore storage errors
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  }, []);

  // Sync [data-theme="red-night"] and browser theme-color meta tag
  useEffect(() => {
    const root = document.documentElement;
    if (redNightMode) {
      root.setAttribute("data-theme", "red-night");
    } else {
      root.removeAttribute("data-theme");
    }

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute("content", redNightMode ? "#050101" : "#070B10");
    }
  }, [redNightMode]);

  // Keep local Abisko clock and suncalc positions fresh on mount and every 60s
  useEffect(() => {
    const initialTick = setTimeout(() => {
      setNowDate(new Date());
    }, 0);
    const timer = setInterval(() => {
      setNowDate(new Date());
    }, 60_000);
    return () => {
      clearTimeout(initialTick);
      clearInterval(timer);
    };
  }, []);

  // Fetch live server-side API routes (/api/weather & /api/aurora) with offline localStorage fallback
  const fetchLiveFeeds = useCallback(async () => {
    setIsRefreshing(true);
    try {
      const [weatherRes, auroraRes] = await Promise.allSettled([
        fetch("/api/weather"),
        fetch("/api/aurora"),
      ]);

      let nextWeather: WeatherSnapshot | null = null;
      let nextAurora: AuroraSnapshot | null = null;

      if (weatherRes.status === "fulfilled" && weatherRes.value.ok) {
        nextWeather = (await weatherRes.value.json()) as WeatherSnapshot;
        setLiveWeather(nextWeather);
      }

      if (auroraRes.status === "fulfilled" && auroraRes.value.ok) {
        nextAurora = (await auroraRes.value.json()) as AuroraSnapshot;
        setLiveAurora(nextAurora);
      }

      if (nextWeather || nextAurora) {
        const syncedAt = new Date().toISOString();
        setLastSyncedAt(syncedAt);
        try {
          const existingRaw = localStorage.getItem(LIVE_CACHE_KEY);
          const existing = existingRaw
            ? (JSON.parse(existingRaw) as Partial<CachedLiveBundle>)
            : {};
          const bundle: CachedLiveBundle = {
            weather: nextWeather ?? existing.weather ?? INITIAL_WEATHER_FALLBACK,
            aurora: nextAurora ?? existing.aurora ?? INITIAL_AURORA_FALLBACK,
            syncedAt,
          };
          localStorage.setItem(LIVE_CACHE_KEY, JSON.stringify(bundle));
        } catch {
          // Ignore storage quota errors
        }
      }
    } catch {
      // Offline or transient network error — keep last cached state
    } finally {
      setIsRefreshing(false);
    }
  }, []);

  // Hydrate cached offline data if available, then refresh live feeds on mount + every 5 minutes
  useEffect(() => {
    const bootTimer = setTimeout(() => {
      try {
        const cachedRaw = localStorage.getItem(LIVE_CACHE_KEY);
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw) as CachedLiveBundle;
          if (cached.weather) setLiveWeather(cached.weather);
          if (cached.aurora) setLiveAurora(cached.aurora);
          if (cached.syncedAt) setLastSyncedAt(cached.syncedAt);
        }
      } catch {
        // Ignore invalid cache
      }
      void fetchLiveFeeds();
    }, 0);

    const refreshInterval = setInterval(() => {
      void fetchLiveFeeds();
    }, 5 * 60_000);

    return () => {
      clearTimeout(bootTimer);
      clearInterval(refreshInterval);
    };
  }, [fetchLiveFeeds]);

  const astronomy = useMemo(() => computeAbiskoAstronomy(nowDate), [nowDate]);

  const activeWeather =
    dataMode === "live" ? liveWeather : DEMO_SCENARIOS[dataMode].weather;
  const activeAurora =
    dataMode === "live" ? liveAurora : DEMO_SCENARIOS[dataMode].aurora;
  const ignoreDaylight =
    dataMode !== "live" && Boolean(DEMO_SCENARIOS[dataMode].forceDarkPreview);

  const verdict = useMemo(
    () =>
      evaluateVerdict(activeWeather, activeAurora, astronomy, ignoreDaylight),
    [activeWeather, activeAurora, astronomy, ignoreDaylight]
  );

  const handleChangeTab = (tab: TabId) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  return (
    <div className="min-h-dvh pb-28">
      <TopBar
        redNightMode={redNightMode}
        onToggleRedNight={handleToggleRedNight}
        dataMode={dataMode}
        onSelectDataMode={setDataMode}
        localTimeStr={astronomy.localTimeStr}
        isOffline={isOffline}
      />

      <main className="mx-auto max-w-lg px-4 pt-2 pb-6">
        {activeTab === "now" && (
          <NowTab
            verdict={verdict}
            weather={activeWeather}
            aurora={activeAurora}
            astronomy={astronomy}
            dataMode={dataMode}
            isRefreshing={isRefreshing}
            lastSyncedAt={lastSyncedAt}
            onRefreshLive={() => void fetchLiveFeeds()}
            onSelectDataMode={setDataMode}
            onOpenSpots={() => handleChangeTab("spots")}
          />
        )}

        {activeTab === "spots" && (
          <SpotsTab weather={activeWeather} aurora={activeAurora} />
        )}

        {activeTab === "camera" && <CameraTab />}

        {activeTab === "sky" && <SkyTab astronomy={astronomy} />}
      </main>

      <BottomNav activeTab={activeTab} onChangeTab={handleChangeTab} />
    </div>
  );
}
