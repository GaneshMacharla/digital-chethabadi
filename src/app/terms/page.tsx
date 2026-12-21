import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms & Conditions — Telangana Chethabadi",
  description: "Telangana Chethabadi is a parody website made just for fun. Read the terms of use.",
};

const H2 = "mt-8 text-lg font-bold text-amber-200";

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 text-sm leading-relaxed text-amber-100/80 sm:px-6">
      <Link href="/" className="text-amber-300 underline underline-offset-4">
        ← Back to the altar
      </Link>
      <h1 className="mt-6 text-3xl font-black text-amber-200" style={{ fontFamily: "var(--font-display)" }}>
        Terms &amp; Conditions
      </h1>
      <p className="mt-2 text-xs text-zinc-500">Last updated: December 21, 2026</p>

      <div className="mt-6 rounded-2xl border border-amber-400/40 bg-amber-950/40 p-4 text-amber-100">
        <p className="font-bold">🧿 Just for fun only — idi kevalam navvukovadaniki matrame!</p>
        <p className="mt-1">
          Telangana Chethabadi is a parody and comedy website. Nothing on it is real magic, black
          magic, a ritual or a curse. It cannot affect any person, object or event in any way.
        </p>
      </div>

      <h2 className={H2}>1. Accepting these terms</h2>
      <p className="mt-2">
        By using this website you agree to these terms. If you do not agree, please do not use
        the site.
      </p>

      <h2 className={H2}>2. Entertainment only</h2>
      <p className="mt-2">
        All props, &ldquo;curses&rdquo;, chants, effects and results are fictional and made for
        humour. The site does not promote, encourage or endorse superstition, black magic or any
        harmful practice, and it does not mock any religion, festival or community. Do not treat
        anything here as real, or as advice of any kind.
      </p>

      <h2 className={H2}>3. Use it kindly</h2>
      <p className="mt-2">You agree not to use the site or the memes you make to:</p>
      <ul className="mt-2 list-disc space-y-1 pl-5">
        <li>harass, bully, threaten, frighten or defame any real person;</li>
        <li>upload a photo of someone without their permission;</li>
        <li>upload photos of children, or any obscene, hateful or illegal content;</li>
        <li>scare or mislead anyone into believing a real curse or ritual was performed.</li>
      </ul>
      <p className="mt-2">
        Keep it friendly — Wi-Fi routers, traffic signals and mosquitoes are fair game; people&apos;s
        feelings are not.
      </p>

      <h2 className={H2}>4. Your photos and memes</h2>
      <p className="mt-2">
        You must own, or have permission to use, every photo you upload. Photos stay in your
        browser and are not uploaded to our servers (see the{" "}
        <Link href="/privacy" className="text-amber-300 underline">
          Privacy Policy
        </Link>
        ). You are solely responsible for the memes you create and where you share them.
      </p>

      <h2 className={H2}>5. No warranty</h2>
      <p className="mt-2">
        The site is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;, without any
        warranty. We do not promise it will always work, be error-free or be available.
      </p>

      <h2 className={H2}>6. Limitation of liability</h2>
      <p className="mt-2">
        To the fullest extent permitted by law, we are not liable for any loss, damage, hurt
        feelings or consequences arising from your use of the site or from memes made with it.
      </p>

      <h2 className={H2}>7. Advertising and third-party links</h2>
      <p className="mt-2">
        The site may show ads from Google AdSense and link to other websites. We are not
        responsible for third-party content, products or policies.
      </p>

      <h2 className={H2}>8. Changes</h2>
      <p className="mt-2">
        We may update these terms at any time. Continuing to use the site after a change means you
        accept the updated terms.
      </p>
    </main>
  );
}
