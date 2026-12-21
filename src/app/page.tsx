import { ChethabadiStudio } from "@/components/ChethabadiStudio";
import { EmberField } from "@/components/EmberField";
import { AdUnit } from "@/components/AdUnit";
import Link from "next/link";

const TICKER_ITEMS = [
  "🔥 Ivala 4,209 Slow Wi-Fi Routers ki Chethabadi",
  "🍋 Fresh Digital Nimmakayalu Restock Ayinai",
  "🌶️ Khammam Mirchi Dishti Mode ON",
  "⚡ Asalu Magic Ledu — Guarantee",
  "🪔 Photo Nee Browser Daatadu",
  "💀 Peak Telugu Cinema Drama Energy Ra Bey",
];

const STEPS = [
  { num: "01", title: "Photo Upload Chey", desc: "Wi-Fi, traffic signal leda nee dosth photo" },
  { num: "02", title: "Altar Decorate Chey", desc: "Nimmakaya, mirchi, soodi & filters pettu" },
  { num: "03", title: "Chethabadi & Download", desc: "Drama start chesi meme PNG save chesko" },
];

export default function HomePage() {
  return (
    <div className="bg-sacred-grid relative min-h-screen overflow-x-clip">
      <EmberField />

      {/* Scrolling Live Parody Ticker */}
      <div className="relative z-10 overflow-hidden border-b-2 border-[#b8860b]/60 bg-[#0e0804]/90 py-2 backdrop-blur-md">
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
          <div className="mb-4 inline-flex items-center gap-2 rounded-sm border border-[#d4a514]/45 bg-[#1c120b]/80 px-4 py-1.5 text-[11px] font-bold tracking-[0.2em] text-amber-300 uppercase shadow-lg shadow-red-950/50 backdrop-blur-md">
            <span>🍋</span>
            100% Fake • 1000% Lolli • Zero Harm
            <span>🌶️</span>
          </div>

          <h1>
            <span
              lang="te"
              className="block text-6xl leading-[1.15] text-[#e11d2a] drop-shadow-[0_0_22px_rgba(193,18,31,0.55)] [text-shadow:0_2px_0_#5b0710,0_0_2px_#d4a514] sm:text-8xl"
              style={{ fontFamily: "var(--font-telugu)" }}
            >
              చేతబడి
            </span>
            <span
              className="mt-1 block text-2xl tracking-wide text-[#e6b422] sm:text-4xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Telangana Chethabadi
            </span>
          </h1>
          <div className="pasupu-kumkuma mx-auto mt-4 h-1 w-40 rounded-full opacity-80" />

          <p className="mx-auto mt-3 max-w-2xl text-sm font-medium text-amber-100/80 sm:text-base">
            Internet lo most over-the-top meme altar. Ye photo ayina upload
            chey, nimmakayalu &amp; Khammam mirchilu pettu, fake urumulu
            pilichi, certified kirak masterpiece download chesko.
          </p>

          {/* Compact 3-Step Visual Guide */}
          <div className="mx-auto mt-6 grid max-w-3xl grid-cols-1 gap-2.5 sm:grid-cols-3">
            {STEPS.map((step) => (
              <div
                key={step.num}
                className="glass-panel flex items-center gap-3 rounded-md border border-[#d4a514]/20 px-4 py-2.5 text-left"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[radial-gradient(circle_at_40%_35%,#ff3b4a,#c1121f_60%,#6b0710)] font-mono text-xs font-black text-[#fff4d6] ring-2 ring-[#d4a514]/70">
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

        <AdUnit />

        {/* Cheeky Disclaimer Footer */}
        <footer className="mt-16 border-t border-amber-500/15 pt-6 text-center text-xs text-amber-100/55">
          <div className="mx-auto mb-2 flex max-w-md items-center justify-center gap-3 text-amber-400/40">
            <span className="h-px flex-1 bg-amber-500/25" />
            <span>🪔</span>
            <span className="h-px flex-1 bg-amber-500/25" />
          </div>
          <p className="font-bold text-amber-200/80">
            Parody &amp; comedy kosame — asalu rituals levu, harm ledu, only
            meme energy.
          </p>
          <p className="mt-1">
            Mee photos mee browser daati ekkadiki povu. Backend kooda ledu —
            dayyalu cloud bill kattanu ani cheppesinai.
          </p>
          <p className="mt-3">
            <Link
              href="/about"
              className="underline decoration-amber-500/40 underline-offset-4 hover:text-amber-200"
            >
              About &amp; Articles
            </Link>
            <span className="mx-2 text-amber-500/40">•</span>
            <Link
              href="/privacy"
              className="underline decoration-amber-500/40 underline-offset-4 hover:text-amber-200"
            >
              Privacy Policy
            </Link>
            <span className="mx-2 text-amber-500/40">•</span>
            <Link
              href="/terms"
              className="underline decoration-amber-500/40 underline-offset-4 hover:text-amber-200"
            >
              Terms &amp; Conditions
            </Link>
          </p>
        </footer>
      </div>
    </div>
  );
}