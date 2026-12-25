"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { company } from "@/data/company";

gsap.registerPlugin(ScrollTrigger);

const ToiletSeat3D = dynamic(() => import("./ToiletSeat3D"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <div className="h-60 w-52 rounded-[48%_48%_42%_42%] bg-gradient-to-b from-white to-[#ECE8DF] shadow-[0_40px_100px_rgba(23,23,23,0.14)] animate-pulse" />
    </div>
  ),
});

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const modelWrapRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-reveal", {
        y: 34,
        opacity: 0,
        duration: 0.9,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform",
      });

      gsap.from(".hero-chip", {
        y: 18,
        opacity: 0,
        duration: 0.75,
        delay: 0.45,
        stagger: 0.12,
        ease: "power2.out",
      });

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 0.45,
        onUpdate: (self) => {
          setScrollProgress(self.progress);
        },
      });

      if (headlineRef.current) {
        gsap.to(headlineRef.current, {
          y: -70,
          opacity: 0.25,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      if (modelWrapRef.current) {
        gsap.to(modelWrapRef.current, {
          y: 52,
          scale: 1.04,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#F6F4EF] pt-24 pb-8 lg:pt-28 lg:pb-10"
    >
      {/* Subtle sculpted warm studio backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 58% 62% at 69% 49%, rgba(255,255,255,0.95) 0%, rgba(214,194,164,0.22) 48%, rgba(246,244,239,0) 76%)",
        }}
      />

      {/* Giant faint editorial background display text for Dialed-style campaign depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none overflow-hidden text-center"
      >
        <p className="font-display-tight text-[clamp(7rem,22vw,20rem)] uppercase leading-none text-[#171717]/[0.028] whitespace-nowrap">
          GLINT
        </p>
      </div>

      {/* Top meta row */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <div className="hero-reveal flex items-center gap-3">
          <span className="inline-block h-2 w-2 rounded-full bg-[#E76F36]" />
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#171717]">
            {company.tagline}
          </span>
        </div>
        <span className="hero-reveal hidden sm:inline-block font-mono text-[11px] uppercase tracking-[0.16em] text-[#5A5A56]">
          Morbi, Gujarat · B2B & OEM Export
        </span>
      </div>

      {/* Main hero stage */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-6 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
        {/* Left: Oversized campaign headline */}
        <div ref={headlineRef} className="lg:col-span-5 pt-4 lg:pt-0">
          <div className="hero-reveal mb-5 inline-flex items-center gap-2 rounded-full border border-[#D6C2A4] bg-[#FFFFFF]/80 px-4 py-1.5 backdrop-blur-sm">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#171717]">
              {company.legalName}
            </span>
          </div>

          <h1 className="hero-reveal font-display-tight text-[clamp(3rem,6.9vw,6.2rem)] uppercase text-[#171717]">
            Engineered
            <br />
            For <span className="text-[#E76F36]">Everyday</span>
            <br />
            Comfort.
          </h1>

          <p className="hero-reveal mt-6 max-w-md text-[15px] leading-relaxed text-[#5A5A56] sm:text-base">
            Sculpted toilet seat covers, soft-close systems, and tailored OEM
            manufacturing built for sanitaryware brands, distributors, and
            international buyers.
          </p>

          <div className="hero-reveal mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="/products"
              className="group inline-flex items-center gap-3 rounded-full bg-[#171717] px-7 py-4 text-[12px] font-bold uppercase tracking-[0.12em] text-[#F6F4EF] transition-all duration-300 hover:bg-[#E76F36]"
            >
              Explore Collection
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/quote"
              className="group inline-flex items-center gap-2 rounded-full border border-[#171717]/25 bg-white/80 px-7 py-4 text-[12px] font-bold uppercase tracking-[0.12em] text-[#171717] backdrop-blur-sm transition-all duration-300 hover:border-[#171717] hover:bg-white"
            >
              Request a Quote
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        {/* Right: Oversized Floating 3D Product Centerpiece */}
        <div
          ref={modelWrapRef}
          className="relative lg:col-span-7 h-[410px] sm:h-[510px] lg:h-[670px] w-full will-change-transform"
        >
          <ToiletSeat3D
            modelUrl={company.heroModelUrl}
            finish="gloss-white"
            heroMode
            scrollProgress={scrollProgress}
            lidOpen={0.14}
            cameraPreset="hero"
          />

          {/* Animated editorial product callout chips */}
          <div className="hero-chip pointer-events-none absolute top-6 right-2 hidden sm:flex flex-col items-end gap-1 rounded-2xl border border-[#171717]/10 bg-white/85 px-4 py-2.5 backdrop-blur-md">
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#E76F36]">
              Signature Profile
            </span>
            <span className="font-display text-xs font-extrabold uppercase tracking-wide text-[#171717]">
              Slim Wrap-Over · Soft Close
            </span>
          </div>

          <a
            href="#showcase-3d"
            className="hero-chip absolute bottom-5 left-2 sm:left-8 inline-flex items-center gap-2.5 rounded-full border border-[#171717]/12 bg-[#171717] px-4 py-2 text-[#F6F4EF] transition-colors hover:bg-[#E76F36]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#E76F36] animate-pulse" />
            <span className="font-mono text-[10px] uppercase tracking-[0.14em]">
              Inspect 360° & Exploded View
            </span>
          </a>
        </div>
      </div>

      {/* Bottom scroll rail */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between border-t border-[#D9D9D5] px-5 pt-4 sm:px-8 lg:px-12">
        <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[#5A5A56]">
          <span>06 Product Series</span>
          <span className="text-[#D9D9D5]">/</span>
          <span className="hidden sm:inline">Interactive 3D Inspection</span>
        </div>
        <a
          href="#collection"
          className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#171717] transition-colors hover:text-[#E76F36]"
        >
          <span>Explore Collection</span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#171717]/20 transition-all duration-300 group-hover:border-[#E76F36] group-hover:bg-[#E76F36] group-hover:text-white">
            <ArrowDown className="h-3.5 w-3.5" />
          </span>
        </a>
      </div>
    </section>
  );
}
