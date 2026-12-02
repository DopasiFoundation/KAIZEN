"use client";

import React from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { TheCaseSection } from "@/components/sections/TheCaseSection";
import { CorporateIdentitySection } from "@/components/sections/CorporateIdentitySection";
import { PortfoliosSection } from "@/components/sections/PortfoliosSection";
import { DifferentiationSection } from "@/components/sections/DifferentiationSection";
import { AccessModelSection } from "@/components/sections/AccessModelSection";
import { PartnershipAndBusinessSection } from "@/components/sections/PartnershipAndBusinessSection";
import { SocialImpactCharterSection } from "@/components/sections/SocialImpactCharterSection";
import { GovernanceSafeguardsSection } from "@/components/sections/GovernanceSafeguardsSection";
import { ScorecardSection } from "@/components/sections/ScorecardSection";
import { VerificationSection } from "@/components/sections/VerificationSection";
import { UnderDevelopmentView } from "@/components/sections/UnderDevelopmentView";
import { SITE_MODE } from "@/config/site";

export default function Home() {
  if (SITE_MODE === "development") {
    return <UnderDevelopmentView />;
  }

  return (
    <div className="flex min-h-screen flex-col bg-white">
      {/* Clean, Clutter-Free Header */}
      <Header />

      <main className="flex-1">
        {/* Executive Hero with Bespoke SVG */}
        <HeroSection />

        {/* The Case for Kaizen: Breakthrough to Real-World Access */}
        <TheCaseSection />

        {/* Who We Are, Purpose, At a Glance, Mission, Vision & Values */}
        <CorporateIdentitySection />

        {/* Strategic Portfolios */}
        <PortfoliosSection />

        {/* Strategic Advantage & Disciplines with Venn SVG */}
        <DifferentiationSection />

        {/* From Innovation to Access with 6-Stage Flowchart SVG & Stepper */}
        <AccessModelSection />

        {/* Partnership Ecosystem & Commercial Sustainability */}
        <PartnershipAndBusinessSection />

        {/* Social Impact Charter & Commitments */}
        <SocialImpactCharterSection />

        {/* Governance, Institutional Independence & Safeguards with Firewall SVG */}
        <GovernanceSafeguardsSection />

        {/* Access & Impact Scorecard */}
        <ScorecardSection />

        {/* Publication Readiness & Regulatory Reference Points */}
        <VerificationSection />
      </main>

      {/* Corporate Footer */}
      <Footer />
    </div>
  );
}
