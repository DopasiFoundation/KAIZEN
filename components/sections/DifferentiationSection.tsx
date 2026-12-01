import React from "react";
import { Container } from "../ui/Container";
import { SectionHeader } from "../ui/SectionHeader";
import { websiteContent } from "@/data/content";
import { DisciplinesVennGraphic } from "../svgs/DisciplinesVennGraphic";
import { Crosshair, Lightbulb, Scale, LineChart } from "lucide-react";

export function DifferentiationSection() {
  const { differentiation } = websiteContent;

  const icons = [
    <Crosshair key="1" className="w-5 h-5 text-red-600" />,
    <Lightbulb key="2" className="w-5 h-5 text-red-600" />,
    <Scale key="3" className="w-5 h-5 text-stone-600" />,
    <LineChart key="4" className="w-5 h-5 text-red-600" />,
  ];

  return (
    <section id="differentiation" className="py-16 bg-white border-b border-stone-200">
      <Container>
        <SectionHeader
          eyebrow="Strategic Advantage"
          title={differentiation.heading}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Text & 4 Discipline Cards */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-6 rounded-2xl bg-stone-50 border border-stone-200/90 shadow-2xs">
              <p className="text-base sm:text-lg text-stone-800 font-medium leading-relaxed">
                &ldquo;{differentiation.lead}&rdquo;
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {differentiation.disciplines.map((d, idx) => (
                <div
                  key={d.title}
                  className="p-5 rounded-xl bg-white border border-stone-200 shadow-2xs space-y-2 hover:border-red-300 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-stone-50 border border-stone-200 flex items-center justify-center shrink-0">
                      {icons[idx]}
                    </div>
                    <h4 className="text-sm font-bold text-stone-900 font-display">
                      {d.title}
                    </h4>
                  </div>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    {d.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Custom Intersection Venn SVG */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full p-4 sm:p-6 rounded-2xl bg-stone-50/80 border border-stone-200 shadow-sm flex items-center justify-center">
              <DisciplinesVennGraphic className="w-full max-w-[500px] h-auto drop-shadow-xs" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
