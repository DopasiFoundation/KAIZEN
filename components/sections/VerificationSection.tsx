import React from "react";
import { Container } from "../ui/Container";
import { SectionHeader } from "../ui/SectionHeader";
import { websiteContent } from "@/data/content";
import { ExternalLink, CheckCircle2, FileCheck } from "lucide-react";

export function VerificationSection() {
  const { verification } = websiteContent;

  return (
    <section id="verification" className="py-16 bg-white border-b border-stone-200">
      <Container>
        <SectionHeader
          eyebrow="Governance Readiness"
          title={verification.heading}
          description={verification.subtitle}
        />

        {/* Balanced Two-Column Grid Filling Full Container Width */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column (7 cols): Verification Points List */}
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-bold text-stone-500 uppercase tracking-wider font-mono block">
              Verification Protocol
            </span>

            <ul className="space-y-2.5">
              {verification.checklist.map((item, idx) => (
                <li
                  key={idx}
                  className="p-4 rounded-xl border bg-stone-50 border-stone-200 text-stone-800 flex items-start gap-3"
                >
                  <CheckCircle2 className="w-4 h-4 text-red-700 shrink-0 mt-1" />
                  <span className="text-sm sm:text-base leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column (5 cols): Sector Reference Points & Document Status */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-stone-50 p-6 rounded-2xl border border-stone-200 shadow-xs space-y-4">
              <div className="flex items-center gap-2">
                <FileCheck className="w-5 h-5 text-red-700" />
                <h3 className="text-lg font-bold text-stone-900 font-display">
                  Regulatory & Sector Reference Points
                </h3>
              </div>

              <div className="space-y-2.5">
                {verification.referencePoints.map((ref, idx) => (
                  <a
                    key={idx}
                    href={ref.url}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3.5 rounded-xl bg-white hover:bg-red-50/50 border border-stone-200/90 hover:border-red-300 flex items-start justify-between gap-3 transition-colors group shadow-2xs"
                  >
                    <span className="text-xs font-semibold text-stone-800 group-hover:text-red-900 leading-snug">
                      {ref.title}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-stone-400 group-hover:text-red-600 shrink-0 mt-0.5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Document Status Card */}
            <div className="p-5 rounded-2xl bg-stone-100 border border-stone-200 text-xs text-stone-600 leading-relaxed space-y-1">
              <strong className="text-stone-900 block font-mono uppercase">Document Status:</strong>
              <p>{verification.documentStatus}</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
