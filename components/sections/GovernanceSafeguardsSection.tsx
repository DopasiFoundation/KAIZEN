"use client";

import React, { useState } from "react";
import { Container } from "../ui/Container";
import { SectionHeader } from "../ui/SectionHeader";
import { websiteContent } from "@/data/content";
import { GovernanceFirewallGraphic } from "../svgs/GovernanceFirewallGraphic";
import { ShieldCheck, CheckCircle2 } from "lucide-react";

export function GovernanceSafeguardsSection() {
  const { independenceAndSafeguards, governanceAndOversight } = websiteContent;
  const [activeTab, setActiveTab] = useState<"oversight" | "reporting" | "amendments" | "adoption">("oversight");

  return (
    <section id="safeguards" className="py-16 bg-white border-b border-stone-200">
      <Container>
        <div className="space-y-12">
          {/* Independence and Conflict Safeguards */}
          <div className="space-y-6">
            <SectionHeader
              eyebrow="Institutional Governance"
              title={independenceAndSafeguards.heading}
              description={independenceAndSafeguards.context}
            />

            {/* Handcrafted Structural Firewall Diagram SVG - Full Width */}
            <div className="p-4 sm:p-6 rounded-2xl bg-stone-50 border border-stone-200 shadow-2xs overflow-x-auto">
              <GovernanceFirewallGraphic className="w-full min-w-[620px] h-auto" />
            </div>

            {/* Two-Column Grid: Safeguards & Ownership on Left, Oversight Console on Right */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-4">
              {/* Left Column (7 cols): Ownership Disclosure & 6 Safeguards */}
              <div className="lg:col-span-7 space-y-6">
                {/* Ownership Disclosure Spotlight Card */}
                <div className="p-6 sm:p-7 rounded-2xl bg-red-50 border border-red-200 shadow-xs space-y-3">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-red-700" />
                    <span className="text-xs font-bold uppercase tracking-wider text-red-900 font-mono">
                      {independenceAndSafeguards.ownershipTitle}
                    </span>
                  </div>
                  <p className="text-base sm:text-lg text-red-950 font-semibold leading-relaxed">
                    {independenceAndSafeguards.ownershipDisclosure}
                  </p>
                </div>

                <p className="text-sm font-semibold text-stone-700 pt-1 font-mono">
                  {independenceAndSafeguards.safeguardsIntro}
                </p>

                {/* 6 Safeguards Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {independenceAndSafeguards.safeguards.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-5 rounded-xl bg-stone-50 border border-stone-200 text-sm text-stone-800 space-y-2 hover:border-red-300 transition-colors shadow-2xs flex flex-col justify-between"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono font-bold text-red-800 bg-red-100/60 px-2 py-0.5 rounded">
                          Safeguard 0{idx + 1}
                        </span>
                        <ShieldCheck className="w-4 h-4 text-red-600" />
                      </div>
                      <p className="leading-relaxed font-medium">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column (5 cols): Governance Oversight Console */}
              <div className="lg:col-span-5 space-y-6">
                <div className="p-6 rounded-2xl bg-stone-50 border border-stone-200 shadow-xs space-y-5">
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold text-stone-900 font-display">
                      {governanceAndOversight.heading}
                    </h3>

                    {/* Tab Buttons */}
                    <div className="grid grid-cols-2 gap-1.5 p-1 bg-stone-200/80 rounded-xl">
                      <button
                        onClick={() => setActiveTab("oversight")}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                          activeTab === "oversight" ? "bg-white text-stone-900 shadow-xs" : "text-stone-600"
                        }`}
                      >
                        Board Oversight
                      </button>
                      <button
                        onClick={() => setActiveTab("reporting")}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                          activeTab === "reporting" ? "bg-white text-stone-900 shadow-xs" : "text-stone-600"
                        }`}
                      >
                        Impact Reporting
                      </button>
                      <button
                        onClick={() => setActiveTab("amendments")}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                          activeTab === "amendments" ? "bg-white text-stone-900 shadow-xs" : "text-stone-600"
                        }`}
                      >
                        Charter Review
                      </button>
                      <button
                        onClick={() => setActiveTab("adoption")}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                          activeTab === "adoption" ? "bg-white text-stone-900 shadow-xs" : "text-stone-600"
                        }`}
                      >
                        Formal Adoption
                      </button>
                    </div>
                  </div>

                  {/* Tab Details */}
                  {activeTab === "oversight" && (
                    <div className="space-y-3 text-sm text-stone-700 leading-relaxed animate-in fade-in duration-150">
                      <h4 className="font-bold text-stone-900">
                        {governanceAndOversight.oversight.title}
                      </h4>
                      <p>{governanceAndOversight.oversight.paragraph1}</p>
                      <p className="p-3 rounded-xl bg-white border border-stone-200 text-xs">
                        {governanceAndOversight.oversight.paragraph2}
                      </p>
                    </div>
                  )}

                  {activeTab === "reporting" && (
                    <div className="space-y-3 text-sm text-stone-700 leading-relaxed animate-in fade-in duration-150">
                      <h4 className="font-bold text-stone-900">
                        {governanceAndOversight.reporting.title}
                      </h4>
                      <div className="p-3.5 rounded-xl bg-white border border-stone-200 text-xs space-y-1">
                        <strong className="text-red-800 font-mono uppercase block">90-Day Baseline Mandate:</strong>
                        <p>{governanceAndOversight.reporting.paragraph1}</p>
                      </div>
                      <div className="p-3.5 rounded-xl bg-white border border-stone-200 text-xs space-y-1">
                        <strong className="text-red-800 font-mono uppercase block">12-Month Access & Impact Update:</strong>
                        <p>{governanceAndOversight.reporting.paragraph2}</p>
                      </div>
                    </div>
                  )}

                  {activeTab === "amendments" && (
                    <div className="space-y-3 text-sm text-stone-700 leading-relaxed animate-in fade-in duration-150">
                      <h4 className="font-bold text-stone-900">
                        {governanceAndOversight.amendments.title}
                      </h4>
                      <p className="p-4 rounded-xl bg-white border border-stone-200">
                        {governanceAndOversight.amendments.text}
                      </p>
                    </div>
                  )}

                  {activeTab === "adoption" && (
                    <div className="space-y-3 text-sm text-stone-700 leading-relaxed animate-in fade-in duration-150">
                      <h4 className="font-bold text-stone-900">
                        {governanceAndOversight.adoption.title}
                      </h4>
                      <p className="text-xs text-stone-600">{governanceAndOversight.adoption.note}</p>
                      <div className="bg-white rounded-xl border border-stone-200 overflow-hidden text-xs">
                        <table className="w-full text-left">
                          <thead className="bg-stone-900 text-white font-mono">
                            <tr>
                              <th className="py-2.5 px-3">Item</th>
                              <th className="py-2.5 px-3">Status</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-stone-200">
                            {governanceAndOversight.adoption.items.map((row) => (
                              <tr key={row.label} className="hover:bg-stone-50">
                                <td className="py-2.5 px-3 font-semibold text-stone-900">{row.label}</td>
                                <td className="py-2.5 px-3 text-stone-500 font-mono text-[11px]">{row.value}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>

                <div className="p-4 rounded-xl bg-white border border-stone-200 text-xs text-stone-600 space-y-1">
                  <strong className="text-stone-900 block font-semibold">Conflict & Compliance Registers:</strong>
                  <span>Kaizen maintains simple registers for conflicts and product compliance, requiring annual declarations from directors and relevant senior personnel.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
