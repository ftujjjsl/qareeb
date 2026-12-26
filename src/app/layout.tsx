import type { Metadata } from "next";
import {
  Anton,
  Syne,
  Space_Grotesk,
  Caveat,
  JetBrains_Mono,
} from "next/font/google";
import { PortfolioShell } from "@/components/portfolio/PortfolioShell";
import "./globals.css";

const anton = Anton({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-anton",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-caveat",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ADAM LOULID — Creative Developer & Digital Creator",
    template: "%s | ADAM LOULID",
  },
  description:
    "Experimental Mixed Media personal portfolio of Adam Loulid — Creative Developer, AI Enthusiast, and Digital Creator from Morocco.",
  openGraph: {
    title: "ADAM LOULID — Creative Portfolio",
    description:
      "Experimental Mixed Media, editorial design, and digital projects by Adam Loulid.",
    type: "website",
    locale: "en_US",
    siteName: "ADAM LOULID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${anton.variable} ${syne.variable} ${spaceGrotesk.variable} ${caveat.variable} ${jetbrainsMono.variable}`}
    >
      <body className="portfolio-body min-h-screen flex flex-col antialiased bg-[#080808] text-white">
        <PortfolioShell>{children}</PortfolioShell>
      </body>
    </html>
  );
}
