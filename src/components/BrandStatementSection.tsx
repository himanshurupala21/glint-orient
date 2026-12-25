"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function BrandStatementSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textTopRef = useRef<HTMLParagraphElement>(null);
  const textBottomRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { y: 55, scale: 0.94, rotate: -3 },
          {
            y: -45,
            scale: 1.03,
            rotate: 2,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          }
        );
      }

      if (textTopRef.current) {
        gsap.fromTo(
          textTopRef.current,
          { x: -30 },
          {
            x: 24,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      if (textBottomRef.current) {
        gsap.fromTo(
          textBottomRef.current,
          { x: 30 },
          {
            x: -24,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#171717] py-28 lg:py-40 text-[#F6F4EF] grid-hairline-dark"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between border-b border-white/15 pb-5">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E76F36]">
            02 · Brand Philosophy
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/45">
            Industrial Craft · Everyday Utility
          </span>
        </div>

        {/* Oversized typography with overlapping floating product frame */}
        <div className="relative mt-16 lg:mt-24 flex flex-col items-center text-center">
          <p
            ref={textTopRef}
            className="font-display-tight text-[clamp(3rem,9.5vw,8.6rem)] uppercase text-[#F6F4EF] z-10 select-none will-change-transform"
          >
            More Than A Seat.
          </p>

          {/* Overlapping studio photograph */}
          <div
            ref={imageRef}
            className="relative z-20 -my-6 sm:-my-10 lg:-my-14 aspect-[4/3] w-[82vw] max-w-[540px] overflow-hidden rounded-[28px] border border-white/15 shadow-[0_40px_100px_rgba(0,0,0,0.55)] will-change-transform"
          >
            <Image
              src="/images/product-premium.jpg"
              alt="Minimalist slim D-shape white toilet seat cover"
              fill
              sizes="(max-width: 768px) 84vw, 540px"
              className="object-cover"
            />
          </div>

          <p
            ref={textBottomRef}
            className="font-display-tight text-[clamp(3rem,9.5vw,8.6rem)] uppercase text-[#D6C2A4] z-10 select-none will-change-transform"
          >
            A Better <span className="text-[#E76F36]">Experience.</span>
          </p>
        </div>

        <div className="mt-16 lg:mt-20 flex flex-col items-center text-center">
          <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#D9D9D5]/85">
            Every product begins with thoughtful design, carefully selected
            materials and a commitment to manufacturing quality.
          </p>
        </div>
      </div>
    </section>
  );
}
