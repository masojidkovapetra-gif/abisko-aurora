import type {
  AstronomyData,
  AuroraSnapshot,
  VerdictCheck,
  VerdictResult,
  WeatherSnapshot,
} from "./types";

/**
 * Honest 3-Gate Verdict Engine for Abisko (68.35° N):
 * You can ONLY reliably see Northern Lights when ALL 3 align:
 *   1. Sky is truly dark (sun below -10°)
 *   2. Low & mid clouds aren't blocking the sky
 *   3. Real-time solar wind magnetic field (Bz) is southward & feeding aurora
 *
 * Never promises "Go outside now" when Bz is northward/calm, sky is bright,
 * clouds are thick, or live feeds couldn't be verified.
 */
export function evaluateVerdict(
  weather: WeatherSnapshot,
  aurora: AuroraSnapshot,
  astronomy: AstronomyData,
  ignoreDaylight = false
): VerdictResult {
  const { low, mid, high } = weather.clouds;
  const { bz, speed, kp } = aurora;

  // Combine low + mid clouds honestly (thin high clouds mostly let aurora through,
  // though very dense high cirrus >= 80% slightly reduces clarity)
  const blockingCloud = Math.min(100, low + Math.round(mid * 0.65));
  const openSkyPct = Math.max(0, 100 - blockingCloud);
  const skiesClear = blockingCloud <= 35;
  const skiesPatchy = blockingCloud > 35 && blockingCloud <= 65;

  // Real-time Bz is the primary gate; lagging 3h Kp alone cannot trigger "Go Now!"
  const isRealStorm =
    bz <= -9 ||
    (bz <= -6 && speed >= 550) ||
    (bz <= -4.5 && kp >= 5.0 && speed >= 520);
  const isRealActive =
    bz <= -3.0 || (bz <= -2.0 && speed >= 500) || (bz <= -2.0 && kp >= 4.0);
  const isWeakOrCalm = !isRealStorm && !isRealActive;

  const isDark = ignoreDaylight || astronomy.isDarkEnough;
  const bzText = `${bz > 0 ? "+" : ""}${bz.toFixed(1)} nT`;

  const darkCheck: VerdictCheck = isDark
    ? {
        label: "Darkness",
        value: ignoreDaylight ? "Night Preview" : "Dark Sky",
        status: "pass",
      }
    : {
        label: "Darkness",
        value: `Too Bright (${astronomy.sunAltitudeDeg}°)`,
        status: "fail",
      };

  const skyCheck: VerdictCheck = skiesClear
    ? { label: "Sky Clarity", value: `${openSkyPct}% Clear`, status: "pass" }
    : skiesPatchy
      ? { label: "Sky Clarity", value: `Patchy (${openSkyPct}%)`, status: "warn" }
      : { label: "Sky Clarity", value: `Cloudy (${blockingCloud}%)`, status: "fail" };

  const shortBz = `${bz > 0 ? "+" : ""}${bz.toFixed(1)}`;
  const solarCheck: VerdictCheck = isRealStorm
    ? { label: "Aurora Now", value: `Storm (${shortBz})`, status: "pass" }
    : isRealActive
      ? { label: "Aurora Now", value: `Active (${shortBz})`, status: "pass" }
      : {
          label: "Aurora Now",
          value: bz >= 0 ? `Quiet (${shortBz})` : `Weak (${shortBz})`,
          status: bz >= 0.5 ? "fail" : "warn",
        };

  const checks: VerdictCheck[] = [darkCheck, skyCheck, solarCheck];

  // Gate 0: Unverified fallback data — be upfront, never fake a "Go Outside Now"
  if (weather.source === "fallback" && aurora.source === "fallback") {
    return {
      tone: "wait",
      skyVisual: isDark ? "stars" : "daylight",
      statusLabel: "Checking Live Data",
      headline: "Live forecast could not be loaded yet",
      subline:
        "Check your connection and tap Refresh — we won't tell you to go outside without real sky data.",
      checks: [
        darkCheck,
        { label: "Sky Clarity", value: "Offline", status: "warn" },
        { label: "Aurora Now", value: "Offline", status: "warn" },
      ],
      where:
        "Wait indoors or glance out the window toward Lake Torneträsk while reconnecting.",
      how: "Tap Refresh above once you have signal, or use the Spots / Photo / Sky tabs offline.",
      why: "Both live MET Norway weather and NOAA solar wind feeds are temporarily unreachable.",
      compass: {
        headingDeg: 0,
        primaryLabel: "North",
        landmark: "Over Lake Torneträsk",
        elevationNote: "Scan the northern horizon once live data connects",
        spreadArcDeg: 55,
      },
    };
  }

  // Gate 1: Daylight / Bright Twilight / Midnight Sun
  if (!isDark) {
    const seasonalNote = astronomy.isMidnightSun
      ? "At 68.35° N the sky stays bright all night in late spring and summer (aurora season is September–March)."
      : "The sun is still too high to see Northern Lights. Wait until the sky reaches deep darkness (sun below −10°).";

    return {
      tone: "poor",
      skyVisual: "daylight",
      statusLabel: "Too Bright Now",
      headline: "No aurora visible — sky is too bright",
      subline: seasonalNote,
      checks,
      where:
        "Stay warm indoors or scout an easy viewpoint in the Spots tab for after dark.",
      how: "Check the Sky → Tonight tab to see when darkness begins, and set up your phone in the Photo tab.",
      why: `Current sky is ${astronomy.skyState} (sun at ${astronomy.sunAltitudeDeg}°). Even active aurora cannot be seen in bright sky.`,
      compass: {
        headingDeg: 0,
        primaryLabel: "North",
        landmark: "Over Lake Torneträsk",
        elevationNote: "Look North over the lake once the sky turns fully dark",
        spreadArcDeg: 50,
      },
    };
  }

  // Gate 2: Thick Low / Mid Clouds Blocking Sky
  if (!skiesClear && !skiesPatchy) {
    return {
      tone: "poor",
      skyVisual: "cloudy",
      statusLabel: "Too Cloudy Now",
      headline: "Stay inside — low clouds blocking the sky",
      subline:
        "Thick low or mid clouds cover the Abisko valley right now. Check the 6-hour forecast below for clearer hours.",
      checks,
      where:
        "Stay warm indoors and check the live Abisko webcam before putting on winter gear.",
      how: "Watch the Next 6 Hours forecast strip below — Abisko's Blue Hole can open a sudden clear break over Lake Torneträsk.",
      why: `Low clouds are ${low}% and mid clouds are ${mid}% (blocking ${blockingCloud}% of the sky). Real-time Bz is ${bzText} (Kp ${kp.toFixed(1)}).`,
      compass: {
        headingDeg: 10,
        primaryLabel: "North",
        landmark: "Watch gaps over Torneträsk",
        elevationNote: "Clear breaks usually open first right above the lake",
        spreadArcDeg: 45,
      },
    };
  }

  // Gate 3: Dark & Clear (or Patchy), BUT Real-Time Solar Wind Bz is Northward / Weak
  if (isWeakOrCalm) {
    const kpNote =
      kp >= 4.0
        ? ` Note: Kp (${kp.toFixed(1)}) reflects earlier activity, while real-time magnetic Bz is currently ${bzText} (too weak/northward for bright curtains right now).`
        : "";
    return {
      tone: "wait",
      skyVisual: "stars",
      statusLabel: "Quiet Right Now",
      headline:
        bz >= 0
          ? "No active aurora right now — magnetic field is closed"
          : "Quiet right now — low chance of visible aurora",
      subline:
        "Skies are dark and fairly open, but real-time solar wind (Bz) is not feeding bright aurora at this moment. Wait for Bz to drop below −3 nT.",
      checks,
      where:
        "Wait warm indoors, or only take a brief peek from a close spot like STF Backyard Knoll (4 min).",
      how: "Check again in 20–30 minutes (or check the live Abisko webcam in Technical Details) to see if Bz flips negative.",
      why: `Real-time Bz is ${bzText} and solar wind is ${Math.round(speed)} km/s.${kpNote} Low clouds are ${low}% and mid clouds ${mid}%.`,
      compass: {
        headingDeg: 0,
        primaryLabel: "North",
        landmark: "Low over Torneträsk",
        elevationNote: "If anything appears right now, it will be a very faint low northern glow",
        spreadArcDeg: 48,
      },
    };
  }

  // Patchy clouds + Real active/storm aurora
  if (skiesPatchy) {
    return {
      tone: "wait",
      skyVisual: "aurora",
      statusLabel: "Worth a Quick Look",
      headline: "Patchy clouds — aurora active in clear gaps",
      subline:
        "Real-time solar wind is southward and active, so green aurora can shine through open breaks between clouds.",
      checks,
      where:
        "Pick an under-10-minute spot like STF Backyard Knoll or East Meadow Edge so you can warm up easily.",
      how: "Look for dark clear patches above Lake Torneträsk — bright green arcs often peek right through the gaps.",
      why: `Real-time Bz is southward at ${bzText} (${Math.round(speed)} km/s, Kp ${kp.toFixed(1)}), with patchy low (${low}%) and mid (${mid}%) clouds.`,
      compass: {
        headingDeg: 0,
        primaryLabel: "North",
        landmark: "Clear gaps over Torneträsk",
        elevationNote: "Watch open sky patches above the northern shoreline",
        spreadArcDeg: 60,
      },
    };
  }

  // ALL 3 GATES PASS: Dark + Clear + Real Storm
  if (isRealStorm) {
    return {
      tone: "go",
      skyVisual: "storm",
      statusLabel: "Go Outside Now!",
      headline: "Go outside now — strong aurora storm active",
      subline:
        "Dark sky, clear valley view, and strongly southward solar wind right now. High chance of bright moving curtains overhead.",
      checks,
      where:
        "Step right outside! Even STF Backyard Knoll (4 min) or Abisko Östra Village Knoll (6 min) gives an overhead view.",
      how: "Look straight up first, then toward Lapporten (SE) and North. Use fast 1–2s phone photos so moving rays stay sharp.",
      why: `All 3 conditions align: dark sky, low clouds ${low}% / mid ${mid}%, and strong southward Bz at ${bzText} with ${Math.round(speed)} km/s wind (Kp ${kp.toFixed(1)}).`,
      compass: {
        headingDeg: 135,
        primaryLabel: "Up & SE",
        landmark: "Overhead + Lapporten",
        elevationNote: "Look straight up — curtains may sweep across the whole sky",
        spreadArcDeg: 145,
      },
    };
  }

  // ALL 3 GATES PASS: Dark + Clear + Active Southward Bz
  const highNote =
    high >= 75
      ? ` High clouds (${high}%) are thin but dense enough to slightly soften faint glow.`
      : high >= 30
        ? ` Thin high clouds (${high}%) let aurora shine through.`
        : "";

  return {
    tone: "go",
    skyVisual: "aurora",
    statusLabel: "Go Outside Now",
    headline: "Go outside now — clear sky & active aurora",
    subline:
      "All 3 conditions align: dark sky, clear low clouds, and active southward solar wind over Abisko.",
    checks,
    where:
      "Walk to Lake Torneträsk Shore, North Side Tundra Rise, or Abisko Östra Harbor for a clean view North.",
    how: "Turn on Red Night Mode, wait 10 minutes for your eyes to adjust, and face North. Take a 3-second phone shot to spot subtle green ribbons.",
    why: `Low clouds ${low}%, mid ${mid}%.${highNote} Real-time Bz is southward at ${bzText} (${Math.round(speed)} km/s, Kp ${kp.toFixed(1)}).`,
    compass: {
      headingDeg: 5,
      primaryLabel: "North",
      landmark: "Over Lake Torneträsk",
      elevationNote: "Look halfway up the northern sky over Lake Torneträsk",
      spreadArcDeg: 72,
    },
  };
}
