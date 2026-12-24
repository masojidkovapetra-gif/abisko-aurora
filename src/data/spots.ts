import type { AuroraSpot } from "@/lib/types";

export const SPOT_POSITIONS: Record<string, { x: number; y: number; num: number }> = {
  "stf-backyard-knoll": { x: 176, y: 224, num: 1 },
  "kungsleden-portal-meadow": { x: 132, y: 266, num: 2 },
  "abisko-canyon-rim": { x: 86, y: 194, num: 3 },
  "north-side-tundra-rise": { x: 204, y: 158, num: 4 },
  "tornetrask-stf-shore": { x: 238, y: 102, num: 5 },
  "ostra-village-knoll": { x: 438, y: 256, num: 6 },
  "ostra-harbor-pier": { x: 474, y: 130, num: 7 },
  "ostra-east-meadow": { x: 548, y: 212, num: 8 },
};

export const ABISKO_SPOTS: AuroraSpot[] = [
  {
    id: "stf-backyard-knoll",
    name: "STF Backyard Knoll",
    area: "Abisko Turiststation",
    categories: ["small-hills", "under-10-min", "near-stf"],
    walkMinutes: 4,
    difficulty: "Very Easy",
    surface: "Packed snow path, gentle rise",
    lookDirection: "North, Overhead & Southeast (Lapporten)",
    lightPollution: "Moderate",
    coordinates: { lat: 68.3545, lng: 18.7825 },
    summary:
      "A small, gentle rise just steps away from the main STF buildings. Ideal on very cold nights when you want a quick open view above the roofline without a long walk.",
    photoTip:
      "Stand with the station buildings behind you so window lights don't wash out your lens.",
    safetyNote:
      "Use a red light or dim screen—many guests gather right here when activity starts.",
  },
  {
    id: "kungsleden-portal-meadow",
    name: "Kungsleden Portal Meadow",
    area: "Abisko Turiststation",
    categories: ["under-10-min", "near-stf"],
    walkMinutes: 4,
    difficulty: "Very Easy",
    surface: "Flat, well-trodden snow",
    lookDirection: "Overhead & Southeast toward the mountains",
    lightPollution: "Moderate",
    coordinates: { lat: 68.3536, lng: 18.7818 },
    summary:
      "Flat open clearing right beside the famous wooden Kungsleden trailhead arch. Zero climbing required and easy to reach in standard winter boots.",
    photoTip:
      "Frame the wooden trail arch in the foreground—it adds instant depth when the aurora arcs overhead.",
    safetyNote:
      "Step slightly off the main path so hikers passing through don't ruin your exposure with headlamps.",
  },
  {
    id: "abisko-canyon-rim",
    name: "Abisko Canyon Rim Path",
    area: "Abisko Turiststation",
    categories: ["under-10-min", "near-stf"],
    walkMinutes: 7,
    difficulty: "Easy",
    surface: "Packed snow trail and wooden boardwalk",
    lookDirection: "North over the valley & Overhead",
    lightPollution: "Low",
    coordinates: { lat: 68.3558, lng: 18.7795 },
    summary:
      "An easy walk to the edge of the frozen Abiskojåkka canyon. Darker than the station courtyard with dramatic snowy pines and cliffs nearby.",
    photoTip:
      "Works best on moonlit nights when the snow along the canyon walls softly lights up.",
    safetyNote:
      "Stay strictly on the marked path and behind railings—snowdrifts can hide steep drops into the gorge.",
  },
  {
    id: "north-side-tundra-rise",
    name: "North Side Tundra Rise",
    area: "Abisko Turiststation",
    categories: ["small-hills", "under-10-min", "near-stf"],
    walkMinutes: 7,
    difficulty: "Easy",
    surface: "Underpass walkway + gentle snowy mound",
    lookDirection: "North & West across the open tundra",
    lightPollution: "Low",
    coordinates: { lat: 68.3572, lng: 18.7848 },
    summary:
      "Just past the pedestrian underpass on the lake side of the E10 and railway. This small open rise blocks station glare behind you without needing to walk all the way to the windy shore.",
    photoTip:
      "Angle slightly away from the E10 corridor to avoid occasional car headlights streaking across your shot.",
    safetyNote:
      "The underpass and slopes can get slick—microspikes or grippy winter soles help.",
  },
  {
    id: "tornetrask-stf-shore",
    name: "Lake Torneträsk Shore (STF Beach)",
    area: "Abisko Turiststation",
    categories: ["near-stf"],
    walkMinutes: 12,
    difficulty: "Easy",
    surface: "Groomed trail down to rocky/snowy shoreline",
    lookDirection: "Wide North Horizon & East toward Lapporten",
    lightPollution: "Very Low",
    coordinates: { lat: 68.3602, lng: 18.7865 },
    summary:
      "Abisko's classic wide-open viewing spot right on the edge of Lake Torneträsk. Unobstructed views of low northern arcs that trees block elsewhere.",
    photoTip:
      "Watch for mirror reflections on the lake in early season (Nov–Dec) before full freeze-over.",
    safetyNote:
      "Open shoreline is noticeably windier and colder than the village. Never walk onto lake ice unless locally confirmed safe.",
  },
  {
    id: "ostra-village-knoll",
    name: "Abisko Östra Village Knoll",
    area: "Abisko Östra",
    categories: ["small-hills", "under-10-min", "abisko-ostra"],
    walkMinutes: 6,
    difficulty: "Very Easy",
    surface: "Gentle snowy slope just above village streets",
    lookDirection: "North over Torneträsk & Southeast toward Lapporten",
    lightPollution: "Low",
    coordinates: { lat: 68.3484, lng: 18.8332 },
    summary:
      "A low, easily walkable hillside right on the edge of Abisko Östra. Climbing just a few meters lifts you above direct streetlight glare while keeping you minutes from warmth.",
    photoTip:
      "Turn southeast if the aurora expands overhead—you get a clean silhouette of the U-shaped Lapporten valley.",
    safetyNote:
      "Wear reflectors if walking along village roads to reach the rise.",
  },
  {
    id: "ostra-harbor-pier",
    name: "Abisko Östra Harbor & Pier",
    area: "Abisko Östra",
    categories: ["abisko-ostra"],
    walkMinutes: 14,
    difficulty: "Easy",
    surface: "Flat plowed road and snow path to the marina",
    lookDirection: "Full 180° North Horizon + Lapporten (SE)",
    lightPollution: "Very Low",
    coordinates: { lat: 68.3561, lng: 18.8355 },
    summary:
      "Flat, straightforward walk from Abisko Östra down to the small boat harbor on Lake Torneträsk. One of the darkest accessible spots without booking a tour.",
    photoTip:
      "Snow-covered boats and the pier make great foreground silhouettes without needing any artificial lighting.",
    safetyNote:
      "Bring an extra warm layer—wind sweeps straight across the lake here. Keep off thin early-season ice.",
  },
  {
    id: "ostra-east-meadow",
    name: "East Meadow Edge",
    area: "Abisko Östra",
    categories: ["under-10-min", "abisko-ostra"],
    walkMinutes: 8,
    difficulty: "Very Easy",
    surface: "Flat packed snow path away from village lights",
    lookDirection: "North, Northeast & Southeast",
    lightPollution: "Low",
    coordinates: { lat: 68.3502, lng: 18.8415 },
    summary:
      "A quiet, flat open stretch on the eastern edge of Abisko Östra. Great backup when the main harbor feels crowded with groups.",
    photoTip:
      "Wide-angle lens (0.5x on phones if aurora is bright, 1x if faint) captures both the birch trees and full sky arcs.",
    safetyNote:
      "Stay clear of active snowmobile tracks and keep reflectors visible near the E10.",
  },
];

export const SPOT_SAFETY_NOTES = [
  {
    title: "Avoid E10 Car Headlights",
    body: "The E10 highway cuts between Abisko Turiststation, Abisko Östra, and Lake Torneträsk. Walk past the pedestrian underpass or turn your back to the road so passing trucks don't reset your night vision or streak your photo.",
  },
  {
    title: "Red-Light Headlamp Etiquette",
    body: "Keep white headlamps off once you reach a viewpoint. Switch to a red LED or point your dimmed phone toward the snow—one bright white beam ruins 20 minutes of dark adaptation for everyone nearby.",
  },
  {
    title: "Lake Torneträsk Ice Safety",
    body: "Torneträsk is deep and freezes late (often not solid until January or February). Stay on the snowy shore or harbor pier unless local STF staff confirm the ice track is open and safe.",
  },
  {
    title: "Cold Weather Standing Tips",
    body: "Standing still in −15°C feels far colder than walking. Stand on a foam pad or packed dry snow instead of bare rock, wear loose warm boots with toe room, and step back indoors for 10 minutes before your toes go numb.",
  },
];
