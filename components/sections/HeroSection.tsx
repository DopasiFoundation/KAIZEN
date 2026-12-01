"use client";

import React, { useState } from "react";
import { Container } from "../ui/Container";
import { Button } from "../ui/Button";
import { websiteContent } from "@/data/content";
import { HeroGraphic } from "../svgs/HeroGraphic";
import {
  ArrowRight,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Sparkles,
} from "lucide-react";

export function HeroSection() {
  const { header } = websiteContent;
  const [showNotice, setShowNotice] = useState(false);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-stone-950 via-stone-900 to-stone-950 text-white pt-12 pb-20 sm:pt-16 sm:pb-24 border-b border-stone-800">
      {/* Background glow and grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-30 pointer-events-none" />

      <Container className="relative">
        {/* Working Draft Chip with Notice Toggle */}
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold bg-red-500/15 text-red-300 border border-red-500/30">
            <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
            {header.draftNotice}
          </span>

          <button
            onClick={() => setShowNotice(!showNotice)}
            className="text-xs text-stone-400 hover:text-white flex items-center gap-1 transition-colors underline decoration-stone-700 underline-offset-4"
          >
            {showNotice ? "Hide Governance Note" : "Read Governance Notice"}
            {showNotice ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* Expandable Notice */}
        {showNotice && (
          <div className="mb-8 p-4 rounded-xl bg-stone-800/80 border border-stone-700 text-xs text-stone-300 max-w-3xl animate-in fade-in duration-200">
            <strong className="text-white block mb-1">Corporate Notice:</strong>
            {header.draftDisclaimer}
          </div>
        )}

        {/* Hero Grid: Main Pitch on Left, Custom SVG Graphic on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="text-xs sm:text-sm font-bold tracking-widest text-red-400 uppercase font-mono">
                {header.fullEntity}
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight font-display leading-[1.1]">
                Bridging Innovation & Real-World Access
              </h1>
            </div>

            <p className="text-lg sm:text-xl text-stone-300 leading-relaxed font-sans">
              {header.tagline}
            </p>

            {/* Foundational Quote */}
            <div className="p-4 sm:p-5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-xs">
              <p className="text-base sm:text-lg italic text-red-300 font-medium">
                &ldquo;{header.quote}&rdquo;
              </p>
            </div>

            {/* Positioning Callout */}
            <div className="p-5 rounded-xl bg-gradient-to-r from-red-950/70 to-stone-900 border border-red-500/30 space-y-1.5">
              <span className="text-xs font-bold uppercase tracking-wider text-red-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-red-400" />
                Our Positioning
              </span>
              <p className="text-sm sm:text-base font-semibold text-white leading-relaxed">
                {header.positioning}
              </p>
            </div>

            {/* CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a href="#who-we-are">
                <Button variant="secondary" size="md" icon={<ArrowRight className="w-4 h-4 ml-1" />}>
                  Explore Corporate Profile
                </Button>
              </a>

              <a href="#portfolios">
                <Button variant="outline" size="md" className="border-stone-700 bg-stone-800/80 text-white hover:bg-stone-700">
                  Strategic Portfolios
                </Button>
              </a>

              <a href="#charter">
                <Button variant="ghost" size="md" className="text-stone-300 hover:text-white" icon={<ShieldCheck className="w-4 h-4 text-red-400 ml-1" />}>
                  Social Impact Charter
                </Button>
              </a>
            </div>
          </div>

          {/* Right Column: Handcrafted SVG Graphic */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-lg p-2 rounded-2xl bg-stone-900/50 border border-stone-800 shadow-2xl backdrop-blur-xs">
              <HeroGraphic className="w-full h-auto drop-shadow-md" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
