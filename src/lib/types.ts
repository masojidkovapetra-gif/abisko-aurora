export type TabId = "now" | "spots" | "camera" | "sky";

export type DemoScenarioId = "blue-hole" | "overcast" | "storm";

export type DataMode = "live" | DemoScenarioId;

export type VerdictTone = "go" | "wait" | "poor";

export interface CloudLayerData {
  low: number; // 0-100 %
  mid: number; // 0-100 %
  high: number; // 0-100 %
  total: number; // 0-100 %
}

export interface HourlyCloudPoint {
  timeLabel: string; // e.g. "21:00"
  low: number;
  mid: number;
  high: number;
  tempC: number;
}

export interface WeatherSnapshot {
  temperatureC: number;
  windSpeedMs: number;
  windDirectionDeg: number;
  clouds: CloudLayerData;
  nextHoursCloudSummary: string;
  hourlyForecast?: HourlyCloudPoint[];
  updatedAt: string;
  source: "demo" | "live" | "fallback";
}

export interface AuroraSnapshot {
  bz: number; // nT (negative = southward = favorable)
  bt: number; // nT total IMF
  speed: number; // km/s solar wind speed
  density: number | null; // p/cm³ proton density (optional on lightweight summary feed)
  kp: number; // 0-9 planetary K-index
  activityLabel: "Quiet" | "Unsettled" | "Active" | "Minor Storm" | "Strong Storm";
  updatedAt: string;
  source: "demo" | "live" | "fallback";
}

export interface CompassGuidance {
  headingDeg: number; // 0 = N, 45 = NE, 135 = SE
  primaryLabel: string;
  landmark: string;
  elevationNote: string;
  spreadArcDeg: number; // visual cone width
}

export type SkyVisualMode = "daylight" | "cloudy" | "stars" | "aurora" | "storm";

export interface VerdictCheck {
  label: string;
  value: string;
  status: "pass" | "warn" | "fail";
}

export interface VerdictResult {
  tone: VerdictTone;
  skyVisual: SkyVisualMode;
  statusLabel: string;
  headline: string;
  subline: string;
  checks: VerdictCheck[];
  where: string;
  how: string;
  why: string;
  compass: CompassGuidance;
}

export interface AstronomyData {
  localTimeStr: string;
  localDateStr: string;
  sunAltitudeDeg: number;
  skyState: "Dark Sky" | "Astronomical Twilight" | "Nautical Twilight" | "Civil Twilight" | "Daylight";
  isDarkEnough: boolean;
  isPolarNight: boolean;
  isMidnightSun: boolean;
  moonFraction: number; // 0-1
  moonIlluminationPct: number; // 0-100
  moonPhaseName: string;
  moonPhaseRatio: number; // 0-1 (0=new, 0.5=full)
  moonAltitudeDeg: number;
  moonIsUp: boolean;
  moonPhotoNote: string;
  twilightSchedule: {
    label: string;
    time: string;
    detail: string;
  }[];
}

export type SpotCategory =
  | "small-hills"
  | "under-10-min"
  | "near-stf"
  | "abisko-ostra";

export interface AuroraSpot {
  id: string;
  name: string;
  area: "Abisko Turiststation" | "Abisko Östra";
  categories: SpotCategory[];
  walkMinutes: number;
  difficulty: "Very Easy" | "Easy";
  surface: string;
  lookDirection: string;
  lightPollution: "Low" | "Very Low" | "Moderate";
  coordinates: {
    lat: number;
    lng: number;
  };
  summary: string;
  photoTip: string;
  safetyNote: string;
}
