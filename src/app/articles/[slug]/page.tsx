import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ARTICLES, getArticle } from "@/lib/articles";

export async function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/articles/[slug]">): Promise<Metadata> {
  const article = getArticle((await params).slug);
  if (!article) return {};
  return {
    title: `${article.title} — Telangana Chethabadi`,
    description: article.excerpt,
  };
}

export default async function ArticlePage({ params }: PageProps<"/articles/[slug]">) {
  const article = getArticle((await params).slug);
  if (!article) notFound();

  const others = ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <main className="mx-auto max-w-3xl px-4 py-12 text-amber-100/85 sm:px-6">
      <Link href="/about" className="text-sm text-amber-300 underline underline-offset-4">
        ← All articles
      </Link>

      <article className="mt-6">
        <div className="text-4xl">{article.emoji}</div>
        <h1
          className="mt-3 text-3xl leading-tight font-black text-amber-200 sm:text-4xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {article.title}
        </h1>
        <p className="mt-3 text-base text-zinc-400">{article.excerpt}</p>

        <div className="mt-8 space-y-4 text-base leading-relaxed">
          {article.body.map((block, i) =>
            block.startsWith("## ") ? (
              <h2 key={i} className="pt-4 text-xl font-bold text-amber-200">
                {block.slice(3)}
              </h2>
            ) : (
              <p key={i}>{block}</p>
            ),
          )}
        </div>
      </article>

      <aside className="mt-12 rounded-2xl border border-amber-500/20 p-5 text-sm">
        Want to try a harmless, 100% fake chethabadi on your slow Wi-Fi?{" "}
        <Link href="/" className="font-bold text-amber-300 underline underline-offset-4">
          Open the meme altar →
        </Link>
      </aside>

      <h2 className="mt-12 text-lg font-bold text-amber-200">More articles</h2>
      <ul className="mt-3 space-y-2 text-sm">
        {others.map((a) => (
          <li key={a.slug}>
            <Link href={`/articles/${a.slug}`} className="text-amber-300 underline underline-offset-4">
              {a.emoji} {a.title}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
