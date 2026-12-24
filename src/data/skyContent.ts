export interface SkyObject {
  name: string;
  type: "Constellation" | "Planet" | "Star" | "Cluster";
  direction: string;
  altitude: string;
  highlight: string;
}

export const TONIGHT_SKY_OBJECTS: SkyObject[] = [
  {
    name: "Polaris & Ursa Minor",
    type: "Star",
    direction: "Due North · High",
    altitude: "68° up",
    highlight:
      "At Abisko's 68.35° N latitude, the North Star sits remarkably high overhead — almost straight up compared to mid-latitudes.",
  },
  {
    name: "Cassiopeia (The W)",
    type: "Constellation",
    direction: "High Overhead",
    altitude: "65°–85° up",
    highlight:
      "Easy bright 'W' shape sitting right in the Milky Way band; never sets in Abisko and makes a great focus target for cameras.",
  },
  {
    name: "Big Dipper (Ursa Major)",
    type: "Constellation",
    direction: "North–Northeast",
    altitude: "40°–70° up",
    highlight:
      "Follow the two outer bowl stars upward to find Polaris. When aurora arcs rise above the Big Dipper, a substorm is building.",
  },
  {
    name: "Orion & The Belt",
    type: "Constellation",
    direction: "South · Low",
    altitude: "10°–25° up",
    highlight:
      "In winter, Orion skims low over the southern peaks behind STF Turiststation. Look for reddish Betelgeuse and icy-blue Rigel.",
  },
  {
    name: "Pleiades (Seven Sisters)",
    type: "Cluster",
    direction: "South–Southwest",
    altitude: "35°–45° up",
    highlight:
      "A crisp miniature dipper of blue-white stars — unmistakable with the naked eye on clear Abisko nights.",
  },
  {
    name: "Jupiter",
    type: "Planet",
    direction: "East to South",
    altitude: "25°–40° up",
    highlight:
      "Steady, brilliant ivory-white beacon (planets don't twinkle like stars). Easiest bright target to nail manual camera focus.",
  },
];

export interface AuroraColorLayer {
  altitude: string;
  colorName: string;
  gas: string;
  swatchHex: string;
  description: string;
}

export const AURORA_ALTITUDE_LAYERS: AuroraColorLayer[] = [
  {
    altitude: "200 – 400 km",
    colorName: "Crimson Red",
    gas: "High-altitude Oxygen",
    swatchHex: "#EF4444",
    description:
      "High, sparse oxygen atoms glow deep red during strong geomagnetic storms — often forming a tall ruby crown above green curtains.",
  },
  {
    altitude: "100 – 200 km",
    colorName: "Classic Aurora Green",
    gas: "Excited Oxygen",
    swatchHex: "#34D399",
    description:
      "The signature Northern Lights color and the wavelength human eyes detect best in low light. Visible even during quiet nights in Abisko.",
  },
  {
    altitude: "80 – 100 km",
    colorName: "Pink & Violet Rim",
    gas: "Fast Nitrogen",
    swatchHex: "#E879F9",
    description:
      "Only energetic storm particles punch this deep into the atmosphere, painting a crisp electric pink-magenta fringe along the bottom edge of fast curtains.",
  },
];

export const AURORA_SHAPES = [
  {
    name: "Quiet Arc",
    tag: "Most Common",
    detail:
      "A smooth, calm east-to-west ribbon low across Lake Torneträsk. Often looks pale whitish-grey at first until your eyes adapt or your phone captures it.",
  },
  {
    name: "Rayed Curtain",
    tag: "Active",
    detail:
      "Vertical piano-key pillars shimmering along the arc as magnetic energy intensifies. Moves noticeably over 10–30 seconds.",
  },
  {
    name: "Corona",
    tag: "Overhead Peak",
    detail:
      "When curtains sweep straight overhead, perspective makes parallel rays seem to explode outward from a single crown point above your head.",
  },
  {
    name: "Pulsating Patches",
    tag: "Late Night",
    detail:
      "Soft clouds of light rhythmically blinking on and off every few seconds — usually appearing after midnight following a bright breakup.",
  },
];

export const BLUE_HOLE_STEPS = [
  {
    step: "1",
    title: "Moist Atlantic Air Arrives",
    detail:
      "Prevailing westerly winds push damp, cloud-heavy air inland from the Norwegian Sea near Narvik.",
  },
  {
    step: "2",
    title: "Mountain Barrier Forces Snowfall",
    detail:
      "The 1,500m+ Scandes peaks west of Abisko (around Riksgränsen) force the air upward, cooling it so moisture dumps as heavy snow on the western slopes.",
  },
  {
    step: "3",
    title: "Dry Air Drops Into Abisko",
    detail:
      "As the dried air descends down into the Abisko valley and across Lake Torneträsk, warming compresses away low clouds — carving a clear circular gap called the Blue Hole.",
  },
];
