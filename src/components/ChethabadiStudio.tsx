"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
  type MouseEvent,
  type PointerEvent,
} from "react";
import {
  Download,
  Flame,
  ImagePlus,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import {
  AURA_FILTERS,
  DISHTI_CHANTS,
  FUNNY_CURSES,
  RITUAL_CHANTS,
  RITUAL_PROPS,
  SAMPLE_TARGETS,
  type AuraFilterId,
  type PlacedProp,
  type PropId,
  type SampleTarget,
} from "@/lib/chethabadi-data";
import { DEEPAM_URL, propArtUrl } from "@/lib/prop-art";
import { exportChethabadiPng } from "@/lib/export-canvas";
import {
  clearSessionImage,
  compressImageFile,
  loadSessionImage,
  saveSessionImage,
} from "@/lib/session-image";
import {
  playDishtiChime,
  playPropSound,
  playRitualDrama,
} from "@/lib/sound";
import {
  ControlPanel,
  type ControlTab,
  type LogEntry,
} from "./ControlPanel";
import { HallOfInfamy } from "./HallOfInfamy";
import { YantraOverlay } from "./YantraOverlay";

interface Spark {
  id: number;
  x: number;
  y: number;
  label: string;
}

type RitualStatus = "idle" | "cursed" | "blessed";
type ActiveSequence = "none" | "curse" | "dishti";

export function ChethabadiStudio() {
  const [imageSrc, setImageSrc] = useState<string>(SAMPLE_TARGETS[0].dataUrl);
  const [imageLabel, setImageLabel] = useState<string>(SAMPLE_TARGETS[0].label);
  const [activeTab, setActiveTab] = useState<ControlTab>("props");
  const [selectedPropId, setSelectedPropId] = useState<PropId>("lemon");
  const [propScale, setPropScale] = useState<number>(1);
  const [placedProps, setPlacedProps] = useState<PlacedProp[]>([]);
  const [filterId, setFilterId] = useState<AuraFilterId>("blood-moon");
  const [curseText, setCurseText] = useState<string>(FUNNY_CURSES[0]);
  const [muted, setMuted] = useState<boolean>(false);

  const [status, setStatus] = useState<RitualStatus>("idle");
  const [sequence, setSequence] = useState<ActiveSequence>("none");
  const [chantIdx, setChantIdx] = useState<number>(0);
  const [lightningFlash, setLightningFlash] = useState<boolean>(false);
  const [isDraggingFile, setIsDraggingFile] = useState<boolean>(false);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [sessionState, setSessionState] = useState<"none" | "stored" | "purged">("none");
  const [sparks, setSparks] = useState<Spark[]>([]);
  const [logs, setLogs] = useState<LogEntry[]>([
    {
      id: 1,
      text: "Altar ready. Photo meeda click chesi props pettu.",
      tone: "amber",
    },
  ]);

  const [draggingUid, setDraggingUid] = useState<string | null>(null);
  const dragMovedRef = useRef<boolean>(false);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const sparkIdRef = useRef<number>(1);
  const logIdRef = useRef<number>(2);
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    const restoreTimer = window.setTimeout(() => {
      const restored = loadSessionImage();
      if (restored) {
        setImageSrc(restored.dataUrl);
        setImageLabel(restored.label);
        setSessionState("stored");
        setLogs((prev) =>
          [
            {
              id: logIdRef.current++,
              text: `Restored “${restored.label}” from this session (auto-clears on download).`,
              tone: "amber" as const,
            },
            ...prev,
          ].slice(0, 4)
        );
      }
    }, 0);
    return () => {
      window.clearTimeout(restoreTimer);
      clearTimers();
    };
  }, [clearTimers]);

  const pushLog = useCallback((text: string, tone: LogEntry["tone"] = "amber") => {
    const id = logIdRef.current++;
    setLogs((prev) => [{ id, text, tone }, ...prev].slice(0, 4));
  }, []);

  const currentFilter =
    AURA_FILTERS.find((f) => f.id === filterId) ?? AURA_FILTERS[0];
  const selectedProp =
    RITUAL_PROPS.find((p) => p.id === selectedPropId) ?? RITUAL_PROPS[0];

  const dramaScore = useMemo(() => {
    if (status === "blessed") return 0;
    const propScore = Math.min(60, placedProps.length * 7);
    const filterBonus =
      filterId === "normal" ? 0 : filterId === "deep-fried" ? 28 : 20;
    const ritualBonus = status === "cursed" ? 20 : 0;
    return Math.min(100, propScore + filterBonus + ritualBonus);
  }, [placedProps.length, filterId, status]);

  const dramaLabel = useMemo(() => {
    if (status === "blessed") return "Kirak Clean ✨";
    if (dramaScore >= 90) return "MAX DRAMA RA BEY 🔥";
    if (dramaScore >= 65) return "Peak Chethabadi";
    if (dramaScore >= 40) return "Serial Villain Flashback";
    if (dramaScore >= 18) return "Pakkinti Aunty Gossip Level";
    return "Chinna Pareshani";
  }, [dramaScore, status]);

  const spawnSpark = useCallback((x: number, y: number, label: string) => {
    const id = sparkIdRef.current++;
    setSparks((prev) => [...prev.slice(-8), { id, x, y, label }]);
    const tid = window.setTimeout(() => {
      setSparks((prev) => prev.filter((s) => s.id !== id));
    }, 700);
    timersRef.current.push(tid);
  }, []);

  const readFileAsDataUrl = useCallback(
    async (file: File) => {
      if (!file.type.startsWith("image/")) return;
      try {
        const dataUrl = await compressImageFile(file);
        const cleanName =
          file.name.replace(/\.[^.]+$/, "") || "Uploaded Photo";
        setImageSrc(dataUrl);
        setImageLabel(cleanName);
        setPlacedProps([]);
        setStatus("idle");
        const saved = saveSessionImage(dataUrl, cleanName);
        setSessionState(saved ? "stored" : "none");
        pushLog(
          saved
            ? `Saved “${cleanName}” in session only — clears on download.`
            : `Loaded “${cleanName}” in memory (too large for session cache).`,
          "amber"
        );
      } catch {
        pushLog("Ee image open kaaledu bey. Inko PNG/JPG try chey.", "red");
      }
    },
    [pushLog]
  );

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) readFileAsDataUrl(file);
    e.target.value = "";
  };

  const handleDropFile = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDraggingFile(false);
    const file = e.dataTransfer.files?.[0];
    if (file) readFileAsDataUrl(file);
  };

  const selectSample = (sample: SampleTarget, customCurse?: string) => {
    clearSessionImage();
    setSessionState("none");
    setImageSrc(sample.dataUrl);
    setImageLabel(sample.label);
    setPlacedProps([]);
    setStatus("idle");
    if (customCurse) setCurseText(customCurse);
    pushLog(`Summoned target: ${sample.emoji} ${sample.label}`, "amber");
  };

  const getRelativePct = (clientX: number, clientY: number) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return null;
    return {
      x: Math.max(4, Math.min(96, ((clientX - rect.left) / rect.width) * 100)),
      y: Math.max(4, Math.min(96, ((clientY - rect.top) / rect.height) * 100)),
    };
  };

  const handleStageClick = (e: MouseEvent<HTMLDivElement>) => {
    if (sequence !== "none") return;
    if (dragMovedRef.current) {
      dragMovedRef.current = false;
      return;
    }
    const pos = getRelativePct(e.clientX, e.clientY);
    if (!pos) return;
    const newProp: PlacedProp = {
      uid: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      propId: selectedPropId,
      x: pos.x,
      y: pos.y,
      scale: propScale,
      rotation: Math.round((Math.random() - 0.5) * 34),
    };
    setPlacedProps((prev) => [...prev, newProp]);
    playPropSound(selectedProp.sound, muted);
    spawnSpark(
      pos.x,
      pos.y,
      selectedProp.id === "voodoo-pin"
        ? "OUCH!"
        : selectedProp.id === "coconut"
          ? "CRACK!"
          : selectedProp.id === "lightning"
            ? "ZAP!"
            : "POOF!"
    );
    pushLog(
      `Placed ${selectedProp.emoji} ${selectedProp.label} (${Math.round(pos.x)}%, ${Math.round(pos.y)}%)`,
      selectedProp.id === "voodoo-pin" ? "red" : "amber"
    );
  };

  const handlePropPointerDown = (
    e: PointerEvent<HTMLDivElement>,
    uid: string
  ) => {
    if (sequence !== "none") return;
    e.stopPropagation();
    dragMovedRef.current = false;
    setDraggingUid(uid);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePropPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!draggingUid) return;
    e.stopPropagation();
    dragMovedRef.current = true;
    const pos = getRelativePct(e.clientX, e.clientY);
    if (!pos) return;
    setPlacedProps((prev) =>
      prev.map((p) => (p.uid === draggingUid ? { ...p, x: pos.x, y: pos.y } : p))
    );
  };

  const handlePropPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!draggingUid) return;
    e.stopPropagation();
    setDraggingUid(null);
  };

  const removeProp = (e: MouseEvent, uid: string) => {
    e.stopPropagation();
    setPlacedProps((prev) => prev.filter((p) => p.uid !== uid));
    pushLog("Altar nundi oka prop teesesinam.", "amber");
  };

  const handleQuickFullRitual = () => {
    const combo: Omit<PlacedProp, "uid">[] = [
      { propId: "lemon", x: 16, y: 80, scale: 1.15, rotation: -12 },
      { propId: "red-chilli", x: 26, y: 84, scale: 1.1, rotation: 18 },
      { propId: "red-chilli", x: 74, y: 84, scale: 1.1, rotation: -20 },
      { propId: "lemon", x: 84, y: 80, scale: 1.15, rotation: 14 },
      { propId: "camphor", x: 50, y: 86, scale: 1.25, rotation: 0 },
      { propId: "kumkum", x: 50, y: 24, scale: 0.95, rotation: 0 },
      { propId: "voodoo-pin", x: 28, y: 36, scale: 1.05, rotation: -28 },
      { propId: "voodoo-pin", x: 72, y: 36, scale: 1.05, rotation: 28 },
      { propId: "nimbu-mirchi", x: 15, y: 18, scale: 1.15, rotation: -8 },
      { propId: "skull", x: 85, y: 18, scale: 1.1, rotation: 10 },
      { propId: "marigold", x: 35, y: 12, scale: 0.95, rotation: -12 },
      { propId: "marigold", x: 65, y: 12, scale: 0.95, rotation: 12 },
    ];
    setPlacedProps(
      combo.map((item, idx) => ({
        ...item,
        uid: `combo-${Date.now()}-${idx}`,
      }))
    );
    if (filterId === "normal") setFilterId("blood-moon");
    playPropSound("coconut", muted);
    spawnSpark(50, 50, "FULL COMBO BEY!");
    pushLog("One-click full chethabadi combo dimpinam!", "red");
  };

  const handleRandomSprinkle = () => {
    const added: PlacedProp[] = Array.from({ length: 5 }, (_, idx) => {
      const pick = RITUAL_PROPS[Math.floor(Math.random() * RITUAL_PROPS.length)];
      return {
        uid: `rand-${Date.now()}-${idx}`,
        propId: pick.id,
        x: 12 + Math.random() * 76,
        y: 12 + Math.random() * 76,
        scale: 0.8 + Math.random() * 0.55,
        rotation: Math.round((Math.random() - 0.5) * 44),
      };
    });
    setPlacedProps((prev) => [...prev, ...added]);
    playPropSound("fire", muted);
    spawnSpark(50, 48, "GANDARGOLAM!");
    pushLog("5 random props challinam!", "amber");
  };

  const handleRandomCurse = () => {
    const others = FUNNY_CURSES.filter((c) => c !== curseText);
    setCurseText(others[Math.floor(Math.random() * others.length)]);
    pushLog("Kotha harmless shaapam ready.", "amber");
  };

  const handlePerformChethabadi = () => {
    if (sequence !== "none") return;
    clearTimers();
    if (placedProps.length === 0) handleQuickFullRitual();
    if (filterId === "normal") setFilterId("blood-moon");

    setSequence("curse");
    setChantIdx(0);
    playRitualDrama(muted);
    pushLog("Over-dramatic chethabadi start avtundi…", "red");

    RITUAL_CHANTS.forEach((_, idx) => {
      if (idx === 0) return;
      timersRef.current.push(window.setTimeout(() => setChantIdx(idx), idx * 520));
    });
    [250, 420, 1450, 1620, 2600].forEach((ms) => {
      timersRef.current.push(
        window.setTimeout(() => setLightningFlash(true), ms),
        window.setTimeout(() => setLightningFlash(false), ms + 110)
      );
    });
    timersRef.current.push(
      window.setTimeout(() => {
        setSequence("none");
        setStatus("cursed");
        setLightningFlash(false);
        pushLog("CHETHABADI DONE! Meme PNG download chesko.", "red");
      }, 3200)
    );
  };

  const handleRemoveDishti = () => {
    if (sequence !== "none") return;
    clearTimers();
    setSequence("dishti");
    setChantIdx(0);
    playDishtiChime(muted);
    pushLog("Virtual karpuram tho dishti teestunnam…", "emerald");

    DISHTI_CHANTS.forEach((_, idx) => {
      if (idx === 0) return;
      timersRef.current.push(window.setTimeout(() => setChantIdx(idx), idx * 460));
    });
    timersRef.current.push(
      window.setTimeout(() => {
        setSequence("none");
        setFilterId("normal");
        setStatus("blessed");
        setPlacedProps((prev) =>
          prev.filter((p) => p.propId !== "voodoo-pin" && p.propId !== "skull")
        );
        pushLog("Dishti poyindi! Target aura ippudu 100% safe.", "emerald");
      }, 1900)
    );
  };

  const handleDownload = async () => {
    if (isExporting) return;
    setIsExporting(true);
    try {
      await exportChethabadiPng({
        imageSrc,
        props: placedProps,
        filterId,
        curseText,
        status,
      });
      if (sessionState === "stored") {
        clearSessionImage();
        setSessionState("purged");
        pushLog("Downloaded! Uploaded photo purged from session.", "emerald");
      } else {
        pushLog("Exported high-res Meme PNG!", "emerald");
      }
    } finally {
      setIsExporting(false);
    }
  };

  const activeChants = sequence === "dishti" ? DISHTI_CHANTS : RITUAL_CHANTS;
  const activeChantText =
    activeChants[Math.min(chantIdx, activeChants.length - 1)];

  return (
    <div className="w-full">
      {/* Top Action Bar */}
      <div className="glass-panel mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-500/25 px-4 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-4 py-2 text-sm font-extrabold text-zinc-950 shadow-lg shadow-amber-500/25 transition hover:brightness-110 active:scale-95"
          >
            <ImagePlus className="h-4 w-4" />
            Upload Photo
          </button>

          <div className="hidden h-6 w-px bg-amber-500/20 sm:block" />

          <div className="flex flex-wrap items-center gap-1.5">
            {SAMPLE_TARGETS.map((sample) => (
              <button
                key={sample.id}
                type="button"
                onClick={() => selectSample(sample)}
                className={`cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                  imageLabel === sample.label
                    ? "border-amber-400/80 bg-amber-500/20 text-amber-100"
                    : "border-white/10 bg-zinc-900/70 text-zinc-300 hover:border-amber-400/40 hover:text-amber-100"
                }`}
              >
                <span className="mr-1.5">{sample.emoji}</span>
                {sample.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/10 bg-zinc-900/90 px-3 py-2 text-xs font-bold text-zinc-200 transition hover:border-amber-400/50"
          >
            {muted ? (
              <>
                <VolumeX className="h-4 w-4 text-red-400" />
                Muted
              </>
            ) : (
              <>
                <Volume2 className="h-4 w-4 text-emerald-400" />
                SFX On
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDownload}
            disabled={isExporting}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-amber-400/45 bg-amber-500/10 px-4 py-2 text-xs font-extrabold text-amber-200 transition hover:bg-amber-500/20 disabled:opacity-50"
          >
            <Download className="h-4 w-4" />
            {isExporting ? "Rendering…" : "Download PNG"}
          </button>
        </div>
      </div>

      {/* Session Privacy Status Pill */}
      {sessionState !== "none" && (
        <div
          className={`mb-5 flex flex-wrap items-center justify-between gap-2 rounded-xl border px-4 py-2 text-xs font-bold backdrop-blur-md ${
            sessionState === "stored"
              ? "border-amber-400/35 bg-amber-950/35 text-amber-200"
              : "border-emerald-400/35 bg-emerald-950/35 text-emerald-200"
          }`}
        >
          <span>
            {sessionState === "stored"
              ? "⏳ Photo held in this browser session only (no DB, no server) — auto-clears right after download."
              : "✓ Meme downloaded & uploaded photo purged from this browser session."}
          </span>
          {sessionState === "stored" && (
            <button
              type="button"
              onClick={() => {
                clearSessionImage();
                setSessionState("purged");
                setImageSrc(SAMPLE_TARGETS[0].dataUrl);
                setImageLabel(SAMPLE_TARGETS[0].label);
                setPlacedProps([]);
                setStatus("idle");
                pushLog("Manually purged uploaded photo from session.", "emerald");
              }}
              className="cursor-pointer rounded-lg border border-amber-300/40 bg-zinc-950/60 px-2.5 py-1 text-[11px] font-extrabold text-amber-200 transition hover:bg-amber-500/20"
            >
              Purge Now
            </button>
          )}
        </div>
      )}

      {/* Main Two-Column Studio */}
      <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
        {/* LEFT: Theatrical Altar Pedestal */}
        <div className="flex flex-col items-center lg:col-span-7">
          <div
            className={`brass-frame muggu-floor relative w-full max-w-[600px] rounded-md border-[3px] p-6 transition-all duration-300 sm:p-8 ${
              status === "blessed"
                ? "border-[#d4a514]"
                : sequence === "curse"
                  ? "animate-ritual-shake border-[#c1121f]"
                  : "border-[#b8860b]"
            }`}
          >
            <div className="pasupu-kumkuma pointer-events-none absolute inset-x-0 top-0 h-1.5 opacity-90" />
            <div className="pasupu-kumkuma pointer-events-none absolute inset-x-0 bottom-0 h-1.5 opacity-90" />
            {["top-2.5 left-2.5", "top-2.5 right-2.5", "bottom-2.5 left-2.5", "bottom-2.5 right-2.5"].map((pos) => (
              <span
                key={pos}
                className={`pointer-events-none absolute ${pos} h-4 w-4 rounded-full bg-[radial-gradient(circle_at_40%_35%,#ff3b4a,#c1121f_60%,#6b0710)] shadow-[0_0_0_3px_rgba(212,165,20,0.85)]`}
              />
            ))}

            <div className="pointer-events-none absolute -top-10 left-8 h-24 w-24 rounded-full bg-amber-100/10 blur-2xl animate-smoke-rise" />
            <div
              className="pointer-events-none absolute -top-12 right-10 h-28 w-28 rounded-full bg-red-200/10 blur-2xl animate-smoke-rise"
              style={{ animationDelay: "2.4s" }}
            />

            {[
              "-top-9 -left-5",
              "-top-9 -right-5",
              "-bottom-8 -left-5",
              "-bottom-8 -right-5",
            ].map((pos, idx) => (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                key={pos}
                src={DEEPAM_URL}
                alt=""
                aria-hidden="true"
                draggable={false}
                style={{ animationDelay: `${idx * 0.4}s` }}
                className={`pointer-events-none absolute ${pos} z-20 h-14 w-14 animate-lamp sm:h-16 sm:w-16`}
              />
            ))}

            <div
              ref={stageRef}
              onClick={handleStageClick}
              onDragOver={(e) => {
                e.preventDefault();
                setIsDraggingFile(true);
              }}
              onDragLeave={() => setIsDraggingFile(false)}
              onDrop={handleDropFile}
              className={`relative aspect-square w-full cursor-crosshair overflow-hidden rounded-sm border-2 border-[#f5efe0]/50 bg-zinc-950 shadow-[0_0_0_6px_rgba(36,23,14,0.9),0_0_0_8px_rgba(245,239,224,0.35)] select-none ${
                isDraggingFile ? "ring-4 ring-amber-400" : ""
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imageSrc}
                alt={imageLabel}
                draggable={false}
                style={{ filter: currentFilter.cssFilter }}
                className="h-full w-full object-cover transition-all duration-300"
              />

              {currentFilter.tintColor !== "transparent" && (
                <div
                  className="pointer-events-none absolute inset-0 transition-colors duration-300"
                  style={{ backgroundColor: currentFilter.tintColor }}
                />
              )}

              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_36%,rgba(0,0,0,0.72)_100%)]" />

              <YantraOverlay
                active={sequence === "curse"}
                blessed={status === "blessed" || sequence === "dishti"}
              />

              {placedProps.map((item) => {
                const def = RITUAL_PROPS.find((p) => p.id === item.propId);
                if (!def) return null;
                return (
                  <div
                    key={item.uid}
                    onPointerDown={(e) => handlePropPointerDown(e, item.uid)}
                    onPointerMove={handlePropPointerMove}
                    onPointerUp={handlePropPointerUp}
                    onClick={(e) => e.stopPropagation()}
                    style={{
                      left: `${item.x}%`,
                      top: `${item.y}%`,
                      width: `${Math.round(def.defaultSize * item.scale * 1.3)}px`,
                      transform: `translate(-50%, -50%) rotate(${item.rotation}deg)`,
                    }}
                    className={`group absolute z-10 aspect-square cursor-grab touch-none leading-none drop-shadow-[0_8px_10px_rgba(0,0,0,0.8)] active:cursor-grabbing ${
                      sequence === "curse" ? "animate-pulse" : ""
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={propArtUrl(def.id)}
                      alt={def.label}
                      draggable={false}
                      className="pointer-events-none h-full w-full"
                    />
                    <button
                      type="button"
                      onClick={(e) => removeProp(e, item.uid)}
                      aria-label={`Remove ${def.label}`}
                      className="absolute -top-2 -right-2 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full bg-red-600 text-white opacity-0 shadow-md transition group-hover:opacity-100"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                );
              })}

              {sparks.map((spark) => (
                <div
                  key={spark.id}
                  style={{ left: `${spark.x}%`, top: `${spark.y}%` }}
                  className="pointer-events-none absolute z-30 -translate-x-1/2 -translate-y-1/2 animate-spark-pop rounded-full bg-gradient-to-r from-amber-300 to-orange-400 px-3 py-0.5 text-xs font-black tracking-wide text-zinc-950 shadow-xl"
                >
                  {spark.label}
                </div>
              ))}

              {status !== "idle" && sequence === "none" && (
                <div
                  className={`pointer-events-none absolute top-6 right-5 z-20 -rotate-12 animate-stamp-slam rounded-md border-[5px] border-double px-4 py-2 text-center mix-blend-screen ${
                    status === "blessed"
                      ? "border-[#facc15] text-[#facc15]"
                      : "border-[#ff2a3a] text-[#ff2a3a]"
                  }`}
                >
                  <div className="text-lg tracking-[0.12em] sm:text-2xl" style={{ fontFamily: "var(--font-display)" }}>
                    {status === "blessed" ? "SAFE GA UNNAV" : "CHETHABADI DONE"}
                  </div>
                </div>
              )}

              {sequence !== "none" && (
                <div
                  className={`pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center p-6 text-center backdrop-blur-[2px] ${
                    sequence === "dishti"
                      ? "bg-emerald-950/50"
                      : "bg-red-950/55"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={sequence === "dishti" ? DEEPAM_URL : propArtUrl("camphor")}
                    alt=""
                    aria-hidden="true"
                    className="mb-2 h-24 w-24 animate-lamp"
                  />
                  <div className="w-full max-w-sm rounded-sm border border-[#d4a514]/60 bg-[#140c07]/92 px-5 py-4 shadow-2xl">
                    <div
                      className={`font-mono text-[11px] font-bold tracking-[0.22em] uppercase ${
                        sequence === "dishti"
                          ? "text-emerald-400"
                          : "text-red-400"
                      }`}
                    >
                      {sequence === "dishti"
                        ? "Dishti teestunnam…"
                        : "Chethabadi jarugutundi…"}
                    </div>
                    <p className="mt-1.5 text-sm font-extrabold text-amber-100 sm:text-base">
                      {activeChantText}
                    </p>
                    <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
                      <div
                        className={`h-full rounded-full ${
                          sequence === "dishti"
                            ? "animate-progress-dishti bg-gradient-to-r from-emerald-400 to-teal-300"
                            : "animate-progress-curse bg-gradient-to-r from-red-500 via-orange-500 to-amber-400"
                        }`}
                      />
                    </div>
                  </div>
                </div>
              )}

              {lightningFlash && (
                <div className="pointer-events-none absolute inset-0 z-40 bg-white/80" />
              )}

              {isDraggingFile && (
                <div className="pointer-events-none absolute inset-0 z-40 flex items-center justify-center bg-zinc-950/85 text-center">
                  <div className="rounded-2xl border-2 border-dashed border-amber-400 px-7 py-5 text-lg font-extrabold text-amber-200">
                    Target photo ikkada padeyi bey!
                  </div>
                </div>
              )}

              {placedProps.length === 0 && sequence === "none" && (
                <div className="pointer-events-none absolute bottom-3 left-1/2 z-20 -translate-x-1/2 rounded-full border border-amber-400/45 bg-zinc-950/85 px-4 py-1.5 text-xs font-bold whitespace-nowrap text-amber-200 shadow-lg backdrop-blur-sm">
                  Photo meeda click chesi {selectedProp.label} pettu
                </div>
              )}
            </div>

            <div className="mt-5 rounded-sm border border-[#f5efe0]/25 bg-[#140c07]/90 px-4 py-3 text-center">
              <div className="font-mono text-[10px] font-bold tracking-[0.24em] text-amber-400/85 uppercase">
                {status === "blessed"
                  ? "Safe Status"
                  : "Active Harmless Shaapam"}
              </div>
              <p className="mt-1 text-sm font-extrabold text-amber-50 sm:text-base">
                {status === "blessed"
                  ? "“All dishti removed! Fast Wi-Fi & warm samosas restored.”"
                  : `“${curseText || FUNNY_CURSES[0]}”`}
              </p>
            </div>
          </div>

          <div className="mt-10 flex w-full max-w-[600px] flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handlePerformChethabadi}
              disabled={sequence !== "none"}
              className="group inline-flex flex-1 cursor-pointer items-center justify-center gap-2.5 rounded-md border-2 border-[#d4a514] bg-[radial-gradient(circle_at_50%_30%,#e11d2a,#8b0a14)] px-6 py-4 text-lg tracking-wide text-[#fff4d6] shadow-[0_12px_32px_-8px_rgba(193,18,31,0.8)] transition hover:brightness-110 active:scale-[0.98] disabled:opacity-60"
              style={{ fontFamily: "var(--font-display)" }}
            >
              <Flame className="h-5 w-5 transition-transform group-hover:scale-125" />
              CHETHABADI CHEY
            </button>

            <button
              type="button"
              onClick={handleRemoveDishti}
              disabled={sequence !== "none"}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-md border-2 border-[#d4a514]/70 bg-[radial-gradient(circle_at_50%_30%,#e6b422,#a37c0a)] px-5 py-4 text-base text-[#2a1606] transition hover:brightness-110 active:scale-[0.98] disabled:opacity-60"
              style={{ fontFamily: "var(--font-display)" }}
            >
              <Sparkles className="h-4 w-4" />
              Dishti Teeyi
            </button>
          </div>
        </div>

        {/* RIGHT: Tabbed Control Panel */}
        <ControlPanel
          activeTab={activeTab}
          onTabChange={setActiveTab}
          imageSrc={imageSrc}
          selectedPropId={selectedPropId}
          onSelectProp={setSelectedPropId}
          propScale={propScale}
          onScaleChange={setPropScale}
          placedCount={placedProps.length}
          status={status}
          filterId={filterId}
          onSelectFilter={(id) => {
            setFilterId(id);
            const found = AURA_FILTERS.find((f) => f.id === id);
            if (found) pushLog(`Switched aura to ${found.label}.`, "amber");
          }}
          curseText={curseText}
          onCurseChange={setCurseText}
          dramaScore={dramaScore}
          dramaLabel={dramaLabel}
          logs={logs}
          onUndo={() => {
            setPlacedProps((prev) => prev.slice(0, -1));
            pushLog("Last prop teesesinam.", "amber");
          }}
          onClear={() => {
            setPlacedProps([]);
            setStatus("idle");
            pushLog("Altar motham clean chesinam.", "amber");
          }}
          onFullCombo={handleQuickFullRitual}
          onSprinkle={handleRandomSprinkle}
          onRandomCurse={handleRandomCurse}
          onResetAll={() => {
            setPlacedProps([]);
            setStatus("idle");
            setFilterId("blood-moon");
            pushLog("Reset altar to factory drama.", "amber");
          }}
        />
      </div>

      <HallOfInfamy onSelect={selectSample} />
    </div>
  );
}