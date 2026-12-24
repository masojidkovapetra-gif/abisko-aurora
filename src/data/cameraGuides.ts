export type DeviceId = "iphone" | "android" | "camera";

export interface DevicePreset {
  id: DeviceId;
  label: string;
  subtitle: string;
  quickSettings: { label: string; value: string }[];
  steps: string[];
  proTip: string;
}

export const DEVICE_PRESETS: Record<DeviceId, DevicePreset> = {
  iphone: {
    id: "iphone",
    label: "iPhone",
    subtitle: "iPhone 12–16 / Pro",
    quickSettings: [
      { label: "Lens", value: "1x Main (f/1.6–1.8)" },
      { label: "Night Mode", value: "Max (3s hand / 10–30s tripod)" },
      { label: "Flash & Live", value: "Both OFF" },
      { label: "Exposure (EV)", value: "−0.3 to −0.7" },
    ],
    steps: [
      "Open Camera on the standard 1x lens (avoid 0.5x Ultra Wide unless the aurora is very bright — 1x gathers far more light).",
      "Tap the yellow Night Mode moon icon and slide the timer all the way right to Max (3–10s handheld, up to 30s when completely still on a tripod).",
      "Tap the top chevron (^), turn Flash OFF, turn Live Photos OFF, and set a 3-second timer so your finger doesn't shake the shot.",
      "Tap a bright star or distant mountain ridge, then slide the little sun icon slightly downward to keep the night sky deep dark instead of muddy grey.",
    ],
    proTip:
      "On iPhone Pro models, turn on Apple ProRAW (12MP) in Settings → Camera → Formats for dramatically cleaner green tones and less noise.",
  },
  android: {
    id: "android",
    label: "Android",
    subtitle: "Pixel / Galaxy / OnePlus",
    quickSettings: [
      { label: "Mode", value: "Night Sight / Pro Mode" },
      { label: "ISO (Pro)", value: "1600 – 3200" },
      { label: "Shutter (Pro)", value: "4s – 8s (2s if dancing)" },
      { label: "Focus", value: "Manual ∞ (Infinity)" },
    ],
    steps: [
      "For quick handheld shots, use Night Sight (Pixel) or Night Mode (Samsung) on the main 1x lens with Flash OFF.",
      "For sharper curtains, switch to Pro / Expert RAW mode: set Focus to Manual Infinity (∞ / mountain icon) and White Balance to 3800K–4200K.",
      "Start with ISO 1600 and a 5-second shutter on a tripod or leaned against a snowbank. Use a 2–3s self-timer.",
      "If stars look slightly blurry, pull Manual Focus back a tiny fraction from the very end of the slider.",
    ],
    proTip:
      "Google Pixel Astrophotography mode (4-minute stack) blurs fast-moving aurora into green fog — tap the shutter early at 10–15 seconds or use standard Night Sight.",
  },
  camera: {
    id: "camera",
    label: "Mirrorless / DSLR",
    subtitle: "Manual wide-angle setup",
    quickSettings: [
      { label: "Aperture", value: "f/1.4 – f/2.8 (wide open)" },
      { label: "ISO", value: "1600 – 3200" },
      { label: "Shutter", value: "2s – 8s (by speed)" },
      { label: "White Balance", value: "3600K – 4000K (RAW)" },
    ],
    steps: [
      "Shoot in RAW + Manual mode with Image Stabilization (IBIS / VR / OSS) turned OFF on your tripod.",
      "Switch lens to Manual Focus, enable Live View, zoom digitally 10x onto a bright star or distant Abisko Östra light, and twist until the dot is pinpoint sharp.",
      "Tape the focus ring down with a small strip of tape so cold gloves don't bump it.",
      "Check your histogram after the first frame — aim for a clean peak in the left-third without clipping bright green pillars.",
    ],
    proTip:
      "Before stepping back into a warm STF cabin, seal your cold camera inside a zip-lock bag so indoor condensation forms on the outside of the bag instead of your sensor.",
  },
};

export interface ChecklistItem {
  id: string;
  label: string;
  detail: string;
}

export const PRE_SHOOT_CHECKLIST: ChecklistItem[] = [
  {
    id: "flash-off",
    label: "Flash & Live Photos OFF",
    detail: "Flash only lights up nearby snow and ruins everyone's night vision.",
  },
  {
    id: "night-max",
    label: "Night Mode set to Max",
    detail: "Slide exposure up to 3–10s (or 15–30s if locked on a tripod).",
  },
  {
    id: "timer-3s",
    label: "3-second self-timer ON",
    detail: "Eliminates shake right after your gloved finger taps the shutter.",
  },
  {
    id: "ev-down",
    label: "Lower exposure slider slightly",
    detail: "Nudge brightness down (−0.3 to −0.7 EV) for rich, non-washed skies.",
  },
  {
    id: "stabilize",
    label: "Stabilize your phone",
    detail: "Use a mini tripod, lean on a wooden railing, or rest against your backpack.",
  },
];

export interface ShutterProfile {
  id: string;
  level: number;
  label: string;
  auroraBehavior: string;
  shutterRange: string;
  isoSuggestion: string;
  phoneTip: string;
  why: string;
}

export const SHUTTER_PROFILES: ShutterProfile[] = [
  {
    id: "faint-arc",
    level: 0,
    label: "Faint Horizon Glow",
    auroraBehavior: "Barely visible grey-green band low over Torneträsk",
    shutterRange: "8 – 15 sec",
    isoSuggestion: "ISO 3200",
    phoneTip: "Tripod mandatory — let Night Mode reach 10s+",
    why: "Slow, dim aurora barely moves, so long exposures pull out green color your eyes can't see yet.",
  },
  {
    id: "steady-ribbon",
    level: 1,
    label: "Steady Green Arc",
    auroraBehavior: "Clear glowing ribbon gently drifting across the sky",
    shutterRange: "4 – 6 sec",
    isoSuggestion: "ISO 1600 – 2500",
    phoneTip: "Night Mode 3–5s (brace elbows against ribs or railing)",
    why: "Balances crisp vertical rays with enough light to illuminate snowy mountains below.",
  },
  {
    id: "active-curtains",
    level: 2,
    label: "Active Rippling Curtains",
    auroraBehavior: "Bright undulating curtains folding with visible rays",
    shutterRange: "1.5 – 3 sec",
    isoSuggestion: "ISO 1600",
    phoneTip: "Shorten Night Mode to 2–3s so rays don't smear",
    why: "Longer than 4 seconds blurs bright folding curtains into a flat green cloud.",
  },
  {
    id: "fast-corona",
    level: 3,
    label: "Fast Dancing Corona",
    auroraBehavior: "Explosive overhead storm with pink/violet lower edges",
    shutterRange: "0.5 – 1.5 sec",
    isoSuggestion: "ISO 800 – 1600",
    phoneTip: "1s Night Mode or standard photo — even 4K video works!",
    why: "Freezes razor-sharp spikes and magenta edges during a peak Abisko substorm.",
  },
];

export const BATTERY_SURVIVAL_TIPS = [
  {
    title: "Inner Jacket Pocket",
    detail: "At −15°C, an exposed lithium phone battery can drop from 60% to 0% in 12 minutes. Keep your phone inside your inner chest pocket between shots.",
  },
  {
    title: "Hand Warmer Sandwich",
    detail: "Slip a chemical hand warmer into the same inner pocket as your phone or spare camera battery — never tape it directly onto the screen.",
  },
  {
    title: "Low Power + Airplane Mode",
    detail: "Weak cellular reception near Lake Torneträsk makes phones burn battery hunting for signal. Airplane Mode + Low Power Mode doubles outdoor runtime (this app works offline).",
  },
  {
    title: "Bring a Short Powerbank Cable",
    detail: "Keep a compact powerbank warm in your jacket and plug in before your battery dips below 30% — frozen batteries refuse to fast-charge.",
  },
];
