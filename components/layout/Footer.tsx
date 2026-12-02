import React from "react";
import { Container } from "../ui/Container";
import { KaizenLogo } from "../ui/KaizenLogo";
import { websiteContent } from "@/data/content";
import { ExternalLink } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-stone-950 text-stone-300 pt-12 pb-10 border-t border-stone-800">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-stone-800 text-sm">
          {/* Brand info */}
          <div className="space-y-4 lg:col-span-2">
            <KaizenLogo variant="dark" showSubtitle={true} showTagline={true} className="w-52" />
            <p className="text-sm text-stone-400 max-w-lg leading-relaxed pt-1">
              {websiteContent.header.tagline}
            </p>
            <p className="text-xs italic text-red-400">
              &ldquo;{websiteContent.header.quote}&rdquo;
            </p>
          </div>

          {/* Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
              Key Sections
            </h4>
            <ul className="space-y-1.5 text-xs text-stone-400">
              <li><a href="#the-case" className="hover:text-red-400 transition-colors">The Case for Kaizen</a></li>
              <li><a href="#who-we-are" className="hover:text-red-400 transition-colors">Who We Are</a></li>
              <li><a href="#portfolios" className="hover:text-red-400 transition-colors">Strategic Portfolios</a></li>
              <li><a href="#differentiation" className="hover:text-red-400 transition-colors">Our Disciplines</a></li>
              <li><a href="#access-model" className="hover:text-red-400 transition-colors">Access Pathway</a></li>
              <li><a href="#charter" className="hover:text-red-400 transition-colors">Social Impact Charter</a></li>
              <li><a href="#safeguards" className="hover:text-red-400 transition-colors">Governance & Safeguards</a></li>
              <li><a href="#scorecard" className="hover:text-red-400 transition-colors">Impact Scorecard</a></li>
              <li><a href="#verification" className="hover:text-red-400 transition-colors">Verification Readiness</a></li>
            </ul>
          </div>

          {/* Reference points */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
              Sector References
            </h4>
            <ul className="space-y-1.5 text-xs text-stone-400">
              {websiteContent.verification.referencePoints.map((ref, idx) => (
                <li key={idx}>
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-red-400 inline-flex items-center gap-1 transition-colors"
                  >
                    <span className="line-clamp-1">{ref.title}</span>
                    <ExternalLink className="w-3 h-3 text-stone-500 shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Document Status */}
        <div className="pt-6 space-y-3 text-xs text-stone-400 leading-relaxed">
          {/* <p>
            <strong className="text-stone-300">Document Status: </strong>
            {websiteContent.verification.documentStatus}
          </p> */}
          {/* border-t border-stone-900  */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between text-stone-500 pt-3 gap-2 font-mono text-[11px]">
            <span>{websiteContent.header.fullEntity}</span>
            <span>Version 1.0 • October 2026</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
