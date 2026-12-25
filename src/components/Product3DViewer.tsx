"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import {
  Box,
  ChevronDown,
  ChevronUp,
  Layers,
  RotateCw,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { company } from "@/data/company";
import type { CameraPreset, SeatFinish } from "./ToiletSeat3D";

const ToiletSeat3D = dynamic(() => import("./ToiletSeat3D"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-[#ECE8DF]/60">
      <div className="flex flex-col items-center gap-3">
        <Box className="h-8 w-8 text-[#E76F36] animate-spin" />
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#5A5A56]">
          Initializing 3D Assembly…
        </span>
      </div>
    </div>
  ),
});

const CAMERA_OPTIONS: { id: CameraPreset; label: string }[] = [
  { id: "hero", label: "3/4 View" },
  { id: "front", label: "Front" },
  { id: "top", label: "Top Plan" },
  { id: "side", label: "Side Profile" },
  { id: "hinge", label: "Hinge Detail" },
];

const FINISH_OPTIONS: { id: SeatFinish; label: string; swatch: string }[] = [
  { id: "gloss-white", label: "Gloss White", swatch: "#FFFFFF" },
  { id: "matte-charcoal", label: "Matte Charcoal", swatch: "#222221" },
  { id: "warm-beige", label: "Warm Beige", swatch: "#D6C2A4" },
];

export default function Product3DViewer() {
  const [preset, setPreset] = useState<CameraPreset>("hero");
  const [finish, setFinish] = useState<SeatFinish>("gloss-white");
  const [lidOpen, setLidOpen] = useState(0.28);
  const [exploded, setExploded] = useState(0);
  const [autoRotate, setAutoRotate] = useState(false);
  const [zoomSignal, setZoomSignal] = useState<{ id: number; delta: number } | null>(
    null
  );

  const handleZoom = (delta: number) => {
    setZoomSignal((prev) => ({ id: (prev?.id ?? 0) + 1, delta }));
  };

  return (
    <section
      id="showcase-3d"
      className="relative bg-[#FFFFFF] py-24 lg:py-32 border-t border-[#D9D9D5]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Heading row */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E76F36]">
              04 · Interactive 3D Showcase
            </span>
            <h2 className="mt-4 font-display-tight text-[clamp(2.5rem,5.5vw,4.7rem)] uppercase text-[#171717]">
              Every Detail
              <br />
              Matters.
            </h2>
          </div>

          <p className="max-w-md text-[15px] leading-relaxed text-[#5A5A56]">
            Rotate 360°, zoom into hinge tolerances, toggle lid elevation, or
            explode the assembly to inspect the lid, ergonomic seat ring,
            soft-close hinges, bumpers, and mounting kit.
          </p>
        </div>

        {/* Viewer canvas + controls layout */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* 3D Canvas Stage */}
          <div className="relative lg:col-span-8 h-[420px] sm:h-[520px] lg:h-[600px] overflow-hidden rounded-[28px] border border-[#D9D9D5] bg-[#F6F4EF] grid-hairline">
            <ToiletSeat3D
              modelUrl={company.showcaseModelUrl}
              interactive
              finish={finish}
              lidOpen={lidOpen}
              exploded={exploded}
              autoRotate={autoRotate}
              cameraPreset={preset}
              zoomSignal={zoomSignal}
            />

            {/* Floating top-left badge */}
            <div className="pointer-events-none absolute top-5 left-5 flex items-center gap-2.5 rounded-full border border-[#171717]/10 bg-white/80 px-4 py-1.5 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#E76F36]" />
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#171717]">
                {company.showcaseModelUrl
                  ? "Custom GLB Model Loaded"
                  : "Interactive Procedural 3D Placeholder"}
              </span>
            </div>

            {/* Quick canvas zoom / rotate controls */}
            <div className="absolute bottom-5 right-5 flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleZoom(-0.75)}
                aria-label="Zoom in"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#171717]/15 bg-white/90 text-[#171717] transition-colors hover:bg-[#171717] hover:text-white"
              >
                <ZoomIn className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => handleZoom(0.75)}
                aria-label="Zoom out"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#171717]/15 bg-white/90 text-[#171717] transition-colors hover:bg-[#171717] hover:text-white"
              >
                <ZoomOut className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setAutoRotate((r) => !r)}
                aria-label="Toggle auto rotate"
                className={`flex h-10 items-center gap-2 rounded-full border px-4 text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors ${
                  autoRotate
                    ? "border-[#E76F36] bg-[#E76F36] text-white"
                    : "border-[#171717]/15 bg-white/90 text-[#171717] hover:border-[#171717]"
                }`}
              >
                <RotateCw className={`h-3.5 w-3.5 ${autoRotate ? "animate-spin" : ""}`} />
                <span className="hidden sm:inline">Spin</span>
              </button>
            </div>

            <div className="pointer-events-none absolute bottom-5 left-5 hidden sm:block font-mono text-[10px] uppercase tracking-[0.12em] text-[#5A5A56]">
              Drag to orbit · Scroll to zoom
            </div>
          </div>

          {/* Right: Clean Architectural Inspector Panel */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-6 rounded-[28px] border border-[#D9D9D5] bg-[#171717] p-7 text-[#F6F4EF]">
            <div className="space-y-7">
              {/* Camera perspectives */}
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D6C2A4]">
                  Camera Perspective
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {CAMERA_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setPreset(opt.id)}
                      className={`rounded-full px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.08em] transition-all ${
                        preset === opt.id
                          ? "bg-[#E76F36] text-white"
                          : "bg-white/10 text-[#D9D9D5] hover:bg-white/20"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Finish selector */}
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D6C2A4]">
                  Surface Finish Preview
                </p>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {FINISH_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setFinish(opt.id)}
                      className={`flex flex-col items-center gap-2 rounded-2xl border p-3 text-center transition-all ${
                        finish === opt.id
                          ? "border-[#E76F36] bg-white/10"
                          : "border-white/10 bg-white/[0.03] hover:border-white/30"
                      }`}
                    >
                      <span
                        className="h-6 w-6 rounded-full border border-white/30"
                        style={{ backgroundColor: opt.swatch }}
                      />
                      <span className="text-[10px] font-medium leading-tight text-[#F6F4EF]">
                        {opt.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Lid Elevation slider */}
              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="lid-slider"
                    className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D6C2A4]"
                  >
                    Lid Elevation
                  </label>
                  <button
                    type="button"
                    onClick={() => setLidOpen((v) => (v > 0.5 ? 0 : 0.92))}
                    className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.1em] text-[#E76F36] hover:text-white transition-colors"
                  >
                    {lidOpen > 0.5 ? (
                      <>
                        Close <ChevronDown className="h-3 w-3" />
                      </>
                    ) : (
                      <>
                        Open <ChevronUp className="h-3 w-3" />
                      </>
                    )}
                  </button>
                </div>
                <input
                  id="lid-slider"
                  type="range"
                  min={0}
                  max={1}
                  step={0.02}
                  value={lidOpen}
                  onChange={(e) => setLidOpen(parseFloat(e.target.value))}
                  className="mt-3 w-full accent-[#E76F36] cursor-pointer"
                />
              </div>

              {/* Exploded View slider */}
              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="explode-slider"
                    className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#D6C2A4]"
                  >
                    <Layers className="h-3.5 w-3.5 text-[#E76F36]" />
                    Exploded Assembly View
                  </label>
                  <button
                    type="button"
                    onClick={() => setExploded((v) => (v > 0.4 ? 0 : 1))}
                    className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#E76F36] hover:text-white transition-colors"
                  >
                    {exploded > 0.4 ? "Assemble" : "Explode"}
                  </button>
                </div>
                <input
                  id="explode-slider"
                  type="range"
                  min={0}
                  max={1}
                  step={0.02}
                  value={exploded}
                  onChange={(e) => setExploded(parseFloat(e.target.value))}
                  className="mt-3 w-full accent-[#E76F36] cursor-pointer"
                />
                <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[10px] text-white/50">
                  <span>· Wrap-Over Lid</span>
                  <span>· Ergonomic Ring</span>
                  <span>· Soft-Close Hinges</span>
                  <span>· Bumpers & Bolts</span>
                </div>
              </div>
            </div>

            {/* GLB plug-in clarity note */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#E76F36]">
                GLB / GLTF Ready
              </p>
              <p className="mt-1.5 text-[11px] leading-relaxed text-[#D9D9D5]/75">
                Showing a real-time Three.js assembly. Drop your CAD-exported{" "}
                <code className="rounded bg-white/10 px-1 py-0.5 font-mono text-[10px] text-white">
                  .glb
                </code>{" "}
                model into{" "}
                <code className="rounded bg-white/10 px-1 py-0.5 font-mono text-[10px] text-white">
                  public/models/
                </code>{" "}
                and set <code className="font-mono text-white">showcaseModelUrl</code> in{" "}
                <code className="font-mono text-white">src/data/company.ts</code>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
