"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { AppProvider } from "@/components/AppProvider";
import { GlobalNavigation } from "./GlobalNavigation";
import { GlobalFooter } from "./GlobalFooter";
import { ScrollProgress } from "./ScrollProgress";
import { CustomCursor } from "./CustomCursor";
import { PageTransition } from "./PageTransition";

const PORTFOLIO_PATHS = [
  "/",
  "/about",
  "/journey",
  "/skills",
  "/projects",
  "/certificates",
  "/contact",
];

function isPortfolioRoute(pathname: string): boolean {
  if (pathname === "/") return true;
  return PORTFOLIO_PATHS.some(
    (p) => p !== "/" && (pathname === p || pathname.startsWith(`${p}/`))
  );
}

export function PortfolioShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  const isPortfolio = isPortfolioRoute(pathname);

  if (!isPortfolio) {
    return <AppProvider>{children}</AppProvider>;
  }

  return (
    <div className="relative min-h-screen flex flex-col bg-[#080808] text-white">
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none fixed inset-0 z-[5] opacity-35"
      />
      <ScrollProgress />
      <CustomCursor />
      <GlobalNavigation />
      <main className="relative z-10 flex-1">
        <PageTransition>{children}</PageTransition>
      </main>
      <GlobalFooter />
    </div>
  );
}
