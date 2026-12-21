const SESSION_KEY = "chethabadi_session_upload_v1";

export interface SessionImageRecord {
  dataUrl: string;
  label: string;
  savedAt: number;
}

/**
 * Downscales large uploaded photos before storing in sessionStorage so they
 * reliably fit within the ~5 MB browser session quota while staying crisp.
 */
export function compressImageFile(
  file: File,
  maxDim = 1200,
  quality = 0.85
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.onload = () => {
      const rawUrl = typeof reader.result === "string" ? reader.result : "";
      if (!rawUrl) {
        reject(new Error("Empty image data"));
        return;
      }

      const img = new Image();
      img.onerror = () => resolve(rawUrl); // fallback to original if decode fails
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        if (scale === 1 && file.size < 1.2 * 1024 * 1024) {
          resolve(rawUrl);
          return;
        }
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(rawUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const outType = file.type === "image/png" ? "image/png" : "image/jpeg";
        const compressed = canvas.toDataURL(outType, quality);
        resolve(
          compressed.length < rawUrl.length ? compressed : rawUrl
        );
      };
      img.src = rawUrl;
    };
    reader.readAsDataURL(file);
  });
}

export function saveSessionImage(dataUrl: string, label: string): boolean {
  if (typeof window === "undefined") return false;
  try {
    const record: SessionImageRecord = {
      dataUrl,
      label,
      savedAt: Date.now(),
    };
    window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(record));
    return true;
  } catch {
    return false;
  }
}

export function loadSessionImage(): SessionImageRecord | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SessionImageRecord>;
    if (typeof parsed.dataUrl === "string" && typeof parsed.label === "string") {
      return {
        dataUrl: parsed.dataUrl,
        label: parsed.label,
        savedAt: typeof parsed.savedAt === "number" ? parsed.savedAt : Date.now(),
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function clearSessionImage(): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(SESSION_KEY);
  } catch {
    // ignore storage errors
  }
}