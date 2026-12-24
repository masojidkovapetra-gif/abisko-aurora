import * as SunCalc from "suncalc";
import type { AstronomyData } from "./types";

export const ABISKO_COORDS = {
  lat: 68.355,
  lon: 18.784,
};

function isValidDate(d: Date | null | undefined): d is Date {
  return d instanceof Date && !Number.isNaN(d.getTime());
}

export function formatAbiskoTime(date: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Stockholm",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
}

export function formatAbiskoDate(date: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Stockholm",
    weekday: "short",
    day: "numeric",
    month: "short",
  }).format(date);
}

function getMoonPhaseName(phase: number): string {
  if (phase < 0.03 || phase >= 0.97) return "New Moon";
  if (phase < 0.22) return "Waxing Crescent";
  if (phase < 0.28) return "First Quarter";
  if (phase < 0.47) return "Waxing Gibbous";
  if (phase < 0.53) return "Full Moon";
  if (phase < 0.72) return "Waning Gibbous";
  if (phase < 0.78) return "Last Quarter";
  return "Waning Crescent";
}

function getMoonPhotoNote(illuminationPct: number, moonIsUp: boolean): string {
  if (!moonIsUp) {
    return "The Moon is below the horizon right now — maximum contrast for faint aurora curtains, though snowy peaks will stay dark in photos.";
  }
  if (illuminationPct < 15) {
    return "Very low moonlight keeps the sky pitch-dark for subtle greens and reds. Use a longer shutter if you want detail on snowy slopes.";
  }
  if (illuminationPct <= 60) {
    return "Sweet-spot moonlight: gentle enough to keep aurora vivid while naturally lighting Lake Torneträsk and the snow-covered peaks of Lapporten.";
  }
  return "Bright moonlight acts like a natural studio light on the snow and mountains. Faint aurora looks softer to the eye, but cameras still capture rich green ribbons over glowing peaks.";
}

function getSkyState(sunAltDeg: number): {
  skyState: AstronomyData["skyState"];
  isDarkEnough: boolean;
} {
  if (sunAltDeg <= -18) return { skyState: "Dark Sky", isDarkEnough: true };
  if (sunAltDeg <= -12)
    return { skyState: "Astronomical Twilight", isDarkEnough: true };
  if (sunAltDeg <= -10)
    return { skyState: "Nautical Twilight", isDarkEnough: true };
  if (sunAltDeg <= -6)
    return { skyState: "Nautical Twilight", isDarkEnough: false };
  if (sunAltDeg <= 0) return { skyState: "Civil Twilight", isDarkEnough: false };
  return { skyState: "Daylight", isDarkEnough: false };
}

export function computeAbiskoAstronomy(now: Date = new Date()): AstronomyData {
  const { lat, lon } = ABISKO_COORDS;

  // suncalc v2 returns altitude directly in degrees (-90° to +90°)
  const sunPos = SunCalc.getPosition(now, lat, lon);
  const sunAltitudeDeg = Number(sunPos.altitude.toFixed(1));
  const { skyState, isDarkEnough } = getSkyState(sunAltitudeDeg);

  const times = SunCalc.getTimes(now, lat, lon);
  const solarNoonPos = isValidDate(times.solarNoon)
    ? SunCalc.getPosition(times.solarNoon, lat, lon)
    : sunPos;
  const nadirPos = isValidDate(times.nadir)
    ? SunCalc.getPosition(times.nadir, lat, lon)
    : sunPos;

  const isPolarNight = solarNoonPos.altitude < -0.5;
  const isMidnightSun = nadirPos.altitude > -0.5;

  const moonIllum = SunCalc.getMoonIllumination(now);
  const moonPos = SunCalc.getMoonPosition(now, lat, lon);
  const moonAltitudeDeg = Number(moonPos.altitude.toFixed(1));
  const moonIlluminationPct = Math.round(moonIllum.fraction * 100);
  const moonIsUp = moonAltitudeDeg > 0;

  const moonTimes = SunCalc.getMoonTimes(now, lat, lon);

  const twilightSchedule: AstronomyData["twilightSchedule"] = [];

  if (isPolarNight) {
    twilightSchedule.push({
      label: "Polar Night",
      time: "All Day",
      detail: "Sun stays below the horizon at 68.35° N",
    });
    if (isValidDate(times.nauticalDawn) && isValidDate(times.nauticalDusk)) {
      twilightSchedule.push({
        label: "Midday Blue Glow",
        time: `${formatAbiskoTime(times.nauticalDawn)}–${formatAbiskoTime(times.nauticalDusk)}`,
        detail: "Soft southern horizon glow around solar noon",
      });
    }
    if (isValidDate(times.night)) {
      twilightSchedule.push({
        label: "Deep Astronomical Dark",
        time: formatAbiskoTime(times.night),
        detail: "Full starfield and faintest aurora visible",
      });
    }
  } else if (isMidnightSun) {
    twilightSchedule.push({
      label: "Midnight Sun",
      time: "All Night",
      detail: "Sky stays too bright for aurora until late August",
    });
  } else {
    if (isValidDate(times.sunset)) {
      twilightSchedule.push({
        label: "Sunset",
        time: formatAbiskoTime(times.sunset),
        detail: "Civil twilight begins",
      });
    }
    if (isValidDate(times.nauticalDusk)) {
      twilightSchedule.push({
        label: "Aurora Window Opens",
        time: formatAbiskoTime(times.nauticalDusk),
        detail: "Sun reaches −12° — bright aurora becomes visible",
      });
    }
    if (isValidDate(times.night)) {
      twilightSchedule.push({
        label: "Full Darkness",
        time: formatAbiskoTime(times.night),
        detail: "Sun below −18° — peak sky contrast",
      });
    }
    if (isValidDate(times.nightEnd)) {
      twilightSchedule.push({
        label: "First Astronomical Dawn",
        time: formatAbiskoTime(times.nightEnd),
        detail: "Sky gradually brightens toward morning",
      });
    }
  }

  if (moonTimes.alwaysUp) {
    twilightSchedule.push({
      label: "Moon Visibility",
      time: "All Night",
      detail: `${getMoonPhaseName(moonIllum.phase)} stays above horizon`,
    });
  } else if (moonTimes.alwaysDown) {
    twilightSchedule.push({
      label: "Moon Visibility",
      time: "Below Horizon",
      detail: "No moonlight tonight — darkest sky background",
    });
  } else {
    const rise = isValidDate(moonTimes.rise)
      ? formatAbiskoTime(moonTimes.rise)
      : "—";
    const set = isValidDate(moonTimes.set)
      ? formatAbiskoTime(moonTimes.set)
      : "—";
    twilightSchedule.push({
      label: "Moonrise / Moonset",
      time: `${rise} / ${set}`,
      detail: `${getMoonPhaseName(moonIllum.phase)} (${moonIlluminationPct}% lit)`,
    });
  }

  return {
    localTimeStr: formatAbiskoTime(now),
    localDateStr: formatAbiskoDate(now),
    sunAltitudeDeg,
    skyState,
    isDarkEnough,
    isPolarNight,
    isMidnightSun,
    moonFraction: moonIllum.fraction,
    moonIlluminationPct,
    moonPhaseName: getMoonPhaseName(moonIllum.phase),
    moonPhaseRatio: moonIllum.phase,
    moonAltitudeDeg,
    moonIsUp,
    moonPhotoNote: getMoonPhotoNote(moonIlluminationPct, moonIsUp),
    twilightSchedule,
  };
}
