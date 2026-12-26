"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ArrowRight, FastForward } from "lucide-react";

const NAME_CHARS = "ADAM LOULID".split("");

export function HomeCover() {
  const rootRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const [introActive, setIntroActive] = useState(true);

  const settleImmediately = () => {
    const root = rootRef.current;
    if (!root) return;
    if (timelineRef.current) {
      timelineRef.current.progress(1).kill();
    }
    const nav = document.querySelector<HTMLElement>("[data-global-nav]");
    if (nav) {
      gsap.set(nav, { opacity: 1, y: 0 });
    }
    gsap.set(root.querySelectorAll("[data-hero-settle]"), {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      scaleX: 1,
      clipPath: "inset(0% 0% 0% 0%)",
    });
    gsap.set(root.querySelectorAll("[data-name-char]"), {
      opacity: 1,
      y: 0,
    });
    setIntroActive(false);
    try {
      sessionStorage.setItem("adam_intro_played", "1");
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let alreadyPlayed = false;
    try {
      alreadyPlayed = sessionStorage.getItem("adam_intro_played") === "1";
    } catch {
      alreadyPlayed = false;
    }

    if (reducedMotion || alreadyPlayed) {
      settleImmediately();
      return;
    }

    const nav = document.querySelector<HTMLElement>("[data-global-nav]");

    const ctx = gsap.context(() => {
      // 0.0s: Completely black screen — hide all animated layers initially
      if (nav) gsap.set(nav, { opacity: 0, y: -10 });

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: () => {
          setIntroActive(false);
          try {
            sessionStorage.setItem("adam_intro_played", "1");
          } catch {
            // ignore
          }
        },
      });
      timelineRef.current = tl;

      // 0.3s: Thin red line appears in the center
      tl.fromTo(
        "[data-hero-line]",
        { opacity: 0, scaleX: 0.04, transformOrigin: "center center" },
        { opacity: 1, scaleX: 0.12, duration: 0.3, ease: "power2.out" },
        0.3
      );

      // 0.6s: The line expands horizontally
      tl.to(
        "[data-hero-line]",
        { scaleX: 1, duration: 0.45, ease: "expo.out" },
        0.6
      );

      // 0.9s: ADAM LOULID appears character by character
      tl.fromTo(
        "[data-name-char]",
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.35,
          stagger: 0.035,
          ease: "power2.out",
        },
        0.9
      );

      // 1.4s: Black-and-white paper texture fades in
      tl.fromTo(
        "[data-hero-paper-bg]",
        { opacity: 0 },
        { opacity: 1, duration: 0.55, ease: "power2.out" },
        1.4
      );

      // 1.8s: Red torn-paper layer enters from the left
      tl.fromTo(
        "[data-hero-red-torn]",
        { opacity: 0, x: -90 },
        { opacity: 1, x: 0, duration: 0.65, ease: "expo.out" },
        1.8
      );

      // 2.2s: Portrait reveals using a clip-path animation
      tl.fromTo(
        "[data-hero-portrait]",
        { opacity: 0, clipPath: "inset(100% 0% 0% 0%)" },
        {
          opacity: 1,
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.9,
          ease: "expo.out",
        },
        2.2
      );

      // 2.8s: Large PORTFOLIO typography enters from below
      tl.fromTo(
        "[data-hero-portfolio-type]",
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" },
        2.8
      );

      // 3.3s: Red graphic accents appear around the composition
      tl.fromTo(
        "[data-hero-accents]",
        { opacity: 0, scale: 0.92 },
        { opacity: 1, scale: 1, duration: 0.55, stagger: 0.08, ease: "power2.out" },
        3.3
      );

      // 3.8s: Navigation fades in
      if (nav) {
        tl.to(
          nav,
          { opacity: 1, y: 0, duration: 0.55, ease: "power2.out" },
          3.8
        );
      }

      // 4.2s: Explore buttons & headline settle in
      tl.fromTo(
        "[data-hero-cta]",
        { opacity: 0, y: 22 },
        { opacity: 1, y: 0, duration: 0.55, stagger: 0.1, ease: "power2.out" },
        4.2
      );

      // 4.8s: Final settle marker
      tl.to(
        "[data-hero-headline]",
        { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" },
        4.4
      );
    }, root);

    return () => {
      ctx.revert();
      if (nav) gsap.set(nav, { opacity: 1, y: 0 });
    };
  }, []);

  return (
    <section
      ref={rootRef}
      aria-label="Adam Loulid Creative Cover"
      className="relative min-h-screen overflow-hidden bg-[#080808] pt-24 pb-16 sm:pt-28"
    >
      {/* Skip Intro Button (visible while intro runs) */}
      {introActive && (
        <button
          type="button"
          onClick={settleImmediately}
          className="fixed right-5 bottom-6 z-50 inline-flex items-center gap-2 border border-white/25 bg-[#151515]/95 px-4 py-2 font-mono text-[11px] tracking-[0.2em] text-white uppercase backdrop-blur-sm transition-colors hover:border-[#E10613] hover:bg-[#E10613]"
        >
          <span>SKIP INTRO</span>
          <FastForward className="h-3.5 w-3.5" />
        </button>
      )}

      {/* 1.4s: Black-and-white halftone / paper texture layer */}
      <div
        data-hero-paper-bg
        data-hero-settle
        aria-hidden="true"
        className="halftone-overlay pointer-events-none absolute inset-0 opacity-0"
      />

      {/* 1.8s: Red torn-paper layer entering from left */}
      <div
        data-hero-red-torn
        data-hero-settle
        aria-hidden="true"
        className="red-paper-surface torn-edge-all pointer-events-none absolute top-40 -left-16 h-[46vh] w-[34vw] max-w-sm opacity-0 md:top-44"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Top Editorial Cover Meta Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-3">
          <div className="flex items-center gap-3">
            <span
              data-hero-accents
              data-hero-settle
              className="inline-block h-2.5 w-2.5 bg-[#E10613] opacity-0"
            />
            <p
              aria-label="ADAM LOULID"
              className="font-mono text-sm font-bold tracking-[0.28em] text-white uppercase sm:text-base"
            >
              {NAME_CHARS.map((ch, idx) => (
                <span
                  key={idx}
                  data-name-char
                  className="inline-block opacity-0"
                >
                  {ch === " " ? "\u00A0" : ch}
                </span>
              ))}
            </p>
          </div>

          <div
            data-hero-accents
            data-hero-settle
            className="flex flex-wrap items-center gap-3 font-mono text-[10px] tracking-[0.22em] text-white/70 uppercase opacity-0 sm:text-xs"
          >
            <span>CREATIVE DEVELOPER</span>
            <span className="text-[#E10613]">/</span>
            <span>AI ENTHUSIAST</span>
            <span className="text-[#E10613]">/</span>
            <span>DIGITAL CREATOR</span>
          </div>
        </div>

        {/* 0.3s -> 0.6s: Center expanding thin red line */}
        <div
          data-hero-line
          data-hero-settle
          aria-hidden="true"
          className="my-3.5 h-[2px] w-full bg-[#E10613] opacity-0"
        />

        {/* 2.8s: Oversized Magazine PORTFOLIO Masthead */}
        <div className="relative overflow-hidden py-1">
          <p
            data-hero-portfolio-type
            data-hero-settle
            className="font-display text-[15vw] leading-[0.82] tracking-tight text-white uppercase opacity-0 select-none sm:text-[12vw] lg:text-[9.5rem]"
          >
            PORT<span className="text-[#E10613]">FOLIO</span>
          </p>
        </div>

        {/* Main Mixed-Media Cover Grid */}
        <div className="mt-4 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Main Headline + White Paper Fragment + CTAs */}
          <div className="order-2 space-y-8 lg:order-1 lg:col-span-5">
            <div
              data-hero-headline
              data-hero-settle
              className="space-y-4 opacity-0"
            >
              <div className="paper-surface torn-edge-all inline-block -rotate-1 px-4 py-1.5">
                <span className="font-mono text-[11px] font-bold tracking-[0.22em] text-[#080808] uppercase">
                  MOROCCO // EDITION 01
                </span>
              </div>

              <h1 className="font-display text-6xl leading-[0.88] tracking-tight text-white uppercase sm:text-7xl xl:text-8xl">
                IDEAS
                <br />
                INTO
                <br />
                <span className="text-[#E10613]">REALITY.</span>
              </h1>

              <p className="max-w-md text-sm leading-relaxed text-[#F1EFEA]/80 sm:text-base">
                Exploring Artificial Intelligence, software development, and
                experimental digital craft—turning concepts into purposeful
                interactive experiences.
              </p>
            </div>

            {/* 4.2s: Two Working Buttons */}
            <div
              data-hero-cta
              data-hero-settle
              className="flex flex-wrap items-center gap-4 opacity-0"
            >
              <Link
                href="/projects"
                className="group inline-flex items-center gap-3 bg-[#E10613] px-6 py-4 font-mono text-xs font-bold tracking-[0.2em] text-white uppercase transition-all duration-300 hover:bg-white hover:text-[#080808]"
              >
                <span>EXPLORE MY WORK</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/about"
                className="inline-flex items-center gap-3 border border-white/30 bg-[#151515] px-6 py-4 font-mono text-xs font-bold tracking-[0.2em] text-white uppercase transition-all duration-300 hover:border-[#E10613] hover:text-[#E10613]"
              >
                <span>DISCOVER MY STORY</span>
              </Link>
            </div>
          </div>

          {/* Right Column: 2.2s Clip-Path Portrait Composition */}
          <div className="order-1 relative lg:order-2 lg:col-span-7">
            <div className="relative mx-auto max-w-2xl">
              {/* Decorative Red Paper Fragment behind bottom-right */}
              <div
                data-hero-accents
                data-hero-settle
                aria-hidden="true"
                className="red-paper-surface torn-edge-all absolute -right-4 -bottom-4 h-32 w-44 opacity-0 sm:h-40 sm:w-56"
              />

              {/* Adhesive Tape around frame edges (never over face) */}
              <span
                data-hero-accents
                data-hero-settle
                aria-hidden="true"
                className="tape-strip pointer-events-none absolute -top-3 left-8 z-20 h-6 w-24 -rotate-6 opacity-0"
              />
              <span
                data-hero-accents
                data-hero-settle
                aria-hidden="true"
                className="tape-strip pointer-events-none absolute -bottom-3 right-10 z-20 h-6 w-20 rotate-3 opacity-0"
              />

              {/* Clean Portrait Frame with Clip-Path Reveal */}
              <div
                data-hero-portrait
                data-hero-settle
                className="relative overflow-hidden border border-white/25 bg-[#080808] opacity-0"
              >
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="/images/adam-portrait.png"
                    alt="Adam Loulid wearing a black cap and black hoodie"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover object-center"
                  />
                </div>
              </div>

              {/* External Editorial Annotations Around Portrait */}
              <div
                data-hero-accents
                data-hero-settle
                className="relative z-10 mt-3 flex items-center justify-between font-mono text-[10px] tracking-[0.22em] text-white/75 uppercase opacity-0 sm:text-xs"
              >
                <span>COVER SUBJECT // ADAM LOULID</span>
                <span className="bg-[#080808] px-2.5 py-0.5 font-hand text-lg normal-case tracking-normal text-[#F1EFEA]">
                  &ldquo;built with curiosity&rdquo;
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
