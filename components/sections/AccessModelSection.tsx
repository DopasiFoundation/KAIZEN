"use client";

import React, { useState } from "react";
import { Container } from "../ui/Container";
import { SectionHeader } from "../ui/SectionHeader";
import { websiteContent } from "@/data/content";
import { AccessFlowGraphic } from "../svgs/AccessFlowGraphic";
import {
  Search,
  FileCheck2,
  ShieldCheck,
  Truck,
  Repeat,
  TrendingUp,
  SlidersHorizontal,
  CheckCircle2,
  FileText,
} from "lucide-react";

export function AccessModelSection() {
  const { accessModel } = websiteContent;
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [viewMode, setViewMode] = useState<"interactive" | "table">("interactive");

  const icons = [
    <Search key="1" className="w-5 h-5" />,
    <FileCheck2 key="2" className="w-5 h-5" />,
    <ShieldCheck key="3" className="w-5 h-5" />,
    <Truck key="4" className="w-5 h-5" />,
    <Repeat key="5" className="w-5 h-5" />,
    <TrendingUp key="6" className="w-5 h-5" />,
  ];

  const currentStage = accessModel.stages[activeStepIndex];

  return (
    <section id="access-model" className="py-16 bg-white border-b border-stone-200">
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <SectionHeader
            eyebrow="Operating Model"
            title={accessModel.heading}
            description={accessModel.intro}
            className="mb-0"
          />

          <button
            onClick={() => setViewMode(viewMode === "interactive" ? "table" : "interactive")}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-stone-300 text-xs font-bold text-stone-700 hover:bg-stone-50 transition-colors self-start sm:self-auto shrink-0"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-red-600" />
            Switch to {viewMode === "interactive" ? "Table View" : "Interactive Stepper"}
          </button>
        </div>

        {/* Full-Width Visual Flowchart SVG */}
        <div className="mb-10 p-4 sm:p-6 rounded-2xl bg-stone-50 border border-stone-200 shadow-2xs overflow-x-auto">
          <AccessFlowGraphic className="w-full min-w-[700px] h-auto" />
        </div>

        {/* View 1: Interactive Stepper (Two-Column Balanced Layout Filling Full Width) */}
        {viewMode === "interactive" ? (
          <div className="space-y-8 animate-in fade-in duration-200">
            {/* Step navigation bar */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
              {accessModel.stages.map((stage, idx) => {
                const isActive = idx === activeStepIndex;
                const isPast = idx < activeStepIndex;

                return (
                  <button
                    key={stage.stage}
                    onClick={() => setActiveStepIndex(idx)}
                    className={`p-3.5 rounded-xl border text-left transition-all duration-150 flex flex-col justify-between ${isActive
                        ? "bg-stone-900 text-white border-stone-900 shadow-md ring-2 ring-red-500/40"
                        : isPast
                          ? "bg-red-50/60 text-stone-800 border-red-200 hover:bg-red-100/60"
                          : "bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100"
                      }`}
                  >
                    <div className="flex items-center justify-between w-full mb-1">
                      <span
                        className={`text-xs font-bold font-mono ${isActive ? "text-red-400" : isPast ? "text-red-700" : "text-stone-400"
                          }`}
                      >
                        Stage 0{idx + 1}
                      </span>
                      <span className={isActive ? "text-red-400" : isPast ? "text-red-600" : "text-stone-400"}>
                        {icons[idx]}
                      </span>
                    </div>
                    <span className="text-sm font-bold font-display truncate">
                      {stage.stage}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Two-Column Grid: Active Stage on Left, Verified Deliverables on Right */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column (7 cols): What Kaizen Aims to Do */}
              <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-stone-50 border border-stone-200 shadow-xs space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-stone-200">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-stone-900 text-red-400 flex items-center justify-center font-bold text-lg">
                      {icons[activeStepIndex]}
                    </div>
                    <div>
                      <span className="text-xs font-bold text-red-700 uppercase tracking-wider font-mono">
                        Stage 0{activeStepIndex + 1} of 06
                      </span>
                      <h3 className="text-2xl font-extrabold text-stone-900 font-display">
                        {currentStage.stage}
                      </h3>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      disabled={activeStepIndex === 0}
                      onClick={() => setActiveStepIndex((prev) => prev - 1)}
                      className="px-3 py-1.5 rounded-lg border border-stone-300 text-xs font-semibold text-stone-700 disabled:opacity-40 hover:bg-white transition-colors"
                    >
                      Previous
                    </button>
                    <button
                      disabled={activeStepIndex === accessModel.stages.length - 1}
                      onClick={() => setActiveStepIndex((prev) => prev + 1)}
                      className="px-3 py-1.5 rounded-lg bg-red-700 text-white text-xs font-semibold disabled:opacity-40 hover:bg-red-800 transition-colors"
                    >
                      Next Stage
                    </button>
                  </div>
                </div>

                <div className="p-6 rounded-xl bg-white border border-stone-200 shadow-2xs space-y-2">
                  <span className="text-xs font-bold text-red-800 uppercase tracking-wider font-mono block">
                    What Kaizen Aims to Do
                  </span>
                  <p className="text-base sm:text-lg text-stone-800 font-medium leading-relaxed">
                    {currentStage.aim}
                  </p>
                </div>
              </div>

              {/* Right Column (5 cols): Evidence of Progress & Deliverables */}
              <div className="lg:col-span-5 space-y-4">
                <div className="p-6 rounded-2xl bg-stone-900 text-white shadow-sm space-y-3">
                  <div className="flex items-center gap-2">
                    <FileCheck2 className="w-5 h-5 text-red-400" />
                    <span className="text-xs font-bold uppercase tracking-wider text-red-300 font-mono">
                      Evidence of Progress
                    </span>
                  </div>
                  <h4 className="text-lg font-bold font-display text-white">
                    Verified Stage Deliverable
                  </h4>
                  <div className="p-4 rounded-xl bg-stone-800/90 border border-stone-700 text-sm text-stone-200 leading-relaxed font-medium">
                    {currentStage.evidence}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* View 2: Full Width Table */
          <div className="bg-white rounded-xl border border-stone-200 overflow-hidden shadow-xs animate-in fade-in duration-200">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-stone-900 text-white text-xs font-semibold uppercase tracking-wider font-mono">
                  <tr>
                    <th className="py-3.5 px-6 w-1/5">Stage</th>
                    <th className="py-3.5 px-6 w-1/2">What Kaizen aims to do</th>
                    <th className="py-3.5 px-6 w-3/10">Evidence of progress</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 text-stone-800">
                  {accessModel.stages.map((row) => (
                    <tr key={row.stage} className="hover:bg-stone-50/80 transition-colors">
                      <td className="py-4 px-6 font-bold text-stone-900 align-top">
                        {row.stage}
                      </td>
                      <td className="py-4 px-6 text-stone-700 leading-relaxed align-top">
                        {row.aim}
                      </td>
                      <td className="py-4 px-6 text-stone-700 leading-relaxed align-top">
                        {row.evidence}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
