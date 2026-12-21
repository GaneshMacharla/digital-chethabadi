import type { Metadata } from "next";
import Link from "next/link";
import { ARTICLES } from "@/lib/articles";

export const metadata: Metadata = {
  title: "About & Superstition Articles — Telangana Chethabadi",
  description:
    "What Telangana Chethabadi is, why we made it, and articles on Telugu superstitions: lemons and chillies, dishti, banamati, Rahu Kalam and more.",
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 text-sm leading-relaxed text-amber-100/80 sm:px-6">
      <Link href="/" className="text-amber-300 underline underline-offset-4">
        ← Back to the altar
      </Link>

      <h1
        className="mt-6 text-3xl font-black text-amber-200 sm:text-4xl"
        style={{ fontFamily: "var(--font-display)" }}
      >
        About Telangana Chethabadi
      </h1>

      <div className="mt-4 space-y-3 text-base">
        <p>
          Telangana Chethabadi is a comedy website. You upload a photo of anything that has wronged
          you, such as a slow Wi-Fi router, Monday morning or a friend who never returns your money,
          decorate it with digital lemons, chillies and pins, and download a dramatic meme.
        </p>
        <p>
          It is 100% parody. Nothing on this site performs any real ritual, and your photos never
          leave your browser. We made it because superstitions such as nimmakaya-mirapakaya and
          dishti are a big part of Telugu culture, and laughing at them together is a lot healthier
          than fearing them.
        </p>
        <p>
          Below are short articles on the beliefs that inspired the site: where they come from, why
          people still follow them, and where a belief stops being harmless.
        </p>
      </div>

      <h2 className="mt-12 text-xl font-bold text-amber-200">Superstition articles</h2>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2">
        {ARTICLES.map((a) => (
          <li key={a.slug}>
            <Link
              href={`/articles/${a.slug}`}
              className="glass-panel block h-full rounded-2xl border border-amber-500/15 p-5 transition hover:border-amber-400/50"
            >
              <div className="text-2xl">{a.emoji}</div>
              <h3 className="mt-2 font-extrabold text-amber-100">{a.title}</h3>
              <p className="mt-2 text-xs text-zinc-400">{a.excerpt}</p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
