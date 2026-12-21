import type { Metadata } from "next";
import Script from "next/script";
import { JetBrains_Mono, Plus_Jakarta_Sans, Rozha_One, Tiro_Telugu } from "next/font/google";
import "./globals.css";
import { ADSENSE_CLIENT } from "@/lib/adsense";

const displayFont = Rozha_One({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
});

const teluguFont = Tiro_Telugu({
  variable: "--font-telugu",
  subsets: ["telugu"],
  weight: "400",
});

const bodyFont = Plus_Jakarta_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

const monoFont = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Telangana Chethabadi — 100% Fake, 1000% Drama",
  description:
    "Telangana style parody chethabadi: photo upload chey, nimmakayalu, Khammam mirchilu & soodilu pettu, fake drama chethabadi chesi meme download chesko.",
  ...(ADSENSE_CLIENT && { other: { "google-adsense-account": ADSENSE_CLIENT } }),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${teluguFont.variable} ${bodyFont.variable} ${monoFont.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#140c07] font-sans text-amber-50 selection:bg-amber-500/30 selection:text-amber-100">
        {children}
        {ADSENSE_CLIENT && (
          <Script
            id="adsense"
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}