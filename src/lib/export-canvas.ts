import {
  AURA_FILTERS,
  FUNNY_CURSES,
  RITUAL_PROPS,
  type AuraFilterId,
  type PlacedProp,
} from "./chethabadi-data";
import { DEEPAM_URL, propArtUrl } from "./prop-art";

export interface ExportOptions {
  imageSrc: string;
  props: PlacedProp[];
  filterId: AuraFilterId;
  curseText: string;
  status: "idle" | "cursed" | "blessed";
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

/** Chukkala muggu (rice-flour rangoli) tiles on dark earth. */
function drawMugguFloor(ctx: CanvasRenderingContext2D, W: number, H: number) {
  ctx.fillStyle = "#24170e";
  ctx.fillRect(0, 0, W, H);
  // soil speckle
  for (let i = 0; i < 2600; i++) {
    ctx.fillStyle = `rgba(${Math.random() < 0.5 ? "0,0,0" : "120,80,45"},${(Math.random() * 0.25).toFixed(2)})`;
    ctx.fillRect(Math.random() * W, Math.random() * H, 1.6, 1.6);
  }
  const T = 44;
  ctx.strokeStyle = "rgba(245,239,224,0.5)";
  ctx.fillStyle = "rgba(245,239,224,0.72)";
  ctx.lineWidth = 1.6;
  ctx.lineCap = "round";
  for (let y = 0; y < H + T; y += T) {
    for (let x = 0; x < W + T; x += T) {
      const cx = x + T / 2;
      const cy = y + T / 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 17);
      ctx.quadraticCurveTo(cx + 17, cy - 17, cx + 17, cy);
      ctx.quadraticCurveTo(cx + 17, cy + 17, cx, cy + 17);
      ctx.quadraticCurveTo(cx - 17, cy + 17, cx - 17, cy);
      ctx.quadraticCurveTo(cx - 17, cy - 17, cx, cy - 17);
      ctx.moveTo(cx, cy - 9);
      ctx.quadraticCurveTo(cx + 9, cy, cx, cy + 9);
      ctx.quadraticCurveTo(cx - 9, cy, cx, cy - 9);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, 1.6, 0, Math.PI * 2);
      ctx.arc(x, y, 1.6, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // darken so the photo and text stay readable
  const shade = ctx.createRadialGradient(W / 2, H / 2, 200, W / 2, H / 2, 720);
  shade.addColorStop(0, "rgba(20,12,7,0.35)");
  shade.addColorStop(1, "rgba(10,6,3,0.75)");
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, W, H);
}

/** Turmeric / kumkum striped band. */
function drawPasupuKumkuma(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
  const pattern: [string, number][] = [["#d4a514", 14], ["#b8860b", 2], ["#c1121f", 6], ["#b8860b", 2]];
  let cx = x;
  let i = 0;
  while (cx < x + w) {
    const [col, len] = pattern[i % pattern.length];
    ctx.fillStyle = col;
    ctx.fillRect(cx, y, Math.min(len, x + w - cx), h);
    cx += len;
    i++;
  }
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let line = "";

  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export async function exportChethabadiPng(opts: ExportOptions): Promise<void> {
  const W = 900;
  const H = 1080;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas context unavailable");

  // 1. Muggu floor background with turmeric/kumkum bands
  drawMugguFloor(ctx, W, H);
  drawPasupuKumkuma(ctx, 0, 0, W, 10);
  drawPasupuKumkuma(ctx, 0, H - 10, W, 10);
  ctx.strokeStyle = "#b8860b";
  ctx.lineWidth = 3;
  ctx.strokeRect(22, 22, W - 44, H - 44);

  // 2. Top header
  ctx.textAlign = "center";
  ctx.fillStyle = "#e6b422";
  ctx.font = "700 22px Georgia, serif";
  ctx.fillText(
    opts.status === "blessed"
      ? "DISHTI POYINDI • 100% FAKE PARODY"
      : "TELANGANA CHETHABADI • 100% FAKE PARODY",
    W / 2,
    80
  );

  // 3. Stage box (square 760x760)
  const stageX = 70;
  const stageY = 108;
  const stageSize = 760;

  ctx.save();
  ctx.beginPath();
  ctx.rect(stageX, stageY, stageSize, stageSize);
  ctx.clip();

  // Fill behind image
  ctx.fillStyle = "#12090a";
  ctx.fillRect(stageX, stageY, stageSize, stageSize);

  const img = await loadImage(opts.imageSrc);
  const filterDef = AURA_FILTERS.find((f) => f.id === opts.filterId) ?? AURA_FILTERS[0];
  ctx.filter = filterDef.cssFilter;

  // Cover crop image inside square stage
  const imgRatio = img.width / img.height;
  let drawW = stageSize;
  let drawH = stageSize;
  let drawX = stageX;
  let drawY = stageY;
  if (imgRatio > 1) {
    drawW = stageSize * imgRatio;
    drawX = stageX - (drawW - stageSize) / 2;
  } else {
    drawH = stageSize / imgRatio;
    drawY = stageY - (drawH - stageSize) / 2;
  }
  ctx.drawImage(img, drawX, drawY, drawW, drawH);
  ctx.filter = "none";

  // Tint overlay
  if (filterDef.tintColor !== "transparent") {
    ctx.fillStyle = filterDef.tintColor;
    ctx.fillRect(stageX, stageY, stageSize, stageSize);
  }

  // Vignette
  const vig = ctx.createRadialGradient(
    W / 2,
    stageY + stageSize / 2,
    stageSize * 0.25,
    W / 2,
    stageY + stageSize / 2,
    stageSize * 0.65
  );
  vig.addColorStop(0, "rgba(0,0,0,0)");
  vig.addColorStop(1, "rgba(0,0,0,0.62)");
  ctx.fillStyle = vig;
  ctx.fillRect(stageX, stageY, stageSize, stageSize);

  // Subtle yantra circle
  ctx.save();
  ctx.translate(stageX + stageSize / 2, stageY + stageSize / 2);
  ctx.strokeStyle =
    opts.status === "blessed"
      ? "rgba(250, 204, 21, 0.4)"
      : "rgba(245, 239, 224, 0.4)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, stageSize * 0.44, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([12, 10]);
  ctx.beginPath();
  ctx.arc(0, 0, stageSize * 0.4, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();

  // 4. Placed props (same artwork as on screen)
  const propIds = [...new Set(opts.props.map((p) => p.propId))];
  const propImgs = new Map(
    await Promise.all(propIds.map(async (id) => [id, await loadImage(propArtUrl(id))] as const))
  );
  for (const placed of opts.props) {
    const def = RITUAL_PROPS.find((p) => p.id === placed.propId);
    const art = propImgs.get(placed.propId);
    if (!def || !art) continue;
    const px = stageX + (placed.x / 100) * stageSize;
    const py = stageY + (placed.y / 100) * stageSize;
    // on-screen size is defaultSize * scale * 1.3 on a ~550px stage
    const size = Math.round(def.defaultSize * placed.scale * 1.3 * (stageSize / 550));
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate((placed.rotation * Math.PI) / 180);
    ctx.shadowColor = "rgba(0,0,0,0.7)";
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 8;
    ctx.drawImage(art, -size / 2, -size / 2, size, size);
    ctx.restore();
  }

  // 5. Status stamp
  if (opts.status === "cursed" || opts.status === "blessed") {
    ctx.save();
    ctx.translate(stageX + stageSize - 170, stageY + 115);
    ctx.rotate(-0.18);
    const stampColor = opts.status === "blessed" ? "#facc15" : "#ff2a3a";
    ctx.globalAlpha = 0.9;
    ctx.strokeStyle = stampColor;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.roundRect(-150, -46, 300, 92, 8);
    ctx.stroke();
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(-140, -36, 280, 72, 6);
    ctx.stroke();

    ctx.fillStyle = stampColor;
    const stampText = opts.status === "blessed" ? "SAFE GA UNNAV" : "CHETHABADI DONE";
    let stampFont = 30;
    do {
      ctx.font = `900 ${stampFont}px Georgia, serif`;
      stampFont -= 1;
    } while (ctx.measureText(stampText).width > 250 && stampFont > 14);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(stampText, 0, 2);
    ctx.restore();
  }

  ctx.restore();

  // Stage frame: rice-flour line + turmeric border, with lamps at the corners
  ctx.strokeStyle = "rgba(245,239,224,0.55)";
  ctx.lineWidth = 3;
  ctx.strokeRect(stageX - 9, stageY - 9, stageSize + 18, stageSize + 18);
  ctx.strokeStyle = opts.status === "blessed" ? "#facc15" : "#b8860b";
  ctx.lineWidth = 4;
  ctx.strokeRect(stageX, stageY, stageSize, stageSize);
  const lamp = await loadImage(DEEPAM_URL);
  for (const [lx, ly] of [
    [stageX - 30, stageY - 52],
    [stageX + stageSize - 50, stageY - 52],
  ]) {
    ctx.drawImage(lamp, lx, ly, 80, 80);
  }

  // 6. Curse caption below image
  ctx.textAlign = "center";
  ctx.fillStyle = "#fef3c7";
  ctx.font = "800 30px Georgia, serif";
  const caption =
    opts.status === "blessed"
      ? "Dishti motham poyindi! Good vibes & fast Wi-Fi vachesindi."
      : opts.curseText.trim() || FUNNY_CURSES[0];
  const lines = wrapText(ctx, `“${caption}”`, W - 120).slice(0, 2);
  const startY = 928;
  lines.forEach((line, idx) => {
    ctx.fillText(line, W / 2, startY + idx * 40);
  });

  // 7. Parody watermark footer
  ctx.fillStyle = "rgba(254, 243, 199, 0.55)";
  ctx.font = "600 18px Arial, sans-serif";
  ctx.fillText(
    "Navvulaki & memes kosame • Asalu magic ledu • 100% browser-side",
    W / 2,
    1030
  );

  // Download trigger
  const url = canvas.toDataURL("image/png");
  const a = document.createElement("a");
  a.href = url;
  a.download =
    opts.status === "blessed"
      ? "telangana-dishti-poyindi.png"
      : "telangana-chethabadi-meme.png";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}