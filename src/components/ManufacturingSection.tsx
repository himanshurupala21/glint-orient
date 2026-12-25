"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { company } from "@/data/company";
import { manufacturingStages } from "@/data/faqs";

export default function ManufacturingSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [progress, setProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 0);
  };

  const scrollTrack = (dir: "prev" | "next") => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({
      left: dir === "next" ? 440 : -440,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="manufacturing"
      className="relative bg-[#F6F4EF] py-24 lg:py-32 border-t border-[#D9D9D5]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E76F36]">
              05 · Manufacturing Process
            </span>
            <h2 className="mt-4 font-display-tight text-[clamp(2.5rem,5.4vw,4.6rem)] uppercase text-[#171717]">
              Made With Precision.
              <br />
              Built With Purpose.
            </h2>
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollTrack("prev")}
              aria-label="Scroll manufacturing stages left"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D9D9D5] bg-white text-[#171717] transition-all hover:border-[#171717] hover:bg-[#171717] hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack("next")}
              aria-label="Scroll manufacturing stages right"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D9D9D5] bg-white text-[#171717] transition-all hover:border-[#171717] hover:bg-[#171717] hover:text-white"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Full-width factory video / image banner */}
        <div className="mt-12 relative aspect-[16/9] sm:aspect-[21/9] min-h-[240px] w-full overflow-hidden rounded-[28px] border border-[#D9D9D5] bg-[#171717]">
          {company.manufacturingVideoUrl ? (
            <video
              ref={videoRef}
              src={company.manufacturingVideoUrl}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster="/images/factory-moulding.jpg"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              className="h-full w-full object-cover"
            />
          ) : (
            <Image
              src="/images/factory-moulding.jpg"
              alt="Clean modern manufacturing press hall"
              fill
              sizes="100vw"
              className="object-cover opacity-90"
            />
          )}

          {/* Subtle gradient scrim keeping overlay headline razor-sharp over video */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171717]/85 via-[#171717]/20 to-transparent"
          />

          {/* Top-right video controls */}
          {company.manufacturingVideoUrl && (
            <div className="absolute top-4 right-4 sm:top-5 sm:right-5 z-10 flex items-center gap-2">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause manufacturing video" : "Play manufacturing video"}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#171717]/65 text-[#F6F4EF] backdrop-blur-md transition-colors hover:border-[#E76F36] hover:bg-[#E76F36]"
              >
                {isPlaying ? (
                  <Pause className="h-4 w-4" />
                ) : (
                  <Play className="h-4 w-4 translate-x-[1px]" />
                )}
              </button>
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? "Unmute manufacturing video" : "Mute manufacturing video"}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#171717]/65 text-[#F6F4EF] backdrop-blur-md transition-colors hover:border-[#E76F36] hover:bg-[#E76F36]"
              >
                {isMuted ? (
                  <VolumeX className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
              </button>
            </div>
          )}

          {/* Preserved editorial text overlay */}
          <div className="pointer-events-none absolute bottom-5 left-5 right-5 sm:bottom-6 sm:left-6 sm:right-6 z-10 flex flex-wrap items-end justify-between gap-4 text-[#F6F4EF]">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#E76F36]">
                Morbi, Gujarat Facility
              </p>
              <p className="mt-1 font-display text-xl sm:text-2xl lg:text-3xl font-extrabold uppercase tracking-tight">
                Dedicated Toilet Seat Production Workflow
              </p>
            </div>
            <span className="hidden sm:inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#171717]/60 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.12em] backdrop-blur-sm">
              <Play className="h-3 w-3 text-[#E76F36]" />
              06 Connected Stages
            </span>
          </div>
        </div>

        {/* Connected progress bar (desktop) */}
        <div className="mt-10 hidden lg:block">
          <div className="relative h-[2px] w-full bg-[#D9D9D5]">
            <div
              className="absolute top-0 left-0 h-full bg-[#E76F36] transition-all duration-150"
              style={{ width: `${Math.max(16, progress * 100)}%` }}
            />
          </div>
        </div>

        {/* Desktop horizontal connected stage timeline */}
        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="mt-10 hidden lg:flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 no-scrollbar"
        >
          {manufacturingStages.map((stage, idx) => (
            <motion.article
              key={stage.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="flex w-[410px] shrink-0 snap-start flex-col overflow-hidden rounded-[24px] border border-[#D9D9D5] bg-white"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#ECE8DF]">
                {stage.videoUrl ? (
                  <video
                    src={stage.videoUrl}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <Image
                    src={stage.image}
                    alt={stage.alt}
                    fill
                    sizes="410px"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                )}
                <span className="absolute top-4 left-4 rounded-full bg-[#171717] px-3.5 py-1 font-mono text-[11px] font-bold tracking-[0.12em] text-[#E76F36]">
                  {stage.step}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-2xl font-extrabold uppercase tracking-[-0.02em] text-[#171717]">
                  {stage.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5A5A56]">
                  {stage.summary}
                </p>
                <p className="mt-auto pt-4 text-xs leading-relaxed text-[#5A5A56]/85 border-t border-[#D9D9D5]/70">
                  {stage.detail}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Mobile / Tablet vertical editorial timeline */}
        <div className="mt-10 space-y-6 lg:hidden relative before:absolute before:left-[18px] before:top-4 before:bottom-4 before:w-[1px] before:bg-[#D9D9D5]">
          {manufacturingStages.map((stage, idx) => (
            <motion.article
              key={stage.step}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.04 }}
              className="relative pl-12"
            >
              <span className="absolute left-0 top-1 flex h-9 w-9 items-center justify-center rounded-full bg-[#171717] font-mono text-[11px] font-bold text-[#E76F36]">
                {stage.step}
              </span>
              <div className="overflow-hidden rounded-[22px] border border-[#D9D9D5] bg-white">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={stage.image}
                    alt={stage.alt}
                    fill
                    sizes="92vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-xl font-extrabold uppercase text-[#171717]">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#5A5A56]">{stage.summary}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
