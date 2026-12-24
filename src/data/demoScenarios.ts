import type {
  AuroraSnapshot,
  DemoScenarioId,
  WeatherSnapshot,
} from "@/lib/types";

export interface DemoScenario {
  id: DemoScenarioId;
  name: string;
  shortLabel: string;
  description: string;
  weather: WeatherSnapshot;
  aurora: AuroraSnapshot;
  forceDarkPreview?: boolean;
}

export const DEMO_SCENARIOS: Record<DemoScenarioId, DemoScenario> = {
  "blue-hole": {
    id: "blue-hole",
    name: "Blue Hole Clearing",
    shortLabel: "Blue Hole",
    description: "Clear valley skies with thin high cirrus and southward Bz",
    weather: {
      temperatureC: -11,
      windSpeedMs: 3.2,
      windDirectionDeg: 255,
      clouds: {
        low: 8,
        mid: 14,
        high: 42,
        total: 46,
      },
      nextHoursCloudSummary: "Staying open over Torneträsk through 02:00",
      hourlyForecast: [
        { timeLabel: "21:00", low: 8, mid: 14, high: 42, tempC: -11 },
        { timeLabel: "22:00", low: 10, mid: 12, high: 38, tempC: -11 },
        { timeLabel: "23:00", low: 12, mid: 15, high: 30, tempC: -12 },
        { timeLabel: "00:00", low: 9, mid: 10, high: 25, tempC: -12 },
        { timeLabel: "01:00", low: 14, mid: 16, high: 28, tempC: -13 },
        { timeLabel: "02:00", low: 18, mid: 20, high: 34, tempC: -13 },
      ],
      updatedAt: "Demo preset",
      source: "demo",
    },
    aurora: {
      bz: -5.4,
      bt: 7.8,
      speed: 495,
      density: 6.2,
      kp: 3.3,
      activityLabel: "Active",
      updatedAt: "Demo preset",
      source: "demo",
    },
    forceDarkPreview: true,
  },
  overcast: {
    id: "overcast",
    name: "Valley Overcast",
    shortLabel: "Overcast",
    description: "Thick low stratus over Abisko despite active solar wind",
    weather: {
      temperatureC: -5,
      windSpeedMs: 6.4,
      windDirectionDeg: 280,
      clouds: {
        low: 88,
        mid: 74,
        high: 52,
        total: 94,
      },
      nextHoursCloudSummary: "Low deck persisting; partial breaks possible after 01:30",
      hourlyForecast: [
        { timeLabel: "21:00", low: 88, mid: 74, high: 52, tempC: -5 },
        { timeLabel: "22:00", low: 85, mid: 70, high: 50, tempC: -5 },
        { timeLabel: "23:00", low: 80, mid: 65, high: 48, tempC: -6 },
        { timeLabel: "00:00", low: 72, mid: 58, high: 44, tempC: -6 },
        { timeLabel: "01:00", low: 54, mid: 45, high: 40, tempC: -7 },
        { timeLabel: "02:00", low: 46, mid: 38, high: 35, tempC: -7 },
      ],
      updatedAt: "Demo preset",
      source: "demo",
    },
    aurora: {
      bz: -3.2,
      bt: 6.1,
      speed: 460,
      density: 5.1,
      kp: 3.0,
      activityLabel: "Active",
      updatedAt: "Demo preset",
      source: "demo",
    },
    forceDarkPreview: true,
  },
  storm: {
    id: "storm",
    name: "Geomagnetic Storm",
    shortLabel: "Storm (G2)",
    description: "Strong southward Bz, fast solar wind, and crystal-clear sky",
    weather: {
      temperatureC: -16,
      windSpeedMs: 2.1,
      windDirectionDeg: 230,
      clouds: {
        low: 4,
        mid: 6,
        high: 18,
        total: 20,
      },
      nextHoursCloudSummary: "Crystal clear across the entire valley tonight",
      hourlyForecast: [
        { timeLabel: "21:00", low: 4, mid: 6, high: 18, tempC: -16 },
        { timeLabel: "22:00", low: 3, mid: 5, high: 15, tempC: -16 },
        { timeLabel: "23:00", low: 5, mid: 6, high: 14, tempC: -17 },
        { timeLabel: "00:00", low: 4, mid: 4, high: 12, tempC: -17 },
        { timeLabel: "01:00", low: 6, mid: 7, high: 16, tempC: -18 },
        { timeLabel: "02:00", low: 8, mid: 8, high: 18, tempC: -18 },
      ],
      updatedAt: "Demo preset",
      source: "demo",
    },
    aurora: {
      bz: -14.8,
      bt: 17.2,
      speed: 675,
      density: 11.4,
      kp: 6.0,
      activityLabel: "Strong Storm",
      updatedAt: "Demo preset",
      source: "demo",
    },
    forceDarkPreview: true,
  },
};

export const DEMO_SCENARIO_LIST: DemoScenario[] = [
  DEMO_SCENARIOS["blue-hole"],
  DEMO_SCENARIOS.overcast,
  DEMO_SCENARIOS.storm,
];
