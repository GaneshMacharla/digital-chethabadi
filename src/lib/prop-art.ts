import type { PropId } from "./chethabadi-data";

/**
 * Hand-drawn style SVG illustrations for each ritual prop.
 * All art uses a 120x120 viewBox and is served as data URLs so it works
 * both in the DOM (<img>) and when drawn onto the export canvas.
 */

const svg = (body: string, defs = "") =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 120 120"><defs>${defs}</defs>${body}</svg>`;

const LEMON_GRAD = `
  <radialGradient id="lem" cx="38%" cy="32%" r="75%">
    <stop offset="0%" stop-color="#fffbd0"/>
    <stop offset="35%" stop-color="#fde047"/>
    <stop offset="80%" stop-color="#d4a514"/>
    <stop offset="100%" stop-color="#8a6a08"/>
  </radialGradient>`;

const KUMKUM_GRAD = `
  <radialGradient id="kum" cx="45%" cy="40%" r="70%">
    <stop offset="0%" stop-color="#ff3b4a"/>
    <stop offset="60%" stop-color="#c1121f"/>
    <stop offset="100%" stop-color="#6b0710"/>
  </radialGradient>`;

const GRAIN = `
  <filter id="grain" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="2" seed="4"/>
    <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.35 0"/>
    <feComposite in2="SourceGraphic" operator="in"/>
    <feBlend in="SourceGraphic" mode="multiply"/>
  </filter>`;

const lemonShape = (cx: number, cy: number, rx: number, ry: number) =>
  `M${cx - rx} ${cy} C${cx - rx} ${cy - ry * 1.05} ${cx + rx} ${cy - ry * 1.05} ${cx + rx} ${cy}
   C${cx + rx} ${cy + ry * 1.05} ${cx - rx} ${cy + ry * 1.05} ${cx - rx} ${cy} Z`;

const greenChilli = (x: number, y: number, angle: number) =>
  `<g transform="translate(${x} ${y}) rotate(${angle})">
    <path d="M-4 0 C-5 10 -3 22 3 34 C4 24 5 12 4 0 Z" fill="url(#chg)" stroke="#1f3d0c" stroke-width="0.7"/>
    <path d="M-1.5 3 C-2 12 -1 20 2 28" stroke="#dcedc8" stroke-width="1" fill="none" opacity="0.55"/>
    <path d="M-4 0 C-2 -3 2 -3 4 0 Z" fill="#4e5d23"/>
  </g>`;

function marigold(): string {
  let petals = "";
  const rings = [
    { r: 30, n: 22, len: 11, col: "#e86a0c" },
    { r: 23, n: 18, len: 10, col: "#f08a12" },
    { r: 16, n: 14, len: 9, col: "#f7a21b" },
    { r: 9, n: 10, len: 7, col: "#fbbf24" },
  ];
  for (const ring of rings) {
    for (let i = 0; i < ring.n; i++) {
      const a = (i / ring.n) * 360 + ring.r * 3;
      petals += `<g transform="rotate(${a.toFixed(1)} 60 60)">
        <path d="M60 ${60 - ring.r - ring.len / 2}
          c-5 2 -6 ${ring.len} 0 ${ring.len + 4}
          c6 -4 5 ${-ring.len - 2} 0 ${-ring.len - 4} Z"
          fill="${ring.col}" stroke="#9a3c05" stroke-width="0.5"/>
      </g>`;
    }
  }
  return svg(
    `<ellipse cx="62" cy="66" rx="40" ry="38" fill="#000" opacity="0.25"/>${petals}
     <circle cx="60" cy="60" r="5" fill="#b45309"/>`
  );
}

function needle(): string {
  return svg(
    `<g transform="rotate(-38 60 60)">
      <path d="M60 6 L62.4 20 L62.4 104 L60 114 L57.6 104 L57.6 20 Z" fill="url(#steel)" stroke="#475569" stroke-width="0.6"/>
      <ellipse cx="60" cy="16" rx="1.2" ry="5" fill="#1e293b"/>
      <path d="M59 16 C40 22 46 40 30 46 C22 49 18 58 24 64" stroke="#b91c1c" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      <path d="M61 15 C70 10 78 18 74 26" stroke="#b91c1c" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      <line x1="61.4" y1="24" x2="61.4" y2="100" stroke="#fff" stroke-width="0.8" opacity="0.8"/>
    </g>`,
    `<linearGradient id="steel" x1="0" x2="1">
      <stop offset="0" stop-color="#64748b"/><stop offset="0.45" stop-color="#f1f5f9"/>
      <stop offset="0.6" stop-color="#cbd5e1"/><stop offset="1" stop-color="#475569"/>
    </linearGradient>`
  );
}

function dishtiBomma(): string {
  return svg(
    `<ellipse cx="60" cy="64" rx="50" ry="50" fill="#000" opacity="0.3"/>
     <path d="M22 30 L14 6 L36 22 Z M98 30 L106 6 L84 22 Z" fill="#1c1917" stroke="#facc15" stroke-width="1.2"/>
     <circle cx="60" cy="60" r="46" fill="url(#face)" stroke="#7c2d12" stroke-width="2"/>
     <path d="M26 40 Q40 26 54 40" stroke="#111" stroke-width="6" fill="none" stroke-linecap="round"/>
     <path d="M66 40 Q80 26 94 40" stroke="#111" stroke-width="6" fill="none" stroke-linecap="round"/>
     <circle cx="41" cy="52" r="12" fill="#fff" stroke="#111" stroke-width="2"/>
     <circle cx="79" cy="52" r="12" fill="#fff" stroke="#111" stroke-width="2"/>
     <circle cx="43" cy="53" r="6" fill="#111"/><circle cx="77" cy="53" r="6" fill="#111"/>
     <circle cx="45" cy="51" r="1.8" fill="#fff"/><circle cx="79" cy="51" r="1.8" fill="#fff"/>
     <path d="M60 22 L60 34" stroke="#c1121f" stroke-width="5" stroke-linecap="round"/>
     <path d="M50 66 Q60 72 70 66" stroke="#7c2d12" stroke-width="3" fill="#b45309"/>
     <path d="M30 76 Q46 68 60 74 Q74 68 90 76 Q80 74 60 80 Q40 74 30 76 Z" fill="#111"/>
     <path d="M38 82 Q60 96 82 82 Q76 100 60 104 Q44 100 38 82 Z" fill="#450a0a"/>
     <path d="M52 88 Q60 112 68 88 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="1"/>
     <path d="M42 83 L46 94 L49 85 Z M78 83 L74 94 L71 85 Z" fill="#fefce8"/>`,
    `<radialGradient id="face" cx="45%" cy="38%" r="70%">
       <stop offset="0" stop-color="#fdba74"/><stop offset="0.7" stop-color="#ea580c"/><stop offset="1" stop-color="#9a3412"/>
     </radialGradient>`
  );
}

function camphor(): string {
  return svg(
    `<ellipse cx="60" cy="68" rx="46" ry="40" fill="url(#glow)"/>
     <ellipse cx="60" cy="100" rx="40" ry="10" fill="#000" opacity="0.35"/>
     <ellipse cx="60" cy="94" rx="38" ry="11" fill="url(#brass)" stroke="#78350f" stroke-width="1"/>
     <ellipse cx="60" cy="91" rx="30" ry="7" fill="#a16207"/>
     <path d="M48 90 L52 82 L68 82 L72 90 Z" fill="#f5f5f4" stroke="#d6d3d1" stroke-width="0.6"/>
     <path d="M60 18 C70 34 80 46 76 64 C73 78 66 84 60 84 C54 84 47 78 44 64 C41 50 52 40 60 18 Z" fill="url(#flameOut)"/>
     <path d="M60 40 C66 52 70 60 68 70 C66 78 63 82 60 82 C57 82 53 78 52 70 C51 62 55 54 60 40 Z" fill="url(#flameIn)"/>
     <ellipse cx="60" cy="74" rx="4" ry="7" fill="#fff" opacity="0.9"/>`,
    `<radialGradient id="glow"><stop offset="0" stop-color="#fbbf24" stop-opacity="0.55"/><stop offset="1" stop-color="#f97316" stop-opacity="0"/></radialGradient>
     <linearGradient id="brass" x1="0" x2="1"><stop offset="0" stop-color="#92400e"/><stop offset="0.5" stop-color="#facc15"/><stop offset="1" stop-color="#78350f"/></linearGradient>
     <linearGradient id="flameOut" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dc2626" stop-opacity="0.2"/><stop offset="0.45" stop-color="#f97316"/><stop offset="1" stop-color="#fbbf24"/></linearGradient>
     <linearGradient id="flameIn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fde047"/><stop offset="1" stop-color="#fffbeb"/></linearGradient>`
  );
}

function coconut(): string {
  return svg(
    `<ellipse cx="62" cy="104" rx="46" ry="8" fill="#000" opacity="0.35"/>
     <path d="M12 66 C10 108 110 108 108 66 Z" fill="url(#shell)" filter="url(#grain)"/><path d="M24 80 L20 86 M36 88 L34 95 M50 92 L49 100 M66 92 L68 100 M80 89 L83 96 M94 81 L99 87" stroke="#a16207" stroke-width="1.2" opacity="0.7"/>
     <path d="M20 74 C30 82 46 86 60 86 M60 88 C74 86 90 82 100 74" stroke="#3b1d0b" stroke-width="1" fill="none" opacity="0.6"/>
     <ellipse cx="60" cy="66" rx="48" ry="17" fill="#4a2a12"/>
     <ellipse cx="60" cy="66" rx="44" ry="14.5" fill="#fafaf9"/>
     <ellipse cx="60" cy="67" rx="36" ry="10" fill="#e7e5e4"/>
     <path d="M14 64 L22 60 L28 66 L36 59 L44 65 L52 58 L60 64 L68 58 L76 65 L84 59 L92 66 L98 60 L106 64" stroke="#3b1d0b" stroke-width="2" fill="none"/>
     <ellipse cx="60" cy="67" rx="8" ry="4" fill="url(#kum)"/>
     <ellipse cx="42" cy="68" rx="5" ry="2.5" fill="#eab308" opacity="0.9"/>
     <ellipse cx="78" cy="68" rx="5" ry="2.5" fill="#eab308" opacity="0.9"/>`,
    `<linearGradient id="shell" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7c4a21"/><stop offset="1" stop-color="#3b1d0b"/></linearGradient>${KUMKUM_GRAD}${GRAIN}`
  );
}

function guddaBomma(): string {
  const pin = (x1: number, y1: number, x2: number, y2: number, c: string) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#cbd5e1" stroke-width="1.6"/>
     <circle cx="${x1}" cy="${y1}" r="3.4" fill="${c}" stroke="#000" stroke-width="0.5"/>`;
  return svg(
    `<ellipse cx="60" cy="112" rx="34" ry="5" fill="#000" opacity="0.35"/>
     <path d="M60 8 C76 8 82 20 80 32 C79 38 75 42 70 44 L96 50 C104 52 104 62 96 62 L74 60 L78 100 C80 108 70 110 66 102 L60 84 L54 102 C50 110 40 108 42 100 L46 60 L24 62 C16 62 16 52 24 50 L50 44 C45 42 41 38 40 32 C38 20 44 8 60 8 Z"
       fill="url(#cloth)" stroke="#5b4326" stroke-width="1.4" filter="url(#grain)"/>
     <path d="M60 46 L60 82" stroke="#5b4326" stroke-width="1" stroke-dasharray="3 2"/>
     <path d="M50 22 L56 28 M56 22 L50 28 M64 22 L70 28 M70 22 L64 28" stroke="#1c1917" stroke-width="2.2" stroke-linecap="round"/>
     <path d="M52 36 Q60 32 68 36" stroke="#1c1917" stroke-width="1.6" fill="none" stroke-dasharray="2 1.5"/>
     <circle cx="60" cy="16" r="3" fill="url(#kum)"/>
     <ellipse cx="60" cy="60" rx="9" ry="6" fill="url(#kum)" opacity="0.85"/>
     ${pin(40, 40, 54, 54, "#dc2626")}${pin(82, 38, 68, 52, "#111")}${pin(30, 74, 48, 64, "#facc15")}${pin(92, 80, 74, 66, "#dc2626")}${pin(60, 98, 60, 80, "#111")}
     <path d="M48 12 C52 4 68 4 72 12" stroke="#111" stroke-width="2" fill="none"/>`,
    `<linearGradient id="cloth" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e3c99c"/><stop offset="1" stop-color="#a68350"/></linearGradient>${KUMKUM_GRAD}${GRAIN}`
  );
}

function blackThread(): string {
  return svg(
    `<path d="M60 20 C92 20 102 46 96 64 C90 84 70 96 52 94 C30 92 18 74 22 54 C26 34 42 20 60 20 Z"
       stroke="#0c0a09" stroke-width="5" fill="none" filter="url(#grain)"/>
     <path d="M60 20 C92 20 102 46 96 64 C90 84 70 96 52 94 C30 92 18 74 22 54 C26 34 42 20 60 20 Z"
       stroke="#a8a29e" stroke-width="1.4" fill="none" stroke-dasharray="3 4"/>
     <circle cx="60" cy="94" r="6" fill="#0c0a09"/>
     <circle cx="58" cy="92" r="1.6" fill="#78716c"/>
     <path d="M57 98 C54 106 48 110 44 116 M63 98 C66 106 72 110 76 116" stroke="#0c0a09" stroke-width="3.5" fill="none" stroke-linecap="round"/>
     <circle cx="60" cy="20" r="4" fill="url(#kum)"/>`,
    `${KUMKUM_GRAD}${GRAIN}`
  );
}

function egg(): string {
  return svg(
    `<ellipse cx="60" cy="108" rx="28" ry="6" fill="#000" opacity="0.35"/>
     <path d="M60 12 C82 12 92 52 92 72 C92 94 78 106 60 106 C42 106 28 94 28 72 C28 52 38 12 60 12 Z" fill="url(#shellE)"/>
     <path d="M40 58 C44 40 58 34 64 40 C56 44 48 54 46 70 Z" fill="#fde68a" opacity="0.85"/>
     <path d="M50 64 C56 58 68 60 70 70 C72 82 60 88 52 82 C46 78 46 70 50 64 Z" fill="url(#kum)" opacity="0.92"/>
     <circle cx="60" cy="40" r="3.5" fill="url(#kum)"/>
     <path d="M44 32 C46 24 52 20 56 20" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.8"/>`,
    `<radialGradient id="shellE" cx="40%" cy="35%" r="75%"><stop offset="0" stop-color="#fffdf7"/><stop offset="0.7" stop-color="#f1e7d3"/><stop offset="1" stop-color="#b8a481"/></radialGradient>${KUMKUM_GRAD}`
  );
}

export const PROP_ART: Record<PropId, string> = {
  "nimbu-mirchi": svg(
    `<line x1="60" y1="0" x2="60" y2="80" stroke="#0c0a09" stroke-width="1.6"/>
     <path d="M53 2 L67 1 L69 9 L62 13 L52 10 Z" fill="#1c1917" stroke="#44403c" stroke-width="0.6"/>
     ${greenChilli(52, 18, 14)}${greenChilli(68, 18, -14)}${greenChilli(47, 30, 22)}${greenChilli(73, 30, -22)}
     ${greenChilli(56, 26, 5)}${greenChilli(64, 26, -5)}${greenChilli(60, 34, 0)}
     <circle cx="60" cy="16" r="5" fill="#2e5e12"/>
     <ellipse cx="60" cy="116" rx="18" ry="3" fill="#000" opacity="0.3"/>
     <path d="${lemonShape(60, 92, 20, 17)}" fill="url(#lem)" stroke="#7a5a05" stroke-width="0.8"/>
     <path d="M40 92 L37 92 M80 92 L83 92" stroke="#a37c0a" stroke-width="3" stroke-linecap="round"/>
     <path d="M48 84 C52 79 58 77 62 77" stroke="#fffbd0" stroke-width="2.5" fill="none" stroke-linecap="round" opacity="0.8"/>`,
    `<linearGradient id="chg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8bc34a"/><stop offset="1" stop-color="#2e5e12"/></linearGradient>${LEMON_GRAD}`
  ),
  lemon: svg(
    `<ellipse cx="60" cy="98" rx="40" ry="7" fill="#000" opacity="0.35"/>
     <path d="${lemonShape(60, 62, 42, 32)}" fill="url(#lem)" stroke="#7a5a05" stroke-width="1"/>
     <path d="M16 62 L10 61 M104 62 L110 63" stroke="#a37c0a" stroke-width="5" stroke-linecap="round"/>
     <path d="M30 62 C44 52 76 72 90 62" stroke="#4a1405" stroke-width="5" fill="none" stroke-linecap="round"/>
     <path d="M32 61 C46 53 74 71 88 61" stroke="#c1121f" stroke-width="2.5" fill="none" stroke-linecap="round"/>
     <path d="M46 48 C56 42 72 46 74 56 C76 70 62 78 50 74 C40 70 38 54 46 48 Z" fill="url(#kum)" opacity="0.85"/>
     <circle cx="34" cy="48" r="3" fill="#c1121f" opacity="0.8"/><circle cx="84" cy="76" r="2.4" fill="#c1121f" opacity="0.8"/>
     <path d="M30 44 C36 38 44 35 52 35" stroke="#fffbd0" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.7"/>`,
    `${LEMON_GRAD}${KUMKUM_GRAD}`
  ),
  "red-chilli": svg(
    `<ellipse cx="64" cy="100" rx="40" ry="6" fill="#000" opacity="0.3"/>
     <path d="M22 26 C34 22 40 30 46 40 C58 60 76 76 102 92 C82 96 60 86 44 70 C30 56 22 42 22 26 Z" fill="url(#dry)" stroke="#3f0505" stroke-width="1" filter="url(#grain)"/>
     <path d="M30 34 C40 46 50 60 62 70 M36 30 C46 44 58 58 74 74" stroke="#2a0303" stroke-width="1.2" fill="none" opacity="0.55"/>
     <path d="M30 32 C36 42 44 52 52 60" stroke="#f87171" stroke-width="1.6" fill="none" opacity="0.55" stroke-linecap="round"/>
     <path d="M22 26 C18 22 18 16 22 12 C26 10 30 14 28 18" stroke="#57534e" stroke-width="3" fill="none" stroke-linecap="round"/>
     <path d="M18 28 C22 22 30 22 32 28 C28 32 22 32 18 28 Z" fill="#65712f"/>`,
    `<linearGradient id="dry" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d11a1a"/><stop offset="0.6" stop-color="#8b0b0b"/><stop offset="1" stop-color="#4a0404"/></linearGradient>${GRAIN}`
  ),
  "voodoo-pin": needle(),
  kumkum: svg(
    `<ellipse cx="60" cy="88" rx="48" ry="14" fill="#000" opacity="0.35"/>
     <path d="M14 84 C20 58 40 34 60 32 C80 34 100 58 106 84 C90 94 30 94 14 84 Z" fill="url(#kum)" filter="url(#grain)"/>
     <path d="M40 50 C48 40 56 36 62 36" stroke="#ff8a8a" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.6"/>
     <circle cx="22" cy="94" r="2" fill="#c1121f"/><circle cx="98" cy="96" r="1.6" fill="#c1121f"/><circle cx="86" cy="100" r="1.2" fill="#c1121f"/><circle cx="32" cy="100" r="1.4" fill="#c1121f"/>`,
    `${KUMKUM_GRAD}${GRAIN}`
  ),
  "laser-eyes": dishtiBomma(),
  camphor: camphor(),
  coconut: coconut(),
  marigold: marigold(),
  skull: guddaBomma(),
  "black-thread": blackThread(),
  lightning: egg(),
};

const urlCache = new Map<PropId, string>();

export function propArtUrl(id: PropId): string {
  let url = urlCache.get(id);
  if (!url) {
    url = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(PROP_ART[id].replace(/\s+/g, " "))}`;
    urlCache.set(id, url);
  }
  return url;
}

/** Brass deepam (oil lamp) with a live flame, used around the altar. */
export const DEEPAM_SVG = svg(
  `<ellipse cx="60" cy="62" rx="40" ry="36" fill="url(#dglow)"/>
   <path d="M60 22 C66 34 72 44 68 56 C66 62 63 66 60 66 C57 66 54 62 52 56 C48 44 54 34 60 22 Z" fill="url(#dflame)"/>
   <ellipse cx="60" cy="58" rx="3" ry="6" fill="#fff"/>
   <path d="M14 72 C20 98 100 98 106 72 C108 68 104 66 100 68 L70 70 C66 66 54 66 50 70 L20 68 C16 66 12 68 14 72 Z" fill="url(#dbrass)" stroke="#713f12" stroke-width="1.2"/>
   <path d="M98 70 C108 66 114 70 110 76" stroke="#a16207" stroke-width="3" fill="none"/>
   <ellipse cx="60" cy="72" rx="34" ry="5" fill="#422006" opacity="0.6"/>
   <path d="M44 96 L76 96 L82 108 L38 108 Z" fill="url(#dbrass)" stroke="#713f12" stroke-width="1"/>`,
  `<radialGradient id="dglow"><stop offset="0" stop-color="#fbbf24" stop-opacity="0.6"/><stop offset="1" stop-color="#f97316" stop-opacity="0"/></radialGradient>
   <linearGradient id="dflame" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dc2626" stop-opacity="0.3"/><stop offset="0.5" stop-color="#f97316"/><stop offset="1" stop-color="#fde047"/></linearGradient>
   <linearGradient id="dbrass" x1="0" x2="1"><stop offset="0" stop-color="#78350f"/><stop offset="0.45" stop-color="#facc15"/><stop offset="0.7" stop-color="#ca8a04"/><stop offset="1" stop-color="#713f12"/></linearGradient>`
);

export const DEEPAM_URL = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(DEEPAM_SVG.replace(/\s+/g, " "))}`;
