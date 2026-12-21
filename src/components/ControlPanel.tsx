"use client";

import {
  Dices,
  Palette,
  RotateCcw,
  ScrollText,
  Shuffle,
  Terminal,
  Trash2,
  Undo2,
  Wand2,
} from "lucide-react";
import {
  AURA_FILTERS,
  FUNNY_CURSES,
  RITUAL_PROPS,
  type AuraFilterId,
  type PropId,
} from "@/lib/chethabadi-data";
import { propArtUrl } from "@/lib/prop-art";

export interface LogEntry {
  id: number;
  text: string;
  tone: "amber" | "red" | "emerald";
}

export type ControlTab = "props" | "aura" | "curse";

interface ControlPanelProps {
  activeTab: ControlTab;
  onTabChange: (tab: ControlTab) => void;
  imageSrc: string;
  selectedPropId: PropId;
  onSelectProp: (id: PropId) => void;
  propScale: number;
  onScaleChange: (scale: number) => void;
  placedCount: number;
  status: "idle" | "cursed" | "blessed";
  filterId: AuraFilterId;
  onSelectFilter: (id: AuraFilterId) => void;
  curseText: string;
  onCurseChange: (text: string) => void;
  dramaScore: number;
  dramaLabel: string;
  logs: LogEntry[];
  onUndo: () => void;
  onClear: () => void;
  onFullCombo: () => void;
  onSprinkle: () => void;
  onRandomCurse: () => void;
  onResetAll: () => void;
}

export function ControlPanel({
  activeTab,
  onTabChange,
  imageSrc,
  selectedPropId,
  onSelectProp,
  propScale,
  onScaleChange,
  placedCount,
  status,
  filterId,
  onSelectFilter,
  curseText,
  onCurseChange,
  dramaScore,
  dramaLabel,
  logs,
  onUndo,
  onClear,
  onFullCombo,
  onSprinkle,
  onRandomCurse,
  onResetAll,
}: ControlPanelProps) {
  return (
    <div className="flex flex-col gap-4 lg:col-span-5">
      {/* Live Cursed Drama Meter */}
      <div className="glass-panel rounded-2xl border border-amber-500/20 p-4">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-bold tracking-widest text-amber-300 uppercase">
            Drama Meter
          </span>
          <span
            className={`text-xs font-extrabold ${
              status === "blessed" ? "text-emerald-300" : "text-amber-200"
            }`}
          >
            {dramaLabel} • {dramaScore}%
          </span>
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-zinc-900 ring-1 ring-white/10">
          <div
            style={{ width: `${dramaScore}%` }}
            className={`h-full rounded-full transition-all duration-500 ${
              status === "blessed"
                ? "bg-emerald-400"
                : "bg-gradient-to-r from-amber-400 via-orange-500 to-red-600"
            }`}
          />
        </div>
      </div>

      {/* Tabbed Editor Card */}
      <div className="glass-panel overflow-hidden rounded-2xl border border-amber-500/25">
        <div className="grid grid-cols-3 border-b border-white/10 bg-zinc-950/60 p-1.5">
          {(
            [
              { id: "props", label: "Props", icon: Wand2 },
              { id: "aura", label: "Aura", icon: Palette },
              { id: "curse", label: "Curse", icon: ScrollText },
            ] as const
          ).map(({ id, label, icon: Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onTabChange(id)}
                className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-extrabold transition ${
                  active
                    ? "bg-gradient-to-b from-amber-500/25 to-red-500/20 text-amber-200 ring-1 ring-amber-400/50"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
              </button>
            );
          })}
        </div>

        <div className="p-4">
          {activeTab === "props" && (
            <div>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-zinc-400">
                  Vasthuvu select chesi photo meeda click chey
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={onSprinkle}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/10 bg-zinc-900 px-2.5 py-1 text-[11px] font-bold text-zinc-200 transition hover:border-amber-400/40"
                  >
                    <Dices className="h-3 w-3 text-amber-300" />
                    Sprinkle
                  </button>
                  <button
                    type="button"
                    onClick={onFullCombo}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-amber-400/45 bg-amber-500/15 px-2.5 py-1 text-[11px] font-bold text-amber-300 transition hover:bg-amber-500/25"
                  >
                    <Wand2 className="h-3 w-3" />
                    Full Combo
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {RITUAL_PROPS.map((prop) => {
                  const active = prop.id === selectedPropId;
                  return (
                    <button
                      key={prop.id}
                      type="button"
                      onClick={() => onSelectProp(prop.id)}
                      className={`group flex cursor-pointer flex-col items-center gap-1.5 rounded-xl border px-2 py-3 text-center transition active:scale-95 ${
                        active
                          ? "border-amber-400 bg-gradient-to-b from-amber-500/25 to-red-950/40 shadow-md shadow-amber-900/30"
                          : "border-white/10 bg-zinc-900/60 hover:border-amber-400/40"
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={propArtUrl(prop.id)}
                        alt=""
                        aria-hidden="true"
                        className="h-14 w-14 rounded-full bg-[radial-gradient(circle,#6b4a2e_0%,#3a2616_70%)] p-1 shadow-[inset_0_0_0_1px_rgba(245,239,224,0.25)] transition-transform group-hover:scale-110"
                      />
                      <span className="text-[11px] leading-tight font-bold text-zinc-100">
                        {prop.label}
                      </span>
                      <span className="text-[9.5px] leading-tight text-zinc-500">
                        {prop.shortHint}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3">
                <label className="flex flex-1 items-center gap-2.5 text-xs font-bold text-zinc-300">
                  <span>Size</span>
                  <input
                    type="range"
                    min={0.6}
                    max={2}
                    step={0.1}
                    value={propScale}
                    onChange={(e) => onScaleChange(parseFloat(e.target.value))}
                    className="h-1.5 flex-1 cursor-pointer accent-amber-400"
                  />
                  <span className="w-8 text-right font-mono text-amber-300">
                    {propScale.toFixed(1)}x
                  </span>
                </label>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={onUndo}
                    disabled={placedCount === 0}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/10 bg-zinc-900 px-2.5 py-1.5 text-xs font-bold text-zinc-300 transition hover:border-amber-400/40 disabled:opacity-35"
                  >
                    <Undo2 className="h-3.5 w-3.5" />
                    Undo
                  </button>
                  <button
                    type="button"
                    onClick={onClear}
                    disabled={placedCount === 0 && status === "idle"}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/10 bg-zinc-900 px-2.5 py-1.5 text-xs font-bold text-red-300 transition hover:border-red-400/50 disabled:opacity-35"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Clear
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === "aura" && (
            <div>
              <p className="mb-3 text-xs font-bold text-zinc-400">
                Live preview of each cinema-level filter on your photo:
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {AURA_FILTERS.map((f) => {
                  const active = f.id === filterId;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => onSelectFilter(f.id)}
                      className={`group cursor-pointer overflow-hidden rounded-xl border text-left transition active:scale-95 ${
                        active
                          ? "border-amber-400 ring-2 ring-amber-400/35"
                          : "border-white/10 hover:border-amber-400/45"
                      }`}
                    >
                      <div className="relative h-20 w-full overflow-hidden bg-zinc-900">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={imageSrc}
                          alt={f.label}
                          style={{ filter: f.cssFilter }}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        {f.tintColor !== "transparent" && (
                          <div
                            className="pointer-events-none absolute inset-0"
                            style={{ backgroundColor: f.tintColor }}
                          />
                        )}
                        <span className="absolute top-1.5 right-1.5 rounded bg-zinc-950/80 px-1.5 py-0.5 text-[10px] font-bold text-amber-200">
                          {f.badge}
                        </span>
                      </div>
                      <div className="bg-zinc-950/90 px-2.5 py-2 text-xs font-extrabold text-zinc-100">
                        {f.label}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === "curse" && (
            <div>
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-zinc-400">
                  Oka chinna harmless pareshani select chey
                </span>
                <button
                  type="button"
                  onClick={onRandomCurse}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-amber-400/40 bg-amber-500/10 px-2.5 py-1 text-xs font-bold text-amber-200 transition hover:bg-amber-500/20"
                >
                  <Shuffle className="h-3 w-3" />
                  Random
                </button>
              </div>

              <div className="mb-3 grid max-h-56 grid-cols-1 gap-1.5 overflow-y-auto pr-1">
                {FUNNY_CURSES.map((c) => {
                  const active = curseText === c;
                  return (
                    <button
                      key={c}
                      type="button"
                      onClick={() => onCurseChange(c)}
                      className={`cursor-pointer rounded-xl border px-3 py-2 text-left text-xs font-semibold transition ${
                        active
                          ? "border-amber-400 bg-amber-500/20 text-amber-100"
                          : "border-white/10 bg-zinc-900/60 text-zinc-300 hover:border-amber-400/35"
                      }`}
                    >
                      {c}
                    </button>
                  );
                })}
              </div>

              <input
                type="text"
                maxLength={90}
                value={curseText}
                onChange={(e) => onCurseChange(e.target.value)}
                placeholder="Leda nee own silly shaapam raayi…"
                className="w-full rounded-xl border border-white/15 bg-zinc-900 px-3 py-2.5 text-sm font-semibold text-amber-50 placeholder-zinc-500 outline-none focus:border-amber-400"
              />

              <div className="mt-3 flex items-center justify-between text-[11px] text-zinc-500">
                <span>Comedy kosame — friendly ga undali bey.</span>
                <button
                  type="button"
                  onClick={onResetAll}
                  className="inline-flex cursor-pointer items-center gap-1 font-bold text-zinc-400 hover:text-amber-300"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset All
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mini Ritual Console Log */}
      <div className="glass-panel rounded-2xl border border-white/10 p-3.5">
        <div className="mb-2 flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-[0.2em] text-amber-300/80 uppercase">
          <Terminal className="h-3 w-3" />
          Live Altar Console
        </div>
        <ul className="space-y-1 font-mono text-[11px]">
          {logs.map((entry, idx) => (
            <li
              key={entry.id}
              className={`truncate transition-opacity ${
                idx === 0
                  ? "opacity-100"
                  : idx === 1
                    ? "opacity-75"
                    : "opacity-45"
              } ${
                entry.tone === "red"
                  ? "text-red-300"
                  : entry.tone === "emerald"
                    ? "text-emerald-300"
                    : "text-amber-100/85"
              }`}
            >
              <span className="mr-1.5 text-zinc-500">&gt;</span>
              {entry.text}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}