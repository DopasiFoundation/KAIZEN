"use client";

import React, { useState } from "react";
import { Container } from "../ui/Container";
import { SectionHeader } from "../ui/SectionHeader";
import { websiteContent } from "@/data/content";
import {
  BarChart3,
  AlertOctagon,
  SlidersHorizontal,
} from "lucide-react";

export function ScorecardSection() {
  const { scorecard } = websiteContent;
  const [selectedDomain, setSelectedDomain] = useState<string>("All");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");

  const domains = ["All", ...scorecard.table.map((r) => r.domain)];

  const filteredRows =
    selectedDomain === "All"
      ? scorecard.table
      : scorecard.table.filter((r) => r.domain === selectedDomain);

  return (
    <section id="scorecard" className="py-16 bg-stone-50 border-b border-stone-200">
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <SectionHeader
            eyebrow="Evaluation Framework"
            title={scorecard.heading}
            description={scorecard.note}
            className="mb-0"
          />

          <button
            onClick={() => setViewMode(viewMode === "cards" ? "table" : "cards")}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-stone-300 text-xs font-bold text-stone-700 hover:bg-white transition-colors self-start sm:self-auto shrink-0"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-red-600" />
            Switch to {viewMode === "cards" ? "Table View" : "Card Grid View"}
          </button>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 mb-8">
          <span className="text-xs font-bold text-stone-500 uppercase tracking-wider font-mono mr-2">
            Filter Domain:
          </span>
          {domains.map((d) => (
            <button
              key={d}
              onClick={() => setSelectedDomain(d)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                selectedDomain === d
                  ? "bg-stone-900 text-white shadow-xs"
                  : "bg-white text-stone-600 border border-stone-200 hover:bg-stone-100"
              }`}
            >
              {d}
            </button>
          ))}
        </div>

        {/* View 1: Interactive Cards */}
        {viewMode === "cards" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 animate-in fade-in duration-200">
            {filteredRows.map((row) => (
              <div
                key={row.domain}
                className="p-6 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-4 hover:border-red-300 transition-colors flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-red-800 bg-red-50 border border-red-200 px-2.5 py-0.5 rounded-full">
                      Domain
                    </span>
                    <BarChart3 className="w-4 h-4 text-stone-400" />
                  </div>
                  <h4 className="text-xl font-bold text-stone-900 font-display">
                    {row.domain}
                  </h4>
                  <p className="text-sm text-stone-700 leading-relaxed font-medium">
                    {row.indicator}
                  </p>
                </div>

                <div className="pt-3 border-t border-stone-100">
                  <span className="text-xs font-bold text-stone-500 uppercase tracking-wider font-mono block mb-1">
                    Evidence / Reporting Note
                  </span>
                  <div className="p-3 rounded-xl bg-stone-50 border border-stone-200 text-xs text-stone-700 leading-relaxed">
                    {row.evidence}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* View 2: Structured Document Table */
          <div className="bg-white rounded-xl border border-stone-200 overflow-hidden shadow-xs mb-8 animate-in fade-in duration-200">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-stone-900 text-white text-xs font-semibold uppercase tracking-wider font-mono">
                  <tr>
                    <th className="py-3.5 px-6 w-1/5">Domain</th>
                    <th className="py-3.5 px-6 w-2/5">Illustrative Indicator</th>
                    <th className="py-3.5 px-6 w-2/5">Evidence / Reporting Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 text-stone-800">
                  {filteredRows.map((row) => (
                    <tr key={row.domain} className="hover:bg-stone-50/80 transition-colors">
                      <td className="py-4 px-6 font-bold text-stone-900 align-top">
                        {row.domain}
                      </td>
                      <td className="py-4 px-6 text-stone-700 leading-relaxed align-top">
                        {row.indicator}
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

        {/* Reporting Guardrails */}
        <div className="p-6 rounded-2xl bg-white border border-red-200 shadow-xs space-y-2">
          <div className="flex items-center gap-2">
            <AlertOctagon className="w-4 h-4 text-red-700" />
            <h4 className="text-xs font-bold uppercase tracking-wider text-red-900 font-mono">
              Reporting Guardrails
            </h4>
          </div>
          <p className="text-sm sm:text-base text-stone-700 leading-relaxed font-medium">
            {scorecard.reportingGuardrails}
          </p>
        </div>
      </Container>
    </section>
  );
}
