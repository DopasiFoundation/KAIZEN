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
    <section className="relative overflow-hidden bg-gradient-to-br from-stone-200 via-stone-100 to-stone-200/90 text-stone-900 pt-6 pb-14 sm:pt-8 sm:pb-16 border-b border-stone-300/80">
      {/* Subtle architectural dot grid & soft crimson ambient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(#a8a29e_1px,transparent_1px)] [background-size:24px_24px] opacity-35 pointer-events-none" />
      <div className="absolute top-0 right-24 w-96 h-96 rounded-full bg-red-200/30 blur-3xl pointer-events-none" />

      <Container className="relative">
        {/* Working Draft Chip with Notice Toggle */}
        {/* <div className="mb-6 flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold bg-red-50 text-red-800 border border-red-200 shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" />
            {header.draftNotice}
          </span>

          <button
            onClick={() => setShowNotice(!showNotice)}
            className="text-xs text-stone-600 hover:text-stone-900 flex items-center gap-1 transition-colors underline decoration-stone-300 underline-offset-4 font-medium"
          >
            {showNotice ? "Hide Governance Note" : "Read Governance Notice"}
            {showNotice ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div> */}

        {/* Expandable Notice */}
        {/* {showNotice && (
          <div className="mb-8 p-4 rounded-xl bg-white border border-stone-200 text-xs text-stone-700 max-w-3xl shadow-xs animate-in fade-in duration-200">
            <strong className="text-stone-900 block mb-1">Corporate Notice:</strong>
            {header.draftDisclaimer}
          </div>
        )} */}

        {/* Hero Grid: Main Pitch on Left, Custom SVG Graphic on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="text-xs sm:text-sm font-bold tracking-widest text-red-700 uppercase font-mono">
                {header.fullEntity}
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-stone-900 tracking-tight font-display leading-[1.1]">
                Bridging Innovation & Real-World Access
              </h1>
            </div>

            <p className="text-lg sm:text-xl text-stone-600 leading-relaxed font-sans">
              {header.tagline}
            </p>

            {/* Foundational Quote */}
            <div className="p-4 sm:p-5 rounded-xl bg-white border border-stone-200/90 shadow-2xs border-l-4 border-l-red-700">
              <p className="text-base sm:text-lg italic text-stone-800 font-medium">
                &ldquo;{header.quote}&rdquo;
              </p>
            </div>

            {/* Positioning Callout */}
            <div className="p-5 rounded-xl bg-gradient-to-r from-red-50/90 to-white border border-red-200/80 shadow-2xs space-y-1.5">
              <span className="text-xs font-bold uppercase tracking-wider text-red-800 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-red-700" />
                Our Positioning
              </span>
              <p className="text-sm sm:text-base font-semibold text-stone-900 leading-relaxed">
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
                <Button variant="outline" size="md">
                  Strategic Portfolios
                </Button>
              </a>

              <a href="#charter">
                <Button variant="ghost" size="md" icon={<ShieldCheck className="w-4 h-4 text-red-700 ml-1" />}>
                  Social Impact Charter
                </Button>
              </a>
            </div>
          </div>

          {/* Right Column: Handcrafted SVG Graphic */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-lg p-3 rounded-2xl bg-stone-900 border border-stone-800 shadow-xl">
              <HeroGraphic className="w-full h-auto drop-shadow-md" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
