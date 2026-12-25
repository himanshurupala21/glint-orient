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
      <div className="h-56 w-48 rounded-[48%_48%_42%_42%] bg-gradient-to-b from-white to-[#ECE8DF] shadow-[0_32px_80px_rgba(23,23,23,0.12)] animate-pulse" />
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
      // Entrance stagger for typography
      gsap.from(".hero-reveal", {
        y: 36,
        opacity: 0,
        duration: 0.95,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
      });

      // Scroll-linked storytelling driving both DOM parallax & 3D product animation
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 0.5,
        onUpdate: (self) => {
          setScrollProgress(self.progress);
        },
      });

      if (headlineRef.current) {
        gsap.to(headlineRef.current, {
          y: -60,
          opacity: 0.35,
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
          y: 45,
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
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#F6F4EF] pt-24 pb-8 lg:pt-28 lg:pb-12 grid-hairline"
    >
      {/* Subtle studio radial halo behind the 3D centerpiece */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 68% 48%, rgba(255,255,255,0.92) 0%, rgba(246,244,239,0.4) 44%, rgba(246,244,239,0) 72%)",
        }}
      />

      {/* Top meta row */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <div className="hero-reveal flex items-center gap-3">
          <span className="inline-block h-2 w-2 rounded-full bg-[#E76F36]" />
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#171717]">
            {company.tagline}
          </span>
        </div>
        <span className="hero-reveal hidden sm:inline-block font-mono text-[11px] uppercase tracking-[0.16em] text-[#5A5A56]">
          B2B Sanitaryware · OEM Manufacturing
        </span>
      </div>

      {/* Main hero composition */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-6 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
        {/* Left: Oversized Dialed-inspired editorial headline */}
        <div ref={headlineRef} className="lg:col-span-6 pt-6 lg:pt-0">
          <h1 className="hero-reveal font-display-tight text-[clamp(3.15rem,7.8vw,6.8rem)] uppercase text-[#171717]">
            Engineered
            <br />
            For <span className="text-[#E76F36]">Everyday</span>
            <br />
            Comfort.
          </h1>

          <p className="hero-reveal mt-6 max-w-md text-[15px] leading-relaxed text-[#5A5A56] sm:text-base">
            Precision-moulded toilet seat covers, soft-close lids, and custom
            OEM manufacturing tailored for wholesalers, distributors, and global
            sanitaryware brands.
          </p>

          <div className="hero-reveal mt-9 flex flex-wrap items-center gap-3.5">
            <Link
              href="/products"
              className="group inline-flex items-center gap-3 rounded-full bg-[#171717] px-7 py-4 text-[12px] font-bold uppercase tracking-[0.12em] text-[#F6F4EF] transition-all duration-300 hover:bg-[#E76F36]"
            >
              Explore Collection
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/quote"
              className="group inline-flex items-center gap-2 rounded-full border border-[#171717]/25 bg-white/70 px-7 py-4 text-[12px] font-bold uppercase tracking-[0.12em] text-[#171717] backdrop-blur-sm transition-all duration-300 hover:border-[#171717] hover:bg-white"
            >
              Request a Quote
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        {/* Right: Massive Floating Interactive 3D Toilet Seat Cover */}
        <div
          ref={modelWrapRef}
          className="relative lg:col-span-6 h-[390px] sm:h-[470px] lg:h-[640px] w-full"
        >
          <ToiletSeat3D
            modelUrl={company.heroModelUrl}
            finish="gloss-white"
            heroMode
            scrollProgress={scrollProgress}
            lidOpen={0.14}
            cameraPreset="hero"
          />

          {/* Subtle floating studio spec callout */}
          <div className="pointer-events-none absolute bottom-4 right-2 hidden sm:flex items-center gap-3 rounded-full border border-[#171717]/10 bg-white/75 px-4 py-2 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E76F36]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#171717]">
              Live 3D Assembly · Scroll to open lid
            </span>
          </div>
        </div>
      </div>

      {/* Bottom scroll cue */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between border-t border-[#D9D9D5] px-5 pt-5 sm:px-8 lg:px-12">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#5A5A56]">
          Scroll to explore collection
        </span>
        <a
          href="#collection"
          className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#171717] transition-colors hover:text-[#E76F36]"
        >
          <span>01 / Collection</span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#171717]/20 transition-all duration-300 group-hover:border-[#E76F36] group-hover:bg-[#E76F36] group-hover:text-white">
            <ArrowDown className="h-3.5 w-3.5" />
          </span>
        </a>
      </div>
    </section>
  );
}
