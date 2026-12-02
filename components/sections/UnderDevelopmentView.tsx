import React from "react";
import { KaizenLogo } from "../ui/KaizenLogo";
import { websiteContent } from "@/data/content";
import { Wrench, ShieldCheck } from "lucide-react";

export function UnderDevelopmentView() {
  const { header } = websiteContent;

  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-gradient-to-br from-stone-200 via-stone-100 to-stone-200/90 text-stone-900">
      {/* Subtle architectural dot grid & soft crimson ambient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(#a8a29e_1px,transparent_1px)] [background-size:24px_24px] opacity-35 pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-red-200/30 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-stone-300/40 blur-3xl pointer-events-none" />

      {/* Top Accent Bar */}
      <div className="relative h-1.5 w-full bg-gradient-to-r from-stone-900 via-red-700 to-stone-900" />

      {/* Main Centered Card */}
      <main className="relative flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-2xl bg-white/95 backdrop-blur-sm rounded-3xl border border-stone-200/90 shadow-xl p-8 sm:p-12 text-center space-y-8">
          {/* Official Kaizen Logo */}
          <div className="flex justify-center">
            <KaizenLogo
              variant="light"
              showSubtitle={true}
              showTagline={true}
              className="w-60 sm:w-72"
            />
          </div>

          {/* Status Pill */}
          <div className="flex justify-center">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-red-50 text-red-800 border border-red-200">
              <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
              <Wrench className="w-3.5 h-3.5 text-red-700" />
              Website Under Development
            </span>
          </div>

          {/* Headline & Description */}
          <div className="space-y-4">
            <h1 className="text-2xl sm:text-4xl font-extrabold text-stone-900 tracking-tight font-display">
              Building a More Resilient Future
            </h1>
            <p className="text-base sm:text-lg text-stone-600 leading-relaxed max-w-xl mx-auto">
              {header.tagline}
            </p>
          </div>

          {/* Positioning Summary Box */}
          <div className="p-5 rounded-2xl bg-stone-50 border border-stone-200/90 text-left space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-800 font-mono">
              <ShieldCheck className="w-4 h-4 text-red-700 shrink-0" />
              Our Positioning
            </div>
            <p className="text-sm text-stone-700 leading-relaxed font-medium">
              {header.positioning}
            </p>
          </div>

          <p className="text-xs text-stone-500 font-mono">
            Our complete corporate profile &amp; social impact charter portal will be live shortly.
          </p>
        </div>
      </main>

      {/* Minimal Footer */}
      <footer className="relative py-5 text-center text-xs text-stone-500 font-mono">
        &copy; {new Date().getFullYear()} {header.fullEntity}
      </footer>
    </div>
  );
}
