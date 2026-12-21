import { SAMPLE_PHOTO_SVG } from "./sample-photos";

export type PropId =
  | "nimbu-mirchi"
  | "voodoo-pin"
  | "kumkum"
  | "red-chilli"
  | "coconut"
  | "camphor"
  | "laser-eyes"
  | "marigold"
  | "skull"
  | "black-thread"
  | "lemon"
  | "lightning";

export type SoundKind = "stamp" | "pin" | "coconut" | "fire" | "zap";

export interface RitualPropDef {
  id: PropId;
  emoji: string;
  label: string;
  shortHint: string;
  defaultSize: number;
  sound: SoundKind;
}

export interface PlacedProp {
  uid: string;
  propId: PropId;
  /** Normalized 0..100 coordinates relative to stage width/height */
  x: number;
  y: number;
  /** Scale multiplier (0.5..2.5) */
  scale: number;
  rotation: number;
}

export type AuraFilterId =
  | "normal"
  | "villain-bw"
  | "blood-moon"
  | "haunted-green"
  | "deep-fried";

export interface AuraFilterDef {
  id: AuraFilterId;
  label: string;
  cssFilter: string;
  tintColor: string;
  badge: string;
}

export const RITUAL_PROPS: RitualPropDef[] = [
  {
    id: "nimbu-mirchi",
    emoji: "🍋",
    label: "Nimmakaya Mirchi",
    shortHint: "Gummam ki kattu",
    defaultSize: 64,
    sound: "stamp",
  },
  {
    id: "lemon",
    emoji: "🍋",
    label: "Kumkuma Nimmakaya",
    shortHint: "Naalugu rodla koodali",
    defaultSize: 54,
    sound: "stamp",
  },
  {
    id: "red-chilli",
    emoji: "🌶️",
    label: "Endu Mirchi",
    shortHint: "Khammam kaaram",
    defaultSize: 54,
    sound: "fire",
  },
  {
    id: "voodoo-pin",
    emoji: "📌",
    label: "Soodi",
    shortHint: "Ekkada kavalante akkada",
    defaultSize: 48,
    sound: "pin",
  },
  {
    id: "kumkum",
    emoji: "🔴",
    label: "Kumkuma",
    shortHint: "Erra podi kuppa",
    defaultSize: 38,
    sound: "stamp",
  },
  {
    id: "laser-eyes",
    emoji: "👹",
    label: "Dishti Bomma",
    shortHint: "Kotha illu protection",
    defaultSize: 56,
    sound: "zap",
  },
  {
    id: "camphor",
    emoji: "🔥",
    label: "Karpuram",
    shortHint: "Harathi manta",
    defaultSize: 60,
    sound: "fire",
  },
  {
    id: "coconut",
    emoji: "🥥",
    label: "Kobbari Chippa",
    shortHint: "Kotti pagalakottu",
    defaultSize: 58,
    sound: "coconut",
  },
  {
    id: "marigold",
    emoji: "🌼",
    label: "Banti Puvvu",
    shortHint: "Jatara swag",
    defaultSize: 52,
    sound: "stamp",
  },
  {
    id: "skull",
    emoji: "🪆",
    label: "Gudda Bomma",
    shortHint: "Soodulu guchina bomma",
    defaultSize: 60,
    sound: "pin",
  },
  {
    id: "black-thread",
    emoji: "🖤",
    label: "Nalla Daaram",
    shortHint: "Ammamma special",
    defaultSize: 46,
    sound: "stamp",
  },
  {
    id: "lightning",
    emoji: "🥚",
    label: "Kodi Guddu",
    shortHint: "Kumkuma pusina guddu",
    defaultSize: 62,
    sound: "coconut",
  },
];

export const AURA_FILTERS: AuraFilterDef[] = [
  {
    id: "normal",
    label: "Normal ga",
    cssFilter: "none",
    tintColor: "transparent",
    badge: "Clean",
  },
  {
    id: "blood-moon",
    label: "Amavasya Red",
    cssFilter: "contrast(1.25) saturate(1.4) sepia(0.35) hue-rotate(-35deg)",
    tintColor: "rgba(220, 38, 38, 0.28)",
    badge: "Classic",
  },
  {
    id: "villain-bw",
    label: "Old Villain B&W",
    cssFilter: "grayscale(1) contrast(1.45) brightness(0.9)",
    tintColor: "rgba(0, 0, 0, 0.2)",
    badge: "Flashback",
  },
  {
    id: "haunted-green",
    label: "Dayyam Green",
    cssFilter: "contrast(1.2) saturate(1.2) hue-rotate(70deg) brightness(0.95)",
    tintColor: "rgba(16, 185, 129, 0.22)",
    badge: "Spooky",
  },
  {
    id: "deep-fried",
    label: "Mirchi Bajji Fried",
    cssFilter: "contrast(1.9) saturate(2.8) brightness(1.08)",
    tintColor: "rgba(245, 158, 11, 0.16)",
    badge: "Meme",
  },
];

export const FUNNY_CURSES: string[] = [
  "Wi-Fi 99% daggare eppudu aagipovali ra bey",
  "Biryani lo leg piece kakunda only aloo raavali",
  "Irani chai eppudu challaga raavali, Osmania biscuit lekunda",
  "Crush 'hmm' ani matrame reply ivvali",
  "Mehdipatnam signal lo roju green light miss avvali",
  "Metro door saripoga mukham meeda moosukovali",
  "Auto anna eppudu 'meter ledu bhai, 200 ivvu' anali",
  "Raatri 2 ki okka doma chevi daggara paata paadali",
  "Mirchi bajji lo mirchi lekunda only senaga pindi raavali",
  "Code lo okka semicolon kanipinchakunda dobbali",
  "Phone charger 47° angle lo matrame pani cheyyali",
  "Friday 6 PM ki manager 'quick call' pettali",
  "Ameerpet traffic lo bandi reserve ki raavali",
];

export const RITUAL_CHANTS: string[] = [
  "Babaji tho WhatsApp lo consult chestunnam…",
  "Target aura lo Monday pareshani scan chestunnam…",
  "3 nimmakayalu & 7 Khammam mirchilu deploy…",
  "Mass Telugu cinema urumu BGM ready…",
  "Chinna pareshani universe ki upload avtundi…",
  "Karma buffering… konchem aagu bey (99%)…",
];

export const DISHTI_CHANTS: string[] = [
  "Virtual karpuram tho dishti teestunnam…",
  "Uppu, endu mirchi tho digital dishti teestunnam…",
  "Buffering Wi-Fi energy reverse chestunnam…",
  "Target aura ippudu 100% kirak clean!",
];

export interface SampleTarget {
  id: string;
  label: string;
  emoji: string;
  dataUrl: string;
}

function makeSvgDataUrl(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.trim())}`;
}

export const SAMPLE_TARGETS: SampleTarget[] = [
  {
    id: "wifi-router",
    label: "Slow Wi-Fi",
    emoji: "📶",
    dataUrl: makeSvgDataUrl(SAMPLE_PHOTO_SVG["wifi-router"]),
  },
  {
    id: "traffic-signal",
    label: "Hyd Red Signal",
    emoji: "🚦",
    dataUrl: makeSvgDataUrl(SAMPLE_PHOTO_SVG["traffic-signal"]),
  },
  {
    id: "buggy-code",
    label: "Buggy Code",
    emoji: "🐛",
    dataUrl: makeSvgDataUrl(SAMPLE_PHOTO_SVG["buggy-code"]),
  },
  {
    id: "mosquito",
    label: "2 AM Mosquito",
    emoji: "🦟",
    dataUrl: makeSvgDataUrl(SAMPLE_PHOTO_SVG["mosquito"]),
  },
];