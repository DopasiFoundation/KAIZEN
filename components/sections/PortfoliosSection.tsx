"use client";

import React, { useState } from "react";
import { Container } from "../ui/Container";
import { SectionHeader } from "../ui/SectionHeader";
import { websiteContent } from "@/data/content";
import {
  Activity,
  Pill,
  SunMedium,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Layers,
} from "lucide-react";

export function PortfoliosSection() {
  const { whereWeWork } = websiteContent;
  const [selectedPortfolio, setSelectedPortfolio] = useState<string>("diagnostics");

  const icons: Record<string, React.ReactNode> = {
    diagnostics: <Activity className="w-6 h-6 text-red-600" />,
    medicines: <Pill className="w-6 h-6 text-red-600" />,
    climate: <SunMedium className="w-6 h-6 text-red-600" />,
  };

  const activeItem =
    whereWeWork.portfolios.find((p) => p.id === selectedPortfolio) ||
    whereWeWork.portfolios[0];

  return (
    <section id="portfolios" className="py-16 bg-stone-50 border-b border-stone-200">
      <Container>
        <SectionHeader
          eyebrow="Market Portfolios"
          title={whereWeWork.heading}
          description={whereWeWork.intro}
        />

        {/* 3 Top Portfolio Selector Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {whereWeWork.portfolios.map((item) => {
            const isSelected = item.id === selectedPortfolio;
            return (
              <button
                key={item.id}
                onClick={() => setSelectedPortfolio(item.id)}
                className={`p-5 rounded-2xl border text-left transition-all duration-200 flex flex-col justify-between ${isSelected
                  ? "bg-stone-900 text-white border-stone-900 shadow-md ring-2 ring-red-500/40"
                  : "bg-white text-stone-800 border-stone-200 hover:bg-stone-100/70"
                  }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`text-xs font-bold font-mono uppercase tracking-wider ${isSelected ? "text-red-400" : "text-stone-500"
                        }`}
                    >
                      {item.isEstablished ? "Primary Focus" : "Expansion"}
                    </span>
                    <span
                      className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${item.isEstablished
                        ? isSelected
                          ? "bg-red-500/20 text-red-300 border-red-500/30"
                          : "bg-red-50 text-red-800 border-red-200"
                        : isSelected
                          ? "bg-stone-800 text-stone-300 border-stone-700"
                          : "bg-stone-100 text-stone-600 border-stone-200"
                        }`}
                    >
                      {item.isEstablished ? "Established Focus" : "Strategic Expansion"}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold font-display">
                    {item.name}
                  </h3>
                </div>

                <div className="mt-4 flex items-center justify-between text-xs font-semibold">
                  <span className={isSelected ? "text-red-300" : "text-red-700"}>
                    {isSelected ? "Active View" : "Explore Portfolio"}
                  </span>
                  <ArrowRight className={`w-3.5 h-3.5 ${isSelected ? "text-red-300" : "text-stone-400"}`} />
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Portfolio Details: 2-Column Balanced Grid Filling Full Width */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column (7 cols): Main Scope & Value Proposition */}
          <div className="lg:col-span-12 p-6 sm:p-8 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-stone-200">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-stone-50 border border-stone-200 shadow-2xs flex items-center justify-center shrink-0">
                  {icons[activeItem.id]}
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-red-700 font-mono">
                    Portfolio Scope
                  </span>
                  <h3 className="text-2xl font-bold text-stone-900 font-display">
                    {activeItem.name}
                  </h3>
                </div>
              </div>

              <span
                className={`inline-block text-xs font-semibold px-3 py-1.5 rounded-lg border self-start sm:self-auto ${activeItem.isEstablished
                  ? "bg-red-50 text-red-900 border-red-200 font-bold"
                  : "bg-stone-100 text-stone-800 border-stone-200 font-medium"
                  }`}
              >
                {activeItem.currentStage}
              </span>
            </div>

            <div className="space-y-4">
              <div>
                <span className="text-xs font-bold text-stone-500 uppercase tracking-wider block font-mono mb-1">
                  Value Proposition
                </span>
                <p className="text-base sm:text-lg text-stone-800 font-medium leading-relaxed">
                  {activeItem.valueProposition}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 text-sm text-stone-700">
                <strong className="text-stone-900 block font-semibold mb-0.5">Operating Stage:</strong>
                {activeItem.currentStage}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
