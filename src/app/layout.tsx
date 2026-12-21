import type { Metadata } from "next";
import { Cinzel_Decorative, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const displayFont = Cinzel_Decorative({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["700", "900"],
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
  title: "Digital Chethabadi — 100% Fake, 1000% Dramatic",
  description:
    "A hilarious parody website where you upload a photo, slap on lemons, chillies, and voodoo pins, perform dramatic fake chethabadi, and download your meme.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#0b0608] font-sans text-amber-50 selection:bg-amber-500/30 selection:text-amber-100">
        {children}
      </body>
    </html>
  );
}