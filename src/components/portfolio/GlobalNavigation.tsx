"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { NAV_ITEMS } from "@/data/portfolio";

export function GlobalNavigation() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navListRef = useRef<HTMLUListElement>(null);
  const underlineRef = useRef<HTMLSpanElement>(null);
  const mobileOverlayRef = useRef<HTMLDivElement>(null);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Animate active underline between desktop nav items
  const moveUnderline = (targetEl: HTMLElement | null) => {
    if (!underlineRef.current || !navListRef.current || !targetEl) return;
    const listRect = navListRef.current.getBoundingClientRect();
    const itemRect = targetEl.getBoundingClientRect();
    const x = itemRect.left - listRect.left;
    const width = itemRect.width;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      gsap.set(underlineRef.current, { x, width, opacity: 1 });
    } else {
      gsap.to(underlineRef.current, {
        x,
        width,
        opacity: 1,
        duration: 0.35,
        ease: "power3.out",
      });
    }
  };

  const resetUnderlineToActive = () => {
    if (!navListRef.current) return;
    const activeLink = navListRef.current.querySelector<HTMLElement>(
      '[data-nav-active="true"]'
    );
    if (activeLink) {
      moveUnderline(activeLink);
    } else if (underlineRef.current) {
      gsap.to(underlineRef.current, { opacity: 0, duration: 0.2 });
    }
  };

  useEffect(() => {
    resetUnderlineToActive();
    const onResize = () => resetUnderlineToActive();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Mobile menu open/close animation
  useEffect(() => {
    const overlay = mobileOverlayRef.current;
    if (!overlay) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (mobileOpen) {
      if (reduced) {
        gsap.set(overlay, { autoAlpha: 1, y: 0 });
      } else {
        gsap.fromTo(
          overlay,
          { autoAlpha: 0, clipPath: "inset(0 0 100% 0)" },
          {
            autoAlpha: 1,
            clipPath: "inset(0 0 0% 0)",
            duration: 0.45,
            ease: "power3.out",
          }
        );
        gsap.fromTo(
          overlay.querySelectorAll("[data-mobile-item]"),
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.4,
            stagger: 0.05,
            delay: 0.12,
            ease: "power2.out",
          }
        );
      }
    } else {
      if (reduced) {
        gsap.set(overlay, { autoAlpha: 0 });
      } else {
        gsap.to(overlay, {
          autoAlpha: 0,
          clipPath: "inset(0 0 100% 0)",
          duration: 0.32,
          ease: "power2.inOut",
        });
      }
    }
  }, [mobileOpen]);

  return (
    <>
      <header
        data-global-nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#080808]/92 backdrop-blur-md border-b border-white/10 py-3.5"
            : "bg-gradient-to-b from-[#080808]/90 via-[#080808]/55 to-transparent py-5"
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8"
        >
          {/* Identity Mark */}
          <Link
            href="/"
            className="group flex items-center gap-2.5 text-white focus-visible:outline-[#E10613]"
          >
            <span className="inline-block h-2.5 w-2.5 bg-[#E10613] transition-transform duration-300 group-hover:rotate-45" />
            <span className="font-mono text-xs font-bold tracking-[0.22em] uppercase">
              ADAM LOULID
            </span>
          </Link>

          {/* Desktop Navigation */}
          <ul
            ref={navListRef}
            onMouseLeave={resetUnderlineToActive}
            className="relative hidden items-center gap-6 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    data-nav-active={active ? "true" : "false"}
                    onMouseEnter={(e) => moveUnderline(e.currentTarget)}
                    className={`relative inline-block py-1.5 font-mono text-[11px] tracking-[0.2em] uppercase transition-colors duration-200 ${
                      active
                        ? "text-[#E10613] font-semibold"
                        : "text-white/80 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <span
              ref={underlineRef}
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-0 bg-[#E10613] opacity-0"
            />
          </ul>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="relative z-[60] flex h-10 w-10 flex-col items-end justify-center gap-1.5 lg:hidden"
          >
            <span
              className={`h-[2px] bg-white transition-all duration-300 ${
                mobileOpen ? "w-6 translate-y-[4px] rotate-45 bg-[#E10613]" : "w-7"
              }`}
            />
            <span
              className={`h-[2px] bg-white transition-all duration-300 ${
                mobileOpen ? "w-6 -translate-y-[4px] -rotate-45 bg-[#E10613]" : "w-5"
              }`}
            />
          </button>
        </nav>
      </header>

      {/* Mobile Full-Screen Black Editorial Menu */}
      <div
        ref={mobileOverlayRef}
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-[55] flex flex-col justify-between bg-[#080808] px-6 pt-24 pb-10 lg:hidden ${
          mobileOpen ? "pointer-events-auto" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="film-grain pointer-events-none absolute inset-0 opacity-40" />

        <div className="relative z-10 flex flex-col gap-3">
          <p
            data-mobile-item
            className="mb-2 font-mono text-[11px] tracking-[0.26em] text-[#E10613] uppercase"
          >
            INDEX // NAVIGATION
          </p>
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                data-mobile-item
                onClick={() => setMobileOpen(false)}
                className={`group flex items-baseline gap-4 border-b border-white/10 py-3 transition-colors ${
                  active ? "text-[#E10613]" : "text-white hover:text-[#E10613]"
                }`}
              >
                <span className="font-mono text-xs text-white/40">
                  {item.index}
                </span>
                <span className="font-editorial text-3xl font-extrabold tracking-tight uppercase sm:text-4xl">
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>

        <div
          data-mobile-item
          className="relative z-10 flex items-center justify-between border-t border-white/10 pt-5 font-mono text-[11px] tracking-[0.2em] text-white/50 uppercase"
        >
          <span>ADAM LOULID</span>
          <span className="text-[#E10613]">MOROCCO</span>
        </div>
      </div>
    </>
  );
}
