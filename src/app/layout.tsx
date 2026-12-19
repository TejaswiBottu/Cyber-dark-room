import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BootScreen } from "@/components/BootScreen";
import { Cursor } from "@/components/Cursor";
import { Ticker } from "@/components/Ticker";
import { AudioToggle } from "@/components/AudioToggle";
import { ScrollUI } from "@/components/ScrollUI";

/* Self-hosted fonts (latin subset) — no runtime dependency on Google Fonts. */
const inter = localFont({
  src: [
    { path: "../fonts/inter-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/inter-500.woff2", weight: "500", style: "normal" },
    { path: "../fonts/inter-600.woff2", weight: "600", style: "normal" },
    { path: "../fonts/inter-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
});
const sora = localFont({
  src: [
    { path: "../fonts/sora-500.woff2", weight: "500", style: "normal" },
    { path: "../fonts/sora-600.woff2", weight: "600", style: "normal" },
    { path: "../fonts/sora-700.woff2", weight: "700", style: "normal" },
    { path: "../fonts/sora-800.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-sora",
  display: "swap",
});
const jbmono = localFont({
  src: [
    { path: "../fonts/jetbrainsmono-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/jetbrainsmono-500.woff2", weight: "500", style: "normal" },
    { path: "../fonts/jetbrainsmono-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-jbmono",
  display: "swap",
});
const grotesk = localFont({
  src: [
    { path: "../fonts/spacegrotesk-500.woff2", weight: "500", style: "normal" },
    { path: "../fonts/spacegrotesk-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://cyberdarkroom.example"),
  title: {
    default: "CyberDarkRoom | Cybersecurity Services & Professional Training",
    template: "%s | CyberDarkRoom",
  },
  description:
    "CyberDarkRoom provides cybersecurity services including VAPT, ethical hacking, API security, SOC and incident response, alongside practical cybersecurity training programs.",
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: "CyberDarkRoom",
    title: "CyberDarkRoom | Cybersecurity Services & Professional Training",
    description: "We think like attackers. Authorized security testing and hands-on hacking training. Secure. Defend. Empower.",
  },
  icons: {
    icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="%23101010"/><path d="M20 7l10 3.8v8c0 7-4.4 12.6-10 14.8-5.6-2.2-10-7.8-10-14.8v-8L20 7z" fill="none" stroke="%23B7F36B" stroke-width="2.6" stroke-linejoin="round"/><path d="M15 19.5l3.4 3.4 6.6-7.4" fill="none" stroke="%23F5F5F5" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable} ${jbmono.variable} ${grotesk.variable}`}>
      <body>
        <BootScreen />
        <Cursor />
        <a className="skip" href="#main">Skip to main content</a>
        <Ticker />
        <ScrollUI />
        <Header />
        <main id="main">
          <div className="main-content">{children}</div>
        </main>
        <Footer />
        <AudioToggle />
      </body>
    </html>
  );
}
