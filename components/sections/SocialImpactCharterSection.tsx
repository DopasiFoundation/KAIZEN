"use client";

import React, { useState } from "react";
import { Container } from "../ui/Container";
import { SectionHeader } from "../ui/SectionHeader";
import { websiteContent } from "@/data/content";
import {
  Heart,
  Scale,
  ShieldCheck,
  Lock,
  Leaf,
  FileText,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

export function SocialImpactCharterSection() {
  const { charter } = websiteContent;
  const [activeCommitment, setActiveCommitment] = useState<string>("access");

  const icons: Record<string, React.ReactNode> = {
    access: <Heart className="w-5 h-5 text-red-600" />,
    safety: <Scale className="w-5 h-5 text-red-600" />,
    integrity: <ShieldCheck className="w-5 h-5 text-stone-600" />,
    ethics: <Lock className="w-5 h-5 text-amber-600" />,
    climate: <Leaf className="w-5 h-5 text-red-600" />,
    transparency: <FileText className="w-5 h-5 text-stone-700" />,
  };

  const currentCommit =
    charter.commitments.find((c) => c.id === activeCommitment) ||
    charter.commitments[0];

  return (
    <section id="charter" className="py-16 bg-stone-50 border-b border-stone-200">
      <Container>
        <SectionHeader
          eyebrow="Mission-Led Standards"
          title={charter.heading}
        />

        {/* Two-Column Balanced Layout Filling Full Container Width */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column (7 cols): Interactive Policy Commitments Explorer */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-bold text-stone-900 font-display">
                {charter.commitmentsHeading}
              </h3>
              <span className="text-xs font-semibold text-stone-500 font-mono">
                Select commitment tab
              </span>
            </div>

            {/* Commitment Tabs */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {charter.commitments.map((c) => {
                const isSelected = c.id === activeCommitment;
                return (
                  <button
                    key={c.id}
                    onClick={() => setActiveCommitment(c.id)}
                    className={`p-3 rounded-xl border text-left transition-all duration-150 flex flex-col justify-between ${isSelected
                      ? "bg-stone-900 text-white border-stone-900 shadow-sm ring-2 ring-red-500/40"
                      : "bg-white text-stone-700 border-stone-200 hover:bg-stone-100"
                      }`}
                  >
                    <span className="mb-2">
                      {icons[c.id]}
                    </span>
                    <span className="text-xs font-bold truncate">
                      {c.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Commitment Details */}
            <div className="p-6 sm:p-8 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-4">
              <div className="flex items-center gap-3 pb-4 border-b border-stone-200">
                <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-200 flex items-center justify-center shrink-0">
                  {icons[currentCommit.id]}
                </div>
                <div>
                  <span className="text-xs font-bold text-red-800 uppercase tracking-wider font-mono block">
                    Policy Commitment
                  </span>
                  <h4 className="text-xl sm:text-2xl font-bold text-stone-900 font-display">
                    {currentCommit.title}
                  </h4>
                </div>
              </div>

              {/* Bullet Points */}
              <div className="space-y-3 pt-2">
                {currentCommit.points.map((pt, i) => (
                  <div
                    key={i}
                    className="p-3.5 rounded-xl bg-stone-50 border border-stone-200/80 text-sm sm:text-base text-stone-800 flex items-start gap-3 leading-relaxed shadow-2xs"
                  >
                    <CheckCircle2 className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column (5 cols): Purpose, Social Purpose & Legal Demarcation */}
          <div className="lg:col-span-5 space-y-6">
            {/* Purpose & Legal Status */}
            <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-xs space-y-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-red-700" />
                <span className="text-xs font-bold uppercase tracking-wider text-red-900 font-mono">
                  {charter.purposeTitle}
                </span>
              </div>
              <p className="text-sm text-stone-700 leading-relaxed font-medium">
                {charter.purposeAndStatus}
              </p>
            </div>

            {/* Social Purpose */}
            <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-xs space-y-3">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-red-700" />
                <span className="text-xs font-bold uppercase tracking-wider text-red-900 font-mono">
                  {charter.socialPurposeTitle}
                </span>
              </div>
              <p className="text-sm text-stone-700 leading-relaxed font-medium">
                {charter.socialPurpose}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
