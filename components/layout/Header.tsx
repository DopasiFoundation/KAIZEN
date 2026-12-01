"use client";

import React, { useState } from "react";
import { Container } from "../ui/Container";
import { KaizenLogo } from "../ui/KaizenLogo";
import { Menu, X, ShieldCheck } from "lucide-react";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "The Case", href: "#the-case" },
    { label: "About", href: "#who-we-are" },
    { label: "Portfolios", href: "#portfolios" },
    { label: "Access Model", href: "#access-model" },
    { label: "Impact Charter", href: "#charter" },
    { label: "Governance", href: "#safeguards" },
    { label: "Scorecard", href: "#scorecard" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-stone-200/80 py-3 shadow-2xs">
      <Container>
        <div className="flex items-center justify-between gap-4">
          {/* Official Kaizen Brand Logo */}
          <a href="#" className="flex items-center shrink-0">
            <KaizenLogo variant="light" showSubtitle={true} showTagline={false} className="w-40 sm:w-44" />
          </a>

          {/* Clean Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs font-semibold text-stone-600 hover:text-red-700 transition-colors tracking-wide uppercase font-sans"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Pillar: Charter Status Indicator */}
          <div className="hidden sm:flex items-center gap-2 shrink-0">
            <a
              href="#charter"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-red-50 text-red-800 border border-red-200 hover:bg-red-100/70 transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-red-700" />
              Social Impact Charter
            </a>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-stone-700 hover:bg-stone-100 focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 pt-3 pb-2 border-t border-stone-200 space-y-1 animate-in fade-in duration-150">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-sm font-semibold text-stone-700 hover:bg-stone-100 rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </Container>
    </header>
  );
}
