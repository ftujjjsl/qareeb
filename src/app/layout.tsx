import type { Metadata } from "next";
import { Cairo, Inter } from "next/font/google";
import { AppProvider } from "@/components/AppProvider";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-cairo",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "QAREEB | خدماتك ومعلوماتك، أقرب ليك",
    template: "%s | QAREEB",
  },
  description:
    "QAREEB helps people in Morocco understand administrative procedures, organize required documents, and discover useful public services.",
  openGraph: {
    title: "QAREEB | خدماتك ومعلوماتك، أقرب ليك",
    description:
      "Independent Moroccan digital services companion for administrative procedures, checklists, and official portal links.",
    type: "website",
    locale: "ar_MA",
    alternateLocale: ["fr_MA", "en_US"],
    siteName: "QAREEB",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col antialiased">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
