import React from "react";
import { Container } from "../ui/Container";
import { websiteContent } from "@/data/content";
import { Users, Briefcase, CheckCircle2, ShieldCheck, Handshake } from "lucide-react";

export function PartnershipAndBusinessSection() {
  const { partnershipAndBusiness } = websiteContent;

  const partnerTypes = [
    "Technology innovators and manufacturers",
    "Licensed and qualified local service providers",
    "Health facilities and clinical laboratories",
    "Responsible purchasers and public programs",
    "Climate technology developers",
    "Institutions pursuing measurable access outcomes",
  ];

  return (
    <section id="partnership" className="py-16 bg-stone-50 border-b border-stone-200">
      <Container>
        {/* Balanced Two-Column Layout Filling Full Screen Width */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column (6 cols): Partnership Ecosystem */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-red-700" />
              <h3 className="text-2xl font-bold text-stone-900 font-display">
                {partnershipAndBusiness.partnerHeading}
              </h3>
            </div>

            <div className="p-6 sm:p-7 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-5">
              <p className="text-base text-stone-700 leading-relaxed font-medium">
                {partnershipAndBusiness.partnerText}
              </p>

              {/* Partner Badges Grid */}
              <div className="space-y-2 pt-2 border-t border-stone-100">
                <span className="text-xs font-bold text-stone-500 uppercase tracking-wider font-mono block">
                  Target Partner Coalitions:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {partnerTypes.map((pt) => (
                    <div
                      key={pt}
                      className="p-3 rounded-xl bg-stone-50 border border-stone-200/80 text-xs font-semibold text-stone-800 flex items-start gap-2 shadow-2xs"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-red-600 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (6 cols): Sustainable Commercial Model */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-red-700" />
              <h3 className="text-2xl font-bold text-stone-900 font-display">
                {partnershipAndBusiness.businessHeading}
              </h3>
            </div>

            <div className="space-y-4">
              <div className="p-6 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-red-800 font-mono block">
                  Business Model
                </span>
                <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
                  {partnershipAndBusiness.businessModel[0]}
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-stone-500 font-mono block">
                  Public Value & Measurable Access
                </span>
                <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
                  {partnershipAndBusiness.businessModel[1]}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
