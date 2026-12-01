"use client";

import React, { useState } from "react";
import { Container } from "../ui/Container";
import { websiteContent } from "@/data/content";
import {
  Compass,
  Eye,
  CheckCircle2,
  FileSpreadsheet,
  Building2,
  Scale,
  ShieldCheck,
  Stethoscope,
  Sparkles,
} from "lucide-react";

export function CorporateIdentitySection() {
  const { whoWeAre, missionVisionValues, atAGlance } = websiteContent;
  const [activeTab, setActiveTab] = useState<"who-we-are" | "at-a-glance">("who-we-are");
  const [selectedValue, setSelectedValue] = useState<string | null>(null);

  return (
    <section id="who-we-are" className="py-16 bg-stone-50 border-b border-stone-200">
      <Container>
        {/* Header with View Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-red-700 block font-mono">
              Corporate Profile
            </span>
            <h2 className="text-3xl font-extrabold text-stone-900 font-display">
              {whoWeAre.heading}
            </h2>
          </div>

          <div className="inline-flex rounded-xl bg-stone-200/80 p-1 border border-stone-300">
            <button
              onClick={() => setActiveTab("who-we-are")}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === "who-we-are"
                  ? "bg-white text-stone-900 shadow-xs"
                  : "text-stone-600 hover:text-stone-900"
              }`}
            >
              Purpose & Guiding Values
            </button>
            <button
              onClick={() => setActiveTab("at-a-glance")}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === "at-a-glance"
                  ? "bg-white text-stone-900 shadow-xs"
                  : "text-stone-600 hover:text-stone-900"
              }`}
            >
              At a Glance (Identity Matrix)
            </button>
          </div>
        </div>

        {/* Tab 1: Who We Are & Values (Two Column Layout Filling Entire Screen Width) */}
        {activeTab === "who-we-are" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-in fade-in duration-200">
            {/* Left Column (7 cols): Foundational Purpose & Core Values */}
            <div className="lg:col-span-7 space-y-8">
              <div className="bg-white p-6 sm:p-8 rounded-2xl border border-stone-200 shadow-xs space-y-4">
                <span className="text-xs font-bold uppercase tracking-wider text-red-700 block font-mono">
                  Operational Approach
                </span>
                <div className="space-y-4 text-base sm:text-lg text-stone-700 leading-relaxed">
                  <p>{whoWeAre.paragraph1}</p>
                  <p className="p-4 rounded-xl bg-red-50/50 border border-red-200/60 text-stone-800 font-medium">
                    {whoWeAre.paragraph2}
                  </p>
                </div>
              </div>

              {/* Guiding Values */}
              <div className="bg-white p-6 sm:p-7 rounded-2xl border border-stone-200 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-stone-500 font-mono">
                    Core Institutional Values
                  </span>
                  <span className="text-xs text-red-700 font-semibold font-mono">
                    6 Guiding Pillars
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {missionVisionValues.values.map((v) => {
                    const isSelected = selectedValue === v;
                    return (
                      <button
                        key={v}
                        onClick={() => setSelectedValue(isSelected ? null : v)}
                        className={`p-3.5 rounded-xl border text-left text-sm font-semibold transition-all flex items-center justify-between gap-2 ${
                          isSelected
                            ? "bg-red-700 text-white border-red-700 shadow-xs"
                            : "bg-stone-50 text-stone-800 border-stone-200 hover:bg-stone-100"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <CheckCircle2
                            className={`w-4 h-4 ${
                              isSelected ? "text-white" : "text-red-600"
                            }`}
                          />
                          {v}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column (5 cols): Mission & Vision Cards + Identity Highlights */}
            <div className="lg:col-span-5 space-y-6">
              {/* Mission Card */}
              <div className="bg-gradient-to-br from-stone-900 to-stone-800 text-white p-6 rounded-2xl shadow-sm space-y-3">
                <div className="flex items-center gap-2">
                  <Compass className="w-5 h-5 text-red-400" />
                  <span className="text-xs font-bold uppercase tracking-widest text-red-300 font-mono">
                    MISSION
                  </span>
                </div>
                <p className="text-base font-medium leading-relaxed text-stone-100">
                  &ldquo;{missionVisionValues.mission}&rdquo;
                </p>
              </div>

              {/* Vision Card */}
              <div className="bg-gradient-to-br from-red-950 to-stone-900 text-white p-6 rounded-2xl shadow-sm space-y-3">
                <div className="flex items-center gap-2">
                  <Eye className="w-5 h-5 text-red-400" />
                  <span className="text-xs font-bold uppercase tracking-widest text-red-300 font-mono">
                    VISION
                  </span>
                </div>
                <p className="text-base font-medium leading-relaxed text-stone-100">
                  &ldquo;{missionVisionValues.vision}&rdquo;
                </p>
              </div>

              {/* Fast Facts Card */}
              <div className="p-6 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-4">
                <span className="text-xs font-bold uppercase tracking-wider text-stone-500 font-mono block">
                  Enterprise Profile
                </span>
                <div className="space-y-3 text-xs">
                  <div className="flex items-start gap-3 p-3 rounded-xl bg-stone-50 border border-stone-200/70">
                    <Building2 className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-stone-900 block font-semibold">Legal Structure:</strong>
                      <span className="text-stone-600">Pakistan-incorporated private limited, for-profit company (SECP).</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-xl bg-stone-50 border border-stone-200/70">
                    <Stethoscope className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-stone-900 block font-semibold">Established Focus:</strong>
                      <span className="text-stone-600">Sole distributor for Pluslife near-point-of-care TB molecular diagnostics in Pakistan.</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-xl bg-stone-50 border border-stone-200/70">
                    <ShieldCheck className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-stone-900 block font-semibold">Independence Safeguard:</strong>
                      <span className="text-stone-600">Completely segregated from DOPASI Foundation; zero direct intercompany transactions.</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: At a Glance Matrix (Full Width) */}
        {activeTab === "at-a-glance" && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-xs">
              <div className="p-5 border-b border-stone-200 bg-stone-900 text-white flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-lg font-display">At a Glance</h3>
                  <p className="text-xs text-stone-400">
                    Corporate identity and operational positioning summary from document page 2.
                  </p>
                </div>
                <FileSpreadsheet className="w-5 h-5 text-red-400" />
              </div>

              <div className="divide-y divide-stone-200">
                {atAGlance.map((row) => (
                  <div
                    key={row.identity}
                    className="p-5 sm:p-6 hover:bg-stone-50/70 transition-colors flex flex-col md:flex-row md:items-start justify-between gap-4"
                  >
                    <div className="md:w-1/3">
                      <span className="text-xs font-bold text-red-800 uppercase tracking-wider block font-mono">
                        Corporate Dimension
                      </span>
                      <h4 className="text-base font-bold text-stone-900 mt-1">
                        {row.identity}
                      </h4>
                    </div>
                    <div className="md:w-2/3">
                      <span className="text-xs font-bold text-stone-400 uppercase tracking-wider block font-mono">
                        Document Positioning
                      </span>
                      <p className="text-sm sm:text-base text-stone-700 font-medium mt-1 leading-relaxed">
                        {row.positioning}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
