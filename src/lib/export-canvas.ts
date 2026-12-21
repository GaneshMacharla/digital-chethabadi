import {
  AURA_FILTERS,
  FUNNY_CURSES,
  RITUAL_PROPS,
  type AuraFilterId,
  type PlacedProp,
} from "./chethabadi-data";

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

  // 1. Background gradient
  const bg = ctx.createRadialGradient(W / 2, 430, 80, W / 2, 500, 680);
  if (opts.status === "blessed") {
    bg.addColorStop(0, "#1e293b");
    bg.addColorStop(1, "#09090b");
  } else {
    bg.addColorStop(0, "#2b0a0d");
    bg.addColorStop(1, "#090607");
  }
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Outer ornate border
  ctx.strokeStyle = opts.status === "blessed" ? "#34d399" : "#f59e0b";
  ctx.lineWidth = 4;
  ctx.strokeRect(24, 24, W - 48, H - 48);
  ctx.strokeStyle = opts.status === "blessed" ? "rgba(52,211,153,0.35)" : "rgba(220,38,38,0.45)";
  ctx.lineWidth = 2;
  ctx.strokeRect(36, 36, W - 72, H - 72);

  // 2. Top header
  ctx.textAlign = "center";
  ctx.fillStyle = opts.status === "blessed" ? "#6ee7b7" : "#fbbf24";
  ctx.font = "700 22px Arial, sans-serif";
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
  ctx.roundRect(stageX, stageY, stageSize, stageSize, 24);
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
      ? "rgba(52, 211, 153, 0.35)"
      : "rgba(245, 158, 11, 0.35)";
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

  // 4. Placed props
  for (const placed of opts.props) {
    const def = RITUAL_PROPS.find((p) => p.id === placed.propId);
    if (!def) continue;
    const px = stageX + (placed.x / 100) * stageSize;
    const py = stageY + (placed.y / 100) * stageSize;
    const fontSize = Math.round(def.defaultSize * placed.scale * 1.45);
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate((placed.rotation * Math.PI) / 180);
    ctx.font = `${fontSize}px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowColor = "rgba(0,0,0,0.75)";
    ctx.shadowBlur = 12;
    ctx.fillText(def.emoji, 0, 0);
    ctx.restore();
  }

  // 5. Status stamp
  if (opts.status === "cursed" || opts.status === "blessed") {
    ctx.save();
    ctx.translate(stageX + stageSize - 170, stageY + 115);
    ctx.rotate(-0.18);
    const stampColor = opts.status === "blessed" ? "#10b981" : "#ef4444";
    ctx.fillStyle =
      opts.status === "blessed"
        ? "rgba(6, 78, 59, 0.85)"
        : "rgba(127, 29, 29, 0.88)";
    ctx.strokeStyle = stampColor;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.roundRect(-145, -42, 290, 84, 14);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = opts.status === "blessed" ? "#d1fae5" : "#fef2f2";
    ctx.font = "900 30px Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(
      opts.status === "blessed" ? "SAFE GA UNNAV" : "CHETHABADI DONE",
      0,
      2
    );
    ctx.restore();
  }

  ctx.restore();

  // Stage frame border
  ctx.strokeStyle = opts.status === "blessed" ? "#34d399" : "#d97706";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(stageX, stageY, stageSize, stageSize, 24);
  ctx.stroke();

  // 6. Curse caption below image
  ctx.textAlign = "center";
  ctx.fillStyle = "#fef3c7";
  ctx.font = "800 30px Arial, sans-serif";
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