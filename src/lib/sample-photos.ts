/**
 * Photo-style sample targets: painted SVG scenes with lighting, depth of
 * field, lens bloom and camera grain so they read like real snapshots.
 * 800x800 each.
 */

const GRAIN = (id: string, amount = 0.16, seed = 3) => `
  <filter id="${id}" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="${seed}" stitchTiles="stitch"/>
    <feColorMatrix values="0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 ${amount} 0"/>
  </filter>`;

const VIGNETTE = (id: string, strength = 0.7) => `
  <radialGradient id="${id}" cx="50%" cy="50%" r="72%">
    <stop offset="55%" stop-color="#000" stop-opacity="0"/>
    <stop offset="100%" stop-color="#000" stop-opacity="${strength}"/>
  </radialGradient>`;

const finish = (grainId: string, vigId: string) => `
  <rect width="800" height="800" fill="url(#${vigId})"/>
  <rect width="800" height="800" filter="url(#${grainId})" style="mix-blend-mode:overlay"/>`;

function bokeh(
  seed: number,
  count: number,
  colors: string[],
  box: [number, number, number, number],
  rMin: number,
  rMax: number,
  opacity: [number, number]
): string {
  let s = seed;
  const rnd = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
  let out = "";
  for (let i = 0; i < count; i++) {
    const x = box[0] + rnd() * (box[2] - box[0]);
    const y = box[1] + rnd() * (box[3] - box[1]);
    const r = rMin + rnd() * (rMax - rMin);
    const o = opacity[0] + rnd() * (opacity[1] - opacity[0]);
    const c = colors[Math.floor(rnd() * colors.length)];
    out += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(1)}" fill="${c}" opacity="${o.toFixed(2)}"/>`;
  }
  return out;
}

const svg = (defs: string, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800"><defs>${defs}</defs>${body}</svg>`;

/* ------------------------------------------------------------------ */
/* 1. Wi-Fi router on a wooden desk, evening, red "internet" LED       */
/* ------------------------------------------------------------------ */
const wifiRouter = svg(
  `${GRAIN("g1")}${VIGNETTE("v1", 0.75)}
   <linearGradient id="wall1" x1="0" y1="0" x2="0" y2="1">
     <stop offset="0" stop-color="#3b3027"/><stop offset="1" stop-color="#1d1712"/>
   </linearGradient>
   <radialGradient id="lamp1" cx="18%" cy="22%" r="60%">
     <stop offset="0" stop-color="#ffcf8a" stop-opacity="0.55"/><stop offset="1" stop-color="#ffcf8a" stop-opacity="0"/>
   </radialGradient>
   <filter id="blur1"><feGaussianBlur stdDeviation="14"/></filter>
   <filter id="blur1s"><feGaussianBlur stdDeviation="3"/></filter>
   <filter id="wood" x="0" y="0" width="100%" height="100%">
     <feTurbulence type="fractalNoise" baseFrequency="0.004 0.09" numOctaves="3" seed="7"/>
     <feColorMatrix values="0 0 0 0 0.45  0 0 0 0 0.27  0 0 0 0 0.13  0 0 0 0.55 0"/>
   </filter>
   <linearGradient id="desk1" x1="0" y1="0" x2="0" y2="1">
     <stop offset="0" stop-color="#6b4226"/><stop offset="1" stop-color="#2e1a0d"/>
   </linearGradient>
   <linearGradient id="top1" x1="0" y1="0" x2="0" y2="1">
     <stop offset="0" stop-color="#3a3d42"/><stop offset="1" stop-color="#16181b"/>
   </linearGradient>
   <linearGradient id="front1" x1="0" y1="0" x2="0" y2="1">
     <stop offset="0" stop-color="#1f2226"/><stop offset="1" stop-color="#0a0b0c"/>
   </linearGradient>
   <linearGradient id="ant1" x1="0" x2="1">
     <stop offset="0" stop-color="#0d0e10"/><stop offset="0.45" stop-color="#3b3f45"/><stop offset="1" stop-color="#101113"/>
   </linearGradient>
   <radialGradient id="ledR"><stop offset="0" stop-color="#ff6b6b"/><stop offset="0.35" stop-color="#ff1f1f" stop-opacity="0.9"/><stop offset="1" stop-color="#ff0000" stop-opacity="0"/></radialGradient>
   <radialGradient id="ledG"><stop offset="0" stop-color="#b9ffbf"/><stop offset="0.35" stop-color="#22c55e" stop-opacity="0.9"/><stop offset="1" stop-color="#22c55e" stop-opacity="0"/></radialGradient>
   <radialGradient id="ledA"><stop offset="0" stop-color="#ffe7a3"/><stop offset="0.35" stop-color="#f59e0b" stop-opacity="0.9"/><stop offset="1" stop-color="#f59e0b" stop-opacity="0"/></radialGradient>`,
  `<rect width="800" height="800" fill="url(#wall1)"/>
   <rect width="800" height="800" fill="url(#lamp1)"/>
   <g filter="url(#blur1)">
     <rect x="560" y="60" width="170" height="250" rx="6" fill="#4a3b2c"/>
     <rect x="575" y="80" width="140" height="210" fill="#6d5a44"/>
     <circle cx="150" cy="170" r="70" fill="#ffd9a0" opacity="0.5"/>
     ${bokeh(11, 14, ["#ffd59a", "#ffb86b", "#fff1cf"], [40, 40, 760, 420], 8, 26, [0.12, 0.35])}
   </g>
   <path d="M0 470 L800 440 L800 800 L0 800 Z" fill="url(#desk1)"/>
   <path d="M0 470 L800 440 L800 800 L0 800 Z" filter="url(#wood)"/>
   <path d="M0 470 L800 440" stroke="#8a5a36" stroke-width="3" opacity="0.6"/>
   <path d="M610 520 C700 520 760 500 800 470" stroke="#0b0b0b" stroke-width="9" fill="none" opacity="0.9"/>
   <path d="M600 540 C690 560 760 600 800 640" stroke="#e5e7eb" stroke-width="8" fill="none" opacity="0.75"/>
   <ellipse cx="400" cy="600" rx="270" ry="40" fill="#000" opacity="0.55" filter="url(#blur1)"/>
   <!-- antennas -->
   <g>
     <rect x="208" y="190" width="22" height="300" rx="10" fill="url(#ant1)" transform="rotate(-14 219 470)"/>
     <rect x="389" y="150" width="22" height="320" rx="10" fill="url(#ant1)"/>
     <rect x="570" y="190" width="22" height="300" rx="10" fill="url(#ant1)" transform="rotate(14 581 470)"/>
     <rect x="395" y="160" width="4" height="290" rx="2" fill="#fff" opacity="0.12"/>
   </g>
   <!-- body -->
   <path d="M150 470 L650 470 L690 520 L110 520 Z" fill="url(#top1)"/>
   <path d="M160 474 L640 474" stroke="#fff" stroke-opacity="0.18" stroke-width="2"/>
   <path d="M110 520 L690 520 L690 590 C690 600 682 606 672 606 L128 606 C118 606 110 600 110 590 Z" fill="url(#front1)"/>
   <path d="M110 522 L690 522" stroke="#fff" stroke-opacity="0.12" stroke-width="2"/>
   ${Array.from({ length: 18 }, (_, i) => `<rect x="${180 + i * 24}" y="486" width="14" height="22" rx="4" fill="#0a0a0b" opacity="0.8"/>`).join("")}
   <!-- LEDs -->
   <circle cx="250" cy="562" r="34" fill="url(#ledG)"/><circle cx="250" cy="562" r="5" fill="#eaffea"/>
   <circle cx="330" cy="562" r="34" fill="url(#ledA)"/><circle cx="330" cy="562" r="5" fill="#fff6d6"/>
   <circle cx="410" cy="562" r="70" fill="url(#ledR)"/><circle cx="410" cy="562" r="6" fill="#ffe1e1"/>
   <circle cx="490" cy="562" r="5" fill="#2a2d31"/><circle cx="560" cy="562" r="5" fill="#2a2d31"/>
   <text x="250" y="590" font-family="Arial" font-size="11" fill="#9ca3af" text-anchor="middle">PWR</text>
   <text x="330" y="590" font-family="Arial" font-size="11" fill="#9ca3af" text-anchor="middle">WLAN</text>
   <text x="410" y="590" font-family="Arial" font-size="11" fill="#9ca3af" text-anchor="middle">INTERNET</text>
   <text x="490" y="590" font-family="Arial" font-size="11" fill="#6b7280" text-anchor="middle">LAN1</text>
   <text x="560" y="590" font-family="Arial" font-size="11" fill="#6b7280" text-anchor="middle">LAN2</text>
   <ellipse cx="410" cy="640" rx="120" ry="16" fill="#ff2a2a" opacity="0.16" filter="url(#blur1)"/>
   <!-- phone in the foreground, slightly out of focus -->
   <g filter="url(#blur1s)" transform="rotate(-8 180 700)">
     <rect x="60" y="640" width="250" height="140" rx="20" fill="#0b0c0e"/>
     <rect x="70" y="650" width="230" height="120" rx="14" fill="#1e293b"/>
     <path d="M160 705 Q185 685 210 705" stroke="#94a3b8" stroke-width="6" fill="none" stroke-linecap="round"/>
     <path d="M146 692 Q185 662 224 692" stroke="#64748b" stroke-width="6" fill="none" stroke-linecap="round"/>
     <circle cx="185" cy="720" r="6" fill="#94a3b8"/>
     <circle cx="232" cy="724" r="12" fill="#ef4444"/>
     <rect x="230" y="716" width="4" height="10" fill="#fff"/>
   </g>
   ${finish("g1", "v1")}`
);

/* ------------------------------------------------------------------ */
/* 2. Mehdipatnam red signal at night with countdown and traffic       */
/* ------------------------------------------------------------------ */
const trafficSignal = svg(
  `${GRAIN("g2", 0.2, 9)}${VIGNETTE("v2", 0.8)}
   <linearGradient id="sky2" x1="0" y1="0" x2="0" y2="1">
     <stop offset="0" stop-color="#0b1020"/><stop offset="0.6" stop-color="#1d1a2c"/><stop offset="1" stop-color="#3a2416"/>
   </linearGradient>
   <filter id="blur2"><feGaussianBlur stdDeviation="16"/></filter>
   <filter id="blur2m"><feGaussianBlur stdDeviation="6"/></filter>
   <filter id="trail"><feGaussianBlur stdDeviation="5 1.5"/></filter>
   <filter id="bloom2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="22"/></filter>
   <linearGradient id="house2" x1="0" x2="1">
     <stop offset="0" stop-color="#050505"/><stop offset="0.5" stop-color="#22252a"/><stop offset="1" stop-color="#060606"/>
   </linearGradient>
   <linearGradient id="pole2" x1="0" x2="1">
     <stop offset="0" stop-color="#111"/><stop offset="0.5" stop-color="#5b5f66"/><stop offset="1" stop-color="#111"/>
   </linearGradient>
   <radialGradient id="red2" cx="45%" cy="40%">
     <stop offset="0" stop-color="#fff1f1"/><stop offset="0.25" stop-color="#ff4d4d"/><stop offset="0.8" stop-color="#b40000"/><stop offset="1" stop-color="#5a0000"/>
   </radialGradient>
   <radialGradient id="off2" cx="45%" cy="40%">
     <stop offset="0" stop-color="#3a3f2a"/><stop offset="1" stop-color="#0c0d08"/>
   </radialGradient>`,
  `<rect width="800" height="800" fill="url(#sky2)"/>
   <g filter="url(#blur2)">
     <rect x="0" y="380" width="140" height="300" fill="#151821"/>
     <rect x="600" y="330" width="200" height="350" fill="#141720"/>
     <rect x="160" y="430" width="160" height="250" fill="#1b1e28"/>
     ${bokeh(5, 26, ["#ffb347", "#ffd27f", "#fff3d6", "#ff7a3d"], [0, 340, 800, 620], 10, 30, [0.25, 0.7])}
     ${bokeh(17, 10, ["#7dd3fc", "#e0f2fe"], [0, 360, 800, 600], 8, 20, [0.2, 0.45])}
   </g>
   <!-- road + light trails -->
   <path d="M0 660 L800 640 L800 800 L0 800 Z" fill="#121214"/>
   <g filter="url(#trail)">
     <path d="M-20 700 C220 690 520 688 820 676" stroke="#ff2b2b" stroke-width="6" fill="none" opacity="0.9"/>
     <path d="M-20 712 C240 704 520 700 820 690" stroke="#ff5a3d" stroke-width="4" fill="none" opacity="0.8"/>
     <path d="M-20 742 C260 736 520 730 820 722" stroke="#fff6e0" stroke-width="5" fill="none" opacity="0.85"/>
     <path d="M-20 756 C260 752 520 746 820 740" stroke="#ffe08a" stroke-width="4" fill="none" opacity="0.7"/>
   </g>
   <ellipse cx="400" cy="700" rx="260" ry="24" fill="#ff2b2b" opacity="0.18" filter="url(#blur2)"/>
   <!-- pole -->
   <rect x="386" y="470" width="28" height="330" fill="url(#pole2)"/>
   <rect x="380" y="430" width="40" height="44" rx="4" fill="#1a1b1e"/>
   <!-- bloom behind red -->
   <circle cx="400" cy="170" r="120" fill="#ff1a1a" opacity="0.55" filter="url(#bloom2)"/>
   <!-- housing -->
   <rect x="316" y="70" width="168" height="380" rx="20" fill="url(#house2)" stroke="#000" stroke-width="3"/>
   <rect x="300" y="64" width="200" height="12" rx="4" fill="#101114"/>
   ${[170, 280, 390]
     .map(
       (cy, i) => `
     <path d="M342 ${cy - 58} Q400 ${cy - 86} 458 ${cy - 58} L466 ${cy - 30} Q400 ${cy - 56} 334 ${cy - 30} Z" fill="#050505"/>
     <circle cx="400" cy="${cy}" r="46" fill="${i === 0 ? "url(#red2)" : "url(#off2)"}" stroke="#000" stroke-width="4"/>
     ${i === 0 ? `<circle cx="400" cy="${cy}" r="46" fill="none" stroke="#ffb4b4" stroke-width="2" opacity="0.6"/>` : `<circle cx="388" cy="${cy - 14}" r="10" fill="#fff" opacity="0.06"/>`}`
     )
     .join("")}
   <!-- countdown timer -->
   <rect x="520" y="130" width="220" height="110" rx="10" fill="#050505" stroke="#26282c" stroke-width="5"/>
   <rect x="534" y="144" width="192" height="82" rx="4" fill="#120202"/>
   <text x="630" y="212" font-family="'Courier New', monospace" font-weight="900" font-size="78" fill="#ff2b2b" text-anchor="middle" filter="url(#blur2m)" opacity="0.9">999</text>
   <text x="630" y="212" font-family="'Courier New', monospace" font-weight="900" font-size="78" fill="#ff6b6b" text-anchor="middle">999</text>
   <rect x="610" y="240" width="20" height="200" fill="url(#pole2)"/>
   <path d="M414 450 L610 430" stroke="#1a1b1e" stroke-width="10"/>
   ${finish("g2", "v2")}`
);

/* ------------------------------------------------------------------ */
/* 3. Laptop at night showing a production error at 5:59 PM            */
/* ------------------------------------------------------------------ */
const codeLines = (() => {
  const rows = [
    ["#c084fc", 60, "#e5e7eb", 140],
    ["#60a5fa", 90, "#fbbf24", 110],
    ["#e5e7eb", 40, "#34d399", 170],
    ["#c084fc", 70, "#e5e7eb", 90],
    ["#60a5fa", 120, "#f472b6", 60],
    ["#e5e7eb", 50, "#fbbf24", 150],
    ["#c084fc", 80, "#e5e7eb", 120],
  ] as const;
  return rows
    .map(
      ([c1, w1, c2, w2], i) =>
        `<rect x="${222 + (i % 3) * 18}" y="${206 + i * 22}" width="${w1}" height="9" rx="3" fill="${c1}" opacity="0.85"/>
         <rect x="${232 + (i % 3) * 18 + w1}" y="${206 + i * 22}" width="${w2}" height="9" rx="3" fill="${c2}" opacity="0.8"/>
         <text x="206" y="${214 + i * 22}" font-family="monospace" font-size="10" fill="#4b5563" text-anchor="end">${i + 41}</text>`
    )
    .join("");
})();

const buggyCode = svg(
  `${GRAIN("g3", 0.2, 21)}${VIGNETTE("v3", 0.85)}
   <radialGradient id="room3" cx="50%" cy="35%" r="70%">
     <stop offset="0" stop-color="#1b2738"/><stop offset="1" stop-color="#05070b"/>
   </radialGradient>
   <radialGradient id="spill3" cx="50%" cy="80%" r="60%">
     <stop offset="0" stop-color="#5b8cff" stop-opacity="0.35"/><stop offset="1" stop-color="#5b8cff" stop-opacity="0"/>
   </radialGradient>
   <radialGradient id="errGlow3"><stop offset="0" stop-color="#ff3b3b" stop-opacity="0.45"/><stop offset="1" stop-color="#ff3b3b" stop-opacity="0"/></radialGradient>
   <filter id="blur3"><feGaussianBlur stdDeviation="12"/></filter>
   <filter id="blur3s"><feGaussianBlur stdDeviation="2.2"/></filter>
   <linearGradient id="lid3" x1="0" y1="0" x2="0" y2="1">
     <stop offset="0" stop-color="#2a2d33"/><stop offset="1" stop-color="#111317"/>
   </linearGradient>
   <linearGradient id="base3" x1="0" y1="0" x2="0" y2="1">
     <stop offset="0" stop-color="#3b3f46"/><stop offset="1" stop-color="#1a1c20"/>
   </linearGradient>
   <linearGradient id="screenSheen" x1="0" y1="0" x2="1" y2="1">
     <stop offset="0" stop-color="#fff" stop-opacity="0.08"/><stop offset="0.5" stop-color="#fff" stop-opacity="0"/>
   </linearGradient>
   <linearGradient id="desk3" x1="0" y1="0" x2="0" y2="1">
     <stop offset="0" stop-color="#2a1d14"/><stop offset="1" stop-color="#0c0806"/>
   </linearGradient>`,
  `<rect width="800" height="800" fill="url(#room3)"/>
   <g filter="url(#blur3)">
     <rect x="40" y="60" width="160" height="220" fill="#101827"/>
     <rect x="640" y="90" width="120" height="260" fill="#0e1522"/>
     ${bokeh(29, 8, ["#93c5fd", "#fde68a"], [0, 40, 800, 300], 6, 16, [0.15, 0.35])}
   </g>
   <path d="M0 560 L800 560 L800 800 L0 800 Z" fill="url(#desk3)"/>
   <rect width="800" height="800" fill="url(#spill3)"/>
   <!-- laptop lid -->
   <path d="M160 140 L640 140 C652 140 660 148 660 160 L660 520 L140 520 L140 160 C140 148 148 140 160 140 Z" fill="url(#lid3)"/>
   <rect x="168" y="166" width="464" height="330" fill="#0d1117"/>
   <!-- editor chrome -->
   <rect x="168" y="166" width="464" height="22" fill="#161b22"/>
   <circle cx="184" cy="177" r="5" fill="#ff5f57"/><circle cx="200" cy="177" r="5" fill="#febc2e"/><circle cx="216" cy="177" r="5" fill="#28c840"/>
   <text x="400" y="181" font-family="Arial" font-size="10" fill="#8b949e" text-anchor="middle">server.ts — production</text>
   <rect x="168" y="188" width="24" height="308" fill="#0b0f14"/>
   ${codeLines}
   <!-- error panel -->
   <circle cx="400" cy="420" r="160" fill="url(#errGlow3)"/>
   <rect x="196" y="364" width="420" height="104" rx="4" fill="#2a0b0e" stroke="#f85149" stroke-width="1.5"/>
   <text x="210" y="386" font-family="'Courier New', monospace" font-size="15" font-weight="700" fill="#ff7b72">✖ TypeError: undefined is not a function</text>
   <text x="210" y="408" font-family="'Courier New', monospace" font-size="12" fill="#ffa198">    at handler (server.ts:47:13)</text>
   <text x="210" y="426" font-family="'Courier New', monospace" font-size="12" fill="#ffa198">    at processTicksAndRejections (node:internal)</text>
   <text x="210" y="452" font-family="'Courier New', monospace" font-size="12" fill="#8b949e">// naa system lo pani chesindi</text>
   <!-- taskbar clock -->
   <rect x="168" y="478" width="464" height="18" fill="#161b22"/>
   <text x="620" y="491" font-family="Arial" font-size="11" fill="#c9d1d9" text-anchor="end">Fri  5:59 PM</text>
   <text x="180" y="491" font-family="Arial" font-size="11" fill="#f85149">● 503 Service Unavailable</text>
   <rect x="168" y="166" width="464" height="330" fill="url(#screenSheen)"/>
   <!-- base -->
   <path d="M140 520 L660 520 L760 640 C762 652 754 660 742 660 L58 660 C46 660 38 652 40 640 Z" fill="url(#base3)"/>
   <path d="M140 522 L660 522" stroke="#6b7280" stroke-width="2" opacity="0.6"/>
   <g opacity="0.85">
     ${Array.from({ length: 4 }, (_, r) =>
       Array.from({ length: 13 }, (_, c) => {
         const y = 540 + r * 22;
         const shrink = (r * 18);
         const x0 = 150 - shrink - r * 6 + c * ((500 + shrink * 2 + r * 12) / 13);
         return `<rect x="${x0.toFixed(1)}" y="${y}" width="${((500 + shrink * 2) / 13 - 6).toFixed(1)}" height="16" rx="3" fill="#0f1114"/>`;
       }).join("")
     ).join("")}
   </g>
   <rect x="330" y="630" width="140" height="22" rx="5" fill="#2b2e34"/>
   <path d="M150 530 L650 530" stroke="#5b8cff" stroke-opacity="0.15" stroke-width="20" filter="url(#blur3)"/>
   <!-- coffee mug, out of focus -->
   <g filter="url(#blur3s)">
     <path d="M660 600 L740 600 L734 700 C732 712 668 712 666 700 Z" fill="#7f1d1d"/>
     <ellipse cx="700" cy="600" rx="40" ry="10" fill="#2b130a"/>
     <path d="M738 620 C770 620 770 670 734 670" stroke="#7f1d1d" stroke-width="10" fill="none"/>
     <path d="M690 590 C680 560 710 550 698 520 M712 590 C704 566 728 556 718 530" stroke="#cbd5e1" stroke-width="3" fill="none" opacity="0.25"/>
   </g>
   ${finish("g3", "v3")}`
);

/* ------------------------------------------------------------------ */
/* 4. Mosquito on a lamp-lit wall, macro shot                          */
/* ------------------------------------------------------------------ */
const mosquito = svg(
  `${GRAIN("g4", 0.22, 33)}${VIGNETTE("v4", 0.85)}
   <radialGradient id="wall4" cx="62%" cy="38%" r="75%">
     <stop offset="0" stop-color="#e8d6b4"/><stop offset="0.45" stop-color="#a88d66"/><stop offset="1" stop-color="#2a2016"/>
   </radialGradient>
   <filter id="plaster" x="0" y="0" width="100%" height="100%">
     <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="4" seed="12"/>
     <feDiffuseLighting lighting-color="#fff4e0" surfaceScale="2.2">
       <feDistantLight azimuth="235" elevation="55"/>
     </feDiffuseLighting>
     <feComposite in2="SourceGraphic" operator="in"/>
   </filter>
   <filter id="shadow4"><feGaussianBlur stdDeviation="5"/></filter>
   <filter id="dof4"><feGaussianBlur stdDeviation="1.4"/></filter>
   <linearGradient id="abdomen" x1="0" x2="1">
     <stop offset="0" stop-color="#1a1410"/><stop offset="0.5" stop-color="#4a3a2c"/><stop offset="1" stop-color="#120d0a"/>
   </linearGradient>
   <linearGradient id="wing4" x1="0" y1="0" x2="1" y2="1">
     <stop offset="0" stop-color="#ffffff" stop-opacity="0.45"/><stop offset="0.5" stop-color="#c7d2fe" stop-opacity="0.22"/><stop offset="1" stop-color="#fde68a" stop-opacity="0.3"/>
   </linearGradient>`,
  `<rect width="800" height="800" fill="url(#wall4)"/>
   <rect width="800" height="800" fill="#000" filter="url(#plaster)" opacity="0.35" style="mix-blend-mode:multiply"/>
   <!-- soft shadow of the mosquito on the wall -->
   <g transform="translate(26 30)" filter="url(#shadow4)" opacity="0.35">
     <path d="M300 470 C360 430 470 400 560 360 C574 354 580 366 568 374 C480 420 380 470 314 490 Z" fill="#1a120a"/>
     <path d="M380 440 L300 600 M430 420 L420 640 M470 400 L560 600 M360 450 L230 520 M500 390 L640 470 M420 425 L330 330" stroke="#1a120a" stroke-width="3" fill="none"/>
   </g>
   <g filter="url(#dof4)">
     <!-- legs -->
     <g stroke="#1b140f" stroke-width="2.6" fill="none" stroke-linecap="round">
       <path d="M395 438 L360 520 L300 610"/>
       <path d="M425 425 L430 530 L418 650"/>
       <path d="M465 405 L520 500 L560 610"/>
       <path d="M380 445 L300 470 L220 520"/>
       <path d="M500 392 L580 420 L650 470"/>
       <path d="M420 428 L380 360 L330 320"/>
     </g>
     <!-- wings -->
     <path d="M440 410 C470 330 560 290 610 300 C600 330 520 380 452 418 Z" fill="url(#wing4)" stroke="#5b4a3a" stroke-width="1"/>
     <path d="M450 414 C500 360 590 340 640 352 C620 378 530 410 458 424 Z" fill="url(#wing4)" stroke="#5b4a3a" stroke-width="1" opacity="0.8"/>
     <path d="M460 400 C510 350 560 320 600 308 M470 410 C530 380 590 360 630 356" stroke="#5b4a3a" stroke-width="0.7" fill="none" opacity="0.6"/>
   </g>
   <!-- abdomen (striped) -->
   <path d="M470 400 C520 380 580 352 640 330 C652 326 658 336 648 344 C590 380 530 410 480 424 Z" fill="url(#abdomen)"/>
   ${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${492 + i * 25} ${410 - i * 11} L${500 + i * 25} ${386 - i * 11}" stroke="#d6c7a8" stroke-width="2.4" opacity="0.65"/>`).join("")}
   <!-- thorax -->
   <ellipse cx="438" cy="420" rx="38" ry="26" fill="#2b2119" transform="rotate(-22 438 420)"/>
   <ellipse cx="430" cy="410" rx="16" ry="8" fill="#c9b89a" opacity="0.35" transform="rotate(-22 430 410)"/>
   <!-- head, eye, antennae, proboscis -->
   <circle cx="395" cy="446" r="16" fill="#18120d"/>
   <circle cx="390" cy="442" r="9" fill="#3a2a1d"/><circle cx="387" cy="439" r="3" fill="#fff" opacity="0.6"/>
   <path d="M385 440 C360 420 340 400 320 396 M388 446 C362 440 340 436 318 440" stroke="#2b2119" stroke-width="1.6" fill="none"/>
   <path d="M381 454 L290 504" stroke="#120d0a" stroke-width="2.4" stroke-linecap="round"/>
   <circle cx="290" cy="504" r="2.5" fill="#7f1d1d"/>
   ${finish("g4", "v4")}`
);

export const SAMPLE_PHOTO_SVG = {
  "wifi-router": wifiRouter,
  "traffic-signal": trafficSignal,
  "buggy-code": buggyCode,
  mosquito,
} as const;
