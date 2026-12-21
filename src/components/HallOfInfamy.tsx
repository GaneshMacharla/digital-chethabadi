"use client";

import { SAMPLE_TARGETS, type SampleTarget } from "@/lib/chethabadi-data";

const INFAMY_SHOWCASE = [
  {
    sampleIdx: 0,
    tag: "#1 MOST CURSED",
    title: "1-Bar Wi-Fi Router",
    curse: "Nee buffering circle vachhe Tuesday daaka tirugutune undali ra bey",
    stats: "14,209 pokes",
  },
  {
    sampleIdx: 1,
    tag: "PUBLIC ENEMY",
    title: "Mehdipatnam Red Signal",
    curse: "Nee timer 999 nundi 0 ki okka second lo padipovali",
    stats: "9,842 pokes",
  },
  {
    sampleIdx: 2,
    tag: "FRIDAY NIGHT",
    title: "Prod Bug at Friday 5:59 PM",
    curse: "Daakkunna semicolon ippatikaina bayataki raavali bey",
    stats: "7,510 pokes",
  },
  {
    sampleIdx: 3,
    tag: "2 AM SPECIAL",
    title: "Chevi Daggara Doma",
    curse: "Chappatlu kottinappudu 2 inch tho tappinchukovaddu",
    stats: "11,337 pokes",
  },
];

interface HallOfInfamyProps {
  onSelect: (sample: SampleTarget, curse: string) => void;
}

export function HallOfInfamy({ onSelect }: HallOfInfamyProps) {
  return (
    <section className="mt-14">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
        <div>
          <div className="font-mono text-[11px] font-bold tracking-[0.22em] text-amber-400 uppercase">
            Hall of Infamy
          </div>
          <h2
            className="mt-1 text-xl font-black text-amber-100 sm:text-2xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Hyderabad&apos;s Most Cursed Villains
          </h2>
        </div>
        <span className="text-xs font-medium text-zinc-400">
          Ye villain ni click chesina altar meediki vastadu
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {INFAMY_SHOWCASE.map((card) => {
          const sample = SAMPLE_TARGETS[card.sampleIdx];
          return (
            <button
              key={card.title}
              type="button"
              onClick={() => {
                onSelect(sample, card.curse);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="glass-panel group cursor-pointer overflow-hidden rounded-2xl border border-amber-500/20 text-left transition hover:-translate-y-1 hover:border-amber-400/60"
            >
              <div className="relative h-36 w-full overflow-hidden bg-zinc-900">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={sample.dataUrl}
                  alt={card.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
                <span className="absolute top-2.5 left-2.5 rounded-full border border-amber-400/40 bg-zinc-950/85 px-2.5 py-0.5 font-mono text-[10px] font-bold text-amber-300">
                  {card.tag}
                </span>
              </div>
              <div className="p-3.5">
                <div className="text-sm font-extrabold text-amber-50">
                  {sample.emoji} {card.title}
                </div>
                <p className="mt-1 line-clamp-2 text-xs text-zinc-400">
                  “{card.curse}”
                </p>
                <div className="mt-3 flex items-center justify-between text-[11px] font-bold">
                  <span className="text-red-400">{card.stats}</span>
                  <span className="text-amber-300 transition group-hover:translate-x-0.5">
                    Load chey →
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}