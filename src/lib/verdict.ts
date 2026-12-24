import type {
  AstronomyData,
  AuroraSnapshot,
  VerdictResult,
  WeatherSnapshot,
} from "./types";

/**
 * Translates MET Norway cloud layers, NOAA solar wind, and local darkness
 * into ultra-simple, friendly plain English for Abisko visitors.
 */
export function evaluateVerdict(
  weather: WeatherSnapshot,
  aurora: AuroraSnapshot,
  astronomy: AstronomyData,
  ignoreDaylight = false
): VerdictResult {
  const { low, mid, high } = weather.clouds;
  const { bz, speed, kp } = aurora;

  // Low & mid clouds block aurora; thin high clouds let it shine through.
  const blockingCloud = Math.max(low, Math.round(mid * 0.85));
  const skiesClear = blockingCloud <= 35;
  const skiesPatchy = blockingCloud > 35 && blockingCloud <= 65;

  const isStorm = bz <= -10 || kp >= 5.0 || (bz <= -7 && speed >= 580);
  const isActive = bz <= -3 || kp >= 3.0 || speed >= 480;
  const isModerate = bz <= -1 || kp >= 2.0 || speed >= 400;

  if (!ignoreDaylight && !astronomy.isDarkEnough) {
    return {
      tone: "wait",
      statusLabel: "Wait for Dark",
      headline: "Too bright right now — wait for dusk",
      subline:
        "You need a dark sky to see the Northern Lights. Check back once twilight fades.",
      where:
        "Stay warm indoors and pick an easy spot in the Spots tab for tonight.",
      how: "Set up your phone in the Camera tab now so your hands stay warm later.",
      why: `The sky is still in ${astronomy.skyState.toLowerCase()}. Low clouds are ${low}% right now.`,
      compass: {
        headingDeg: 0,
        primaryLabel: "North",
        landmark: "Over Lake Torneträsk",
        elevationNote: "Look above the northern shoreline once it gets dark",
        spreadArcDeg: 55,
      },
    };
  }

  if (!skiesClear && !skiesPatchy) {
    return {
      tone: "poor",
      statusLabel: "Stay Warm Inside",
      headline: "Cloudy right now — wait 20 minutes",
      subline:
        "Thick low clouds are hiding the sky, even though aurora energy is active above them.",
      where:
        "Stay warm indoors and check the live Abisko webcam before putting on boots.",
      how: "Abisko's 'Blue Hole' can open a sudden clear gap over Lake Torneträsk — check again soon.",
      why: `Low clouds are ${low}% and mid clouds are ${mid}%. Northern Lights energy is ${aurora.activityLabel.toLowerCase()} above the clouds.`,
      compass: {
        headingDeg: 10,
        primaryLabel: "North",
        landmark: "Watch gaps over Torneträsk",
        elevationNote: "Clear breaks usually open first over the lake",
        spreadArcDeg: 45,
      },
    };
  }

  if (isStorm && skiesClear) {
    return {
      tone: "go",
      statusLabel: "Go Outside Now!",
      headline: "Go outside now — strong show overhead",
      subline:
        "Clear skies and a strong Northern Lights storm. Expect bright moving curtains right above your head.",
      where:
        "Step right outside! Even STF Backyard Knoll (4 min) or Östra Village Knoll (6 min) has a great view.",
      how: "Look straight up first, then toward Lapporten (SE) and North. Use fast 1–2s phone photos.",
      why: `Almost no low clouds (${low}%) and strong storm energy (Kp ${kp.toFixed(1)}, solar wind ${Math.round(speed)} km/s).`,
      compass: {
        headingDeg: 135,
        primaryLabel: "Straight Up & SE",
        landmark: "Overhead + Lapporten",
        elevationNote: "Look straight up — curtains may sweep across the whole sky",
        spreadArcDeg: 150,
      },
    };
  }

  if (skiesClear && isActive) {
    const highNote =
      high >= 30
        ? ` High clouds (${high}%) are very thin and won't block the lights.`
        : "";
    return {
      tone: "go",
      statusLabel: "Go Outside Now",
      headline: "Go outside now — clear sky & active lights",
      subline:
        "Great conditions in Abisko! Clear valley skies and active Northern Lights energy right now.",
      where:
        "Walk to Lake Torneträsk Shore, North Side Tundra Rise, or Abisko Östra Harbor for an open north view.",
      how: "Turn on Red Night Mode, wait 10 minutes for your eyes to adjust, and face North. Take a 3-second phone shot to spot faint green glow.",
      why: `Low clouds are only ${low}% and mid clouds ${mid}%.${highNote} Aurora energy is ${aurora.activityLabel.toLowerCase()} (Kp ${kp.toFixed(1)}).`,
      compass: {
        headingDeg: 5,
        primaryLabel: "North",
        landmark: "Over Lake Torneträsk",
        elevationNote: "Look halfway up the northern sky over the lake",
        spreadArcDeg: 72,
      },
    };
  }

  if (skiesPatchy && (isActive || isStorm)) {
    return {
      tone: "wait",
      statusLabel: "Worth a Quick Look",
      headline: "Some clouds — watch for clear gaps",
      subline:
        "Northern Lights energy is active, and open patches are drifting through the clouds.",
      where:
        "Choose a close spot (under 10 min) like STF Backyard Knoll so you can warm up easily.",
      how: "Look toward dark clear openings above Lake Torneträsk — green arcs often shine right through the gaps.",
      why: `Low clouds are ${low}% and mid clouds ${mid}%, with ${aurora.activityLabel.toLowerCase()} aurora energy (Kp ${kp.toFixed(1)}).`,
      compass: {
        headingDeg: 0,
        primaryLabel: "North",
        landmark: "Gaps over Torneträsk",
        elevationNote: "Watch open patches above the northern horizon",
        spreadArcDeg: 60,
      },
    };
  }

  if (skiesClear && isModerate) {
    return {
      tone: "go",
      statusLabel: "Clear Sky Watch",
      headline: "Clear sky — look for a soft green arc",
      subline:
        "Space weather is calm, but Abisko sits right under the aurora zone so gentle green ribbons still appear.",
      where:
        "Pick a dark spot away from streetlights, like Lake Torneträsk Shore or Östra Harbor.",
      how: "Look low over the northern horizon. If a pale grey band looks like a cloud, take a 5-second phone photo — cameras show the green immediately.",
      why: `Low clouds are just ${low}% (great visibility). Activity is gentle (Kp ${kp.toFixed(1)}), and clear skies matter most in Abisko.`,
      compass: {
        headingDeg: 0,
        primaryLabel: "North",
        landmark: "Low over Torneträsk",
        elevationNote: "Look just above the distant northern mountains",
        spreadArcDeg: 52,
      },
    };
  }

  return {
    tone: "wait",
    statusLabel: "Quiet Right Now",
    headline: "Calm sky — check again in 30 minutes",
    subline:
      "The sky is quiet at the moment, but Northern Lights in Abisko can wake up in 15 minutes.",
    where: "Stay warm indoors or take a quick peek from STF Backyard Knoll.",
    how: "Tap Refresh in 20–30 minutes to see if solar energy picks up.",
    why: `Low clouds are ${low}% and aurora activity is quiet (Kp ${kp.toFixed(1)}).`,
    compass: {
      headingDeg: 0,
      primaryLabel: "North",
      landmark: "Over Lake Torneträsk",
      elevationNote: "Watch low along the northern horizon",
      spreadArcDeg: 45,
    },
  };
}
