import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — Telangana Chethabadi",
  description: "How Telangana Chethabadi handles your photos, cookies and advertising.",
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 text-sm leading-relaxed text-amber-100/80 sm:px-6">
      <Link href="/" className="text-amber-300 underline underline-offset-4">
        ← Back to the altar
      </Link>
      <h1 className="mt-6 text-3xl font-black text-amber-200" style={{ fontFamily: "var(--font-display)" }}>
        Privacy Policy
      </h1>
      <p className="mt-2 text-xs text-zinc-500">Last updated: December 21, 2026</p>

      <h2 className="mt-8 text-lg font-bold text-amber-200">Your photos</h2>
      <p className="mt-2">
        Photos you upload are processed entirely in your browser. They are never sent to or stored
        on our servers. A copy is kept in your browser&apos;s session storage until you download
        your meme or close the tab.
      </p>

      <h2 className="mt-8 text-lg font-bold text-amber-200">Advertising</h2>
      <p className="mt-2">
        This site shows ads served by Google AdSense. Third-party vendors, including Google, use
        cookies to serve ads based on your prior visits to this website or other websites.
        Google&apos;s use of advertising cookies enables it and its partners to serve ads to you
        based on your visits to this site and/or other sites on the Internet.
      </p>
      <p className="mt-2">
        You may opt out of personalised advertising by visiting{" "}
        <a href="https://www.google.com/settings/ads" className="text-amber-300 underline" target="_blank" rel="noopener noreferrer">
          Google Ads Settings
        </a>
        , or opt out of third-party vendors&apos; cookies at{" "}
        <a href="https://www.aboutads.info/choices/" className="text-amber-300 underline" target="_blank" rel="noopener noreferrer">
          aboutads.info
        </a>
        . Learn more about{" "}
        <a href="https://policies.google.com/technologies/partner-sites" className="text-amber-300 underline" target="_blank" rel="noopener noreferrer">
          how Google uses data from sites that use its services
        </a>
        .
      </p>

      <h2 className="mt-8 text-lg font-bold text-amber-200">Analytics &amp; hosting</h2>
      <p className="mt-2">
        The site is hosted on Vercel, which may log standard request data such as IP address and
        browser type for security and performance. We do not run accounts or collect personal
        information.
      </p>

      <h2 className="mt-8 text-lg font-bold text-amber-200">Disclaimer</h2>
      <p className="mt-2">
        Telangana Chethabadi is parody and comedy entertainment only. No real rituals are performed
        and no harm is intended.
      </p>
    </main>
  );
}
