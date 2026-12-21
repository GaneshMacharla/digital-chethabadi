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
    emoji: "🧿",
    label: "Evil Eye Charm",
    shortHint: "Anti-dishti classic",
    defaultSize: 64,
    sound: "stamp",
  },
  {
    id: "lemon",
    emoji: "🍋",
    label: "Sacred Lemon",
    shortHint: "Sour nimbu energy",
    defaultSize: 54,
    sound: "stamp",
  },
  {
    id: "red-chilli",
    emoji: "🌶️",
    label: "Red Chilli",
    shortHint: "Extra spicy dishti",
    defaultSize: 54,
    sound: "fire",
  },
  {
    id: "voodoo-pin",
    emoji: "📌",
    label: "Voodoo Pin",
    shortHint: "Poke anywhere!",
    defaultSize: 48,
    sound: "pin",
  },
  {
    id: "kumkum",
    emoji: "🔴",
    label: "Kumkum Dot",
    shortHint: "Forehead bottu",
    defaultSize: 38,
    sound: "stamp",
  },
  {
    id: "laser-eyes",
    emoji: "👁️",
    label: "Hypno Eye",
    shortHint: "Staring intensely",
    defaultSize: 56,
    sound: "zap",
  },
  {
    id: "camphor",
    emoji: "🔥",
    label: "Camphor Fire",
    shortHint: "Dramatic flames",
    defaultSize: 60,
    sound: "fire",
  },
  {
    id: "coconut",
    emoji: "🥥",
    label: "Coconut",
    shortHint: "Smash for drama",
    defaultSize: 58,
    sound: "coconut",
  },
  {
    id: "marigold",
    emoji: "🌼",
    label: "Marigold",
    shortHint: "Festival swag",
    defaultSize: 52,
    sound: "stamp",
  },
  {
    id: "skull",
    emoji: "💀",
    label: "Spooky Skull",
    shortHint: "Peak cinema vibes",
    defaultSize: 60,
    sound: "stamp",
  },
  {
    id: "black-thread",
    emoji: "🖤",
    label: "Nalla Dhaaram",
    shortHint: "Classic black charm",
    defaultSize: 46,
    sound: "stamp",
  },
  {
    id: "lightning",
    emoji: "⚡",
    label: "Thunder Bolt",
    shortHint: "Cue dramatic BGM",
    defaultSize: 62,
    sound: "zap",
  },
];

export const AURA_FILTERS: AuraFilterDef[] = [
  {
    id: "normal",
    label: "Normal",
    cssFilter: "none",
    tintColor: "transparent",
    badge: "Clean",
  },
  {
    id: "blood-moon",
    label: "Blood Moon",
    cssFilter: "contrast(1.25) saturate(1.4) sepia(0.35) hue-rotate(-35deg)",
    tintColor: "rgba(220, 38, 38, 0.28)",
    badge: "Classic",
  },
  {
    id: "villain-bw",
    label: "Villain B&W",
    cssFilter: "grayscale(1) contrast(1.45) brightness(0.9)",
    tintColor: "rgba(0, 0, 0, 0.2)",
    badge: "Flashback",
  },
  {
    id: "haunted-green",
    label: "Ghost Green",
    cssFilter: "contrast(1.2) saturate(1.2) hue-rotate(70deg) brightness(0.95)",
    tintColor: "rgba(16, 185, 129, 0.22)",
    badge: "Spooky",
  },
  {
    id: "deep-fried",
    label: "Deep-Fried",
    cssFilter: "contrast(1.9) saturate(2.8) brightness(1.08)",
    tintColor: "rgba(245, 158, 11, 0.16)",
    badge: "Meme",
  },
];

export const FUNNY_CURSES: string[] = [
  "May their Wi-Fi buffer at 99% forever",
  "May both sides of their pillow always stay warm",
  "May their samosa be lukewarm with zero chutney",
  "May they step on a tiny wet spot while wearing fresh socks",
  "May their crush reply with just 'k'",
  "May a single mosquito buzz near their ear only at 2 AM",
  "May they hit every single red light when already late",
  "May their code fail because of one invisible semicolon",
  "May the auto anna always ask for double meter",
  "May their tea always be either boiling lava or ice cold",
  "May their phone charger only work at a 47° angle",
  "May their Netflix password randomly ask for verification",
];

export const RITUAL_CHANTS: string[] = [
  "Consulting Babaji on WhatsApp…",
  "Scanning target aura for Monday energy…",
  "Deploying 3 lemons & 7 extra-spicy chillies…",
  "Cueing overly dramatic Telugu cinema thunder…",
  "Uploading mild inconvenience to the universe…",
  "Buffering karma… please hold (99%)…",
];

export const DISHTI_CHANTS: string[] = [
  "Waving virtual camphor in circles…",
  "Sprinkling digital rock salt & red chillies…",
  "Reversing buffering Wi-Fi energy…",
  "Target aura now 100% sparkling clean!",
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
    dataUrl: makeSvgDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">
        <defs>
          <radialGradient id="bg" cx="50%" cy="45%" r="65%">
            <stop offset="0%" stop-color="#312e81"/>
            <stop offset="100%" stop-color="#0f172a"/>
          </radialGradient>
        </defs>
        <rect width="800" height="800" fill="url(#bg)"/>
        <circle cx="400" cy="360" r="220" fill="#1e293b" stroke="#475569" stroke-width="6"/>
        <rect x="230" y="390" width="340" height="110" rx="22" fill="#e2e8f0"/>
        <rect x="250" y="410" width="300" height="70" rx="14" fill="#0f172a"/>
        <circle cx="305" cy="445" r="10" fill="#ef4444"/>
        <circle cx="345" cy="445" r="10" fill="#f59e0b"/>
        <circle cx="385" cy="445" r="10" fill="#334155"/>
        <circle cx="425" cy="445" r="10" fill="#334155"/>
        <rect x="290" y="250" width="18" height="150" rx="9" fill="#94a3b8" transform="rotate(-12 299 400)"/>
        <rect x="492" y="250" width="18" height="150" rx="9" fill="#94a3b8" transform="rotate(12 501 400)"/>
        <path d="M350 265 Q400 225 450 265" stroke="#ef4444" stroke-width="10" fill="none" stroke-linecap="round"/>
        <path d="M315 225 Q400 160 485 225" stroke="#ef4444" stroke-width="10" fill="none" stroke-linecap="round" opacity="0.5"/>
        <line x1="365" y1="295" x2="435" y2="365" stroke="#ef4444" stroke-width="14" stroke-linecap="round"/>
        <line x1="435" y1="295" x2="365" y2="365" stroke="#ef4444" stroke-width="14" stroke-linecap="round"/>
        <text x="400" y="595" font-family="Arial, sans-serif" font-weight="900" font-size="44" fill="#f8fafc" text-anchor="middle">NO INTERNET</text>
        <text x="400" y="645" font-family="Arial, sans-serif" font-weight="600" font-size="26" fill="#94a3b8" text-anchor="middle">Connected (Buffering since 2019)</text>
      </svg>
    `),
  },
  {
    id: "monday-alarm",
    label: "Monday 6 AM",
    emoji: "⏰",
    dataUrl: makeSvgDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">
        <defs>
          <radialGradient id="bg2" cx="50%" cy="45%" r="65%">
            <stop offset="0%" stop-color="#7c2d12"/>
            <stop offset="100%" stop-color="#1c1917"/>
          </radialGradient>
        </defs>
        <rect width="800" height="800" fill="url(#bg2)"/>
        <rect x="170" y="210" width="460" height="290" rx="44" fill="#09090b" stroke="#f59e0b" stroke-width="10"/>
        <text x="400" y="385" font-family="monospace" font-weight="900" font-size="112" fill="#ef4444" text-anchor="middle">06:00</text>
        <text x="400" y="452" font-family="Arial, sans-serif" font-weight="800" font-size="34" fill="#fbbf24" text-anchor="middle">AM • MONDAY</text>
        <text x="400" y="595" font-family="Arial, sans-serif" font-weight="900" font-size="42" fill="#fef3c7" text-anchor="middle">PUBLIC ENEMY #1</text>
        <text x="400" y="645" font-family="Arial, sans-serif" font-weight="600" font-size="25" fill="#fdba74" text-anchor="middle">Snooze button didn't save you</text>
      </svg>
    `),
  },
  {
    id: "buggy-code",
    label: "Buggy Code",
    emoji: "🐛",
    dataUrl: makeSvgDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">
        <defs>
          <linearGradient id="bg3" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#1e1b4b"/>
            <stop offset="100%" stop-color="#09090b"/>
          </linearGradient>
        </defs>
        <rect width="800" height="800" fill="url(#bg3)"/>
        <rect x="110" y="170" width="580" height="360" rx="26" fill="#0f172a" stroke="#ef4444" stroke-width="6"/>
        <circle cx="155" cy="215" r="10" fill="#ef4444"/>
        <circle cx="190" cy="215" r="10" fill="#f59e0b"/>
        <circle cx="225" cy="215" r="10" fill="#22c55e"/>
        <text x="155" y="295" font-family="monospace" font-weight="700" font-size="30" fill="#f87171">TypeError: undefined</text>
        <text x="155" y="345" font-family="monospace" font-weight="600" font-size="26" fill="#cbd5e1">is not a function</text>
        <text x="155" y="405" font-family="monospace" font-weight="600" font-size="24" fill="#fbbf24">at line 1 (on Friday 5:59 PM)</text>
        <text x="155" y="465" font-family="monospace" font-weight="600" font-size="22" fill="#94a3b8">// worked on my machine</text>
        <text x="400" y="610" font-family="Arial, sans-serif" font-weight="900" font-size="40" fill="#f8fafc" text-anchor="middle">PROD IS DOWN</text>
        <text x="400" y="655" font-family="Arial, sans-serif" font-weight="600" font-size="25" fill="#f87171" text-anchor="middle">Send nimbu-mirchi to server room</text>
      </svg>
    `),
  },
  {
    id: "mosquito",
    label: "2 AM Mosquito",
    emoji: "🦟",
    dataUrl: makeSvgDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">
        <defs>
          <radialGradient id="bg4" cx="50%" cy="45%" r="65%">
            <stop offset="0%" stop-color="#3f3f46"/>
            <stop offset="100%" stop-color="#09090b"/>
          </radialGradient>
        </defs>
        <rect width="800" height="800" fill="url(#bg4)"/>
        <circle cx="400" cy="360" r="190" fill="#18181b" stroke="#facc15" stroke-width="8" stroke-dasharray="18 12"/>
        <text x="400" y="410" font-family="Arial, sans-serif" font-size="185" text-anchor="middle">🦟</text>
        <text x="400" y="595" font-family="Arial, sans-serif" font-weight="900" font-size="42" fill="#fef08a" text-anchor="middle">BZZZZZZZZZ</text>
        <text x="400" y="645" font-family="Arial, sans-serif" font-weight="600" font-size="25" fill="#d4d4d8" text-anchor="middle">Only near your ear when lights are off</text>
      </svg>
    `),
  },
];