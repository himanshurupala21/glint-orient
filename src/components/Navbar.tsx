"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { primaryNav } from "@/data/navigation";
import { company } from "@/data/company";
import BrandLogo from "./BrandLogo";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isHome = pathname === "/";
  const solid = scrolled || mobileOpen || !isHome;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          solid
            ? "bg-[#F6F4EF]/94 backdrop-blur-md border-b border-[#D9D9D5]/80 py-2"
            : "bg-transparent border-b border-transparent py-3"
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Left: Brand Logo */}
          <Link
            href="/"
            className="flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E76F36] rounded-lg"
            aria-label={`${company.legalName} Home`}
          >
            <BrandLogo
              variant="stacked"
              size={scrolled ? "nav-scrolled" : "nav"}
            />
          </Link>

          {/* Center: Minimal Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-8"
          >
            {primaryNav.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group relative text-[13px] font-medium uppercase tracking-[0.08em] transition-colors ${
                    active
                      ? "text-[#171717]"
                      : "text-[#5A5A56] hover:text-[#171717]"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute -bottom-1.5 left-0 h-[2px] bg-[#E76F36] transition-all duration-300 ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right: Quote CTA + Mobile toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/quote"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#171717] px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.09em] text-[#F6F4EF] transition-all duration-300 hover:bg-[#E76F36]"
            >
              Get a Quote
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#171717]/15 bg-[#F6F4EF]/80 text-[#171717] transition-colors hover:border-[#171717] lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#171717] px-6 pt-28 pb-10 text-[#F6F4EF] lg:hidden"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
              {primaryNav.map((item, idx) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * idx, duration: 0.35 }}
                  >
                    <Link
                      href={item.href}
                      className={`flex items-baseline justify-between border-b border-white/10 py-4 font-display text-3xl font-extrabold uppercase tracking-tight transition-colors ${
                        active
                          ? "text-[#E76F36]"
                          : "text-[#F6F4EF] hover:text-[#E76F36]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-xs text-white/40">
                        0{idx + 1}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.04 * primaryNav.length, duration: 0.35 }}
              >
                <Link
                  href="/oem"
                  className="flex items-baseline justify-between border-b border-white/10 py-4 font-display text-3xl font-extrabold uppercase tracking-tight text-[#F6F4EF] hover:text-[#E76F36]"
                >
                  <span>OEM & Private Label</span>
                  <span className="font-mono text-xs text-white/40">07</span>
                </Link>
              </motion.div>
            </nav>

            <div className="space-y-5">
              <Link
                href="/quote"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#E76F36] px-6 py-4 text-xs font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#d45d25]"
              >
                Request a B2B Quote
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-white/50">
                <span>{company.email}</span>
                <span>{company.phone}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
