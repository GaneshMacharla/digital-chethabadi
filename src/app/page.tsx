import { ChethabadiStudio } from "@/components/ChethabadiStudio";
import { EmberField } from "@/components/EmberField";

const TICKER_ITEMS = [
  "🔥 4,209 Slow Wi-Fi Routers Cursed Today",
  "🍋 Fresh Digital Lemons Restocked",
  "🌶️ Extra-Spicy Dishti Mode Active",
  "⚡ Zero Actual Magic Guaranteed",
  "🪔 100% Browser-Side Privacy",
  "💀 Peak Telugu Cinema Drama Energy",
];

const STEPS = [
  { num: "01", title: "Upload Target", desc: "Photo of Wi-Fi, Monday, or your friend" },
  { num: "02", title: "Decorate Altar", desc: "Stamp lemons, chillies, pins & filters" },
  { num: "03", title: "Cast & Download", desc: "Trigger drama & save the meme PNG" },
];

export default function HomePage() {
  return (
    <div className="bg-sacred-grid relative min-h-screen overflow-x-clip">
      <EmberField />

      {/* Scrolling Live Parody Ticker */}
      <div className="relative z-10 overflow-hidden border-b border-amber-500/20 bg-zinc-950/85 py-2 backdrop-blur-md">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap font-mono text-[11px] font-bold tracking-wider text-amber-300/90 uppercase">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-2">
              {item}
              <span className="text-red-500/70">✦</span>
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-7 sm:px-6 sm:py-10 lg:px-8">
        {/* Theatrical Hero Header */}
        <header className="mb-8 text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-gradient-to-r from-red-950/70 via-amber-950/50 to-red-950/70 px-4 py-1.5 text-[11px] font-bold tracking-[0.2em] text-amber-300 uppercase shadow-lg shadow-red-950/50 backdrop-blur-md">
            <span>🧿</span>
            100% Fake • 1000% Dramatic • Zero Harm
            <span>🌶️</span>
          </div>

          <h1
            className="bg-gradient-to-b from-amber-100 via-amber-400 to-red-500 bg-clip-text text-4xl font-black tracking-tight text-transparent drop-shadow-[0_6px_28px_rgba(220,38,38,0.35)] sm:text-6xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Digital Chethabadi
          </h1>

          <p className="mx-auto mt-3 max-w-2xl text-sm font-medium text-amber-100/80 sm:text-base">
            The internet&apos;s most over-the-top meme altar. Upload any photo,
            slap on sacred lemons &amp; spicy chillies, summon fake thunder, and
            download a certified masterpiece.
          </p>

          {/* Compact 3-Step Visual Guide */}
          <div className="mx-auto mt-6 grid max-w-3xl grid-cols-1 gap-2.5 sm:grid-cols-3">
            {STEPS.map((step) => (
              <div
                key={step.num}
                className="glass-panel flex items-center gap-3 rounded-2xl border border-amber-500/15 px-4 py-2.5 text-left"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400/25 to-red-600/25 font-mono text-xs font-black text-amber-300 ring-1 ring-amber-400/40">
                  {step.num}
                </span>
                <div>
                  <div className="text-xs font-extrabold text-amber-100">
                    {step.title}
                  </div>
                  <div className="text-[11px] text-zinc-400">{step.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </header>

        {/* Main Studio */}
        <main>
          <ChethabadiStudio />
        </main>

        {/* Cheeky Disclaimer Footer */}
        <footer className="mt-16 border-t border-amber-500/15 pt-6 text-center text-xs text-amber-100/55">
          <div className="mx-auto mb-2 flex max-w-md items-center justify-center gap-3 text-amber-400/40">
            <span className="h-px flex-1 bg-amber-500/25" />
            <span>🪔</span>
            <span className="h-px flex-1 bg-amber-500/25" />
          </div>
          <p className="font-bold text-amber-200/80">
            Parody &amp; comedy entertainment only — zero real rituals, zero
            harm, pure meme energy.
          </p>
          <p className="mt-1">
            Uploaded photos never leave your browser. We don&apos;t even have a
            backend — the spirits refused to pay for cloud hosting.
          </p>
        </footer>
      </div>
    </div>
  );
}