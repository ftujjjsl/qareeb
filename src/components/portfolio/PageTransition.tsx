"use client";

import React, { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const containerRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const container = containerRef.current;
    const curtain = curtainRef.current;
    if (!container || !curtain) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        curtain,
        { scaleY: 1, transformOrigin: "top center" },
        {
          scaleY: 0,
          duration: 0.55,
          ease: "power3.inOut",
        }
      );

      gsap.fromTo(
        container,
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          delay: 0.12,
          ease: "power2.out",
          clearProps: "transform",
        }
      );
    });

    return () => ctx.revert();
  }, [pathname]);

  return (
    <div className="relative min-h-screen">
      <div
        ref={curtainRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[70] origin-top scale-y-0 bg-[#E10613]"
      />
      <div ref={containerRef}>{children}</div>
    </div>
  );
}
