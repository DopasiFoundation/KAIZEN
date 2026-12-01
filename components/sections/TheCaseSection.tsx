import React from "react";
import { Container } from "../ui/Container";
import { SectionHeader } from "../ui/SectionHeader";
import { websiteContent } from "@/data/content";
import { CheckCircle2, ArrowRight } from "lucide-react";

export function TheCaseSection() {
  const { theCase } = websiteContent;

  return (
    <section id="the-case" className="py-16 bg-white border-b border-stone-200">
      <Container>
        <SectionHeader
          eyebrow="The Case for Kaizen"
          title={theCase.heading}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Case Paragraphs */}
          <div className="lg:col-span-7 space-y-5 text-base sm:text-lg text-stone-700 leading-relaxed">
            <div className="p-6 rounded-2xl bg-stone-50 border border-stone-200/90 shadow-2xs">
              <p>{theCase.paragraph1}</p>
            </div>
            <div className="p-6 rounded-2xl bg-red-50/50 border border-red-200/80 shadow-2xs">
              <p className="text-stone-800 font-medium">{theCase.paragraph2}</p>
            </div>
          </div>

          {/* The Promise & Document Scope */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl bg-stone-900 text-white shadow-md space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-red-300 block font-mono">
                The Kaizen Promise
              </span>
              <p className="text-base text-stone-100 font-medium leading-relaxed">
                {theCase.promise}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-stone-50 border border-stone-200 space-y-3">
              <h4 className="text-xs font-bold text-stone-500 uppercase tracking-wider font-mono">
                Scope & Key Portfolios
              </h4>
              <div className="space-y-2.5">
                {theCase.contentsList.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-white border border-stone-200/80 text-xs sm:text-sm font-semibold text-stone-800 flex items-start gap-2.5 shadow-2xs"
                  >
                    <CheckCircle2 className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
