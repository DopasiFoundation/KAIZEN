# Kaizen Strategic Consultants Impex (Pvt.) Ltd.
## Corporate Profile & Social Impact Charter Web Platform

A modern, highly professional, static website built with **Next.js 14**, **React 18**, **TypeScript**, and **Tailwind CSS**.

### Key Architecture & Principles
1. **Reusable Codebase**: Shared UI primitives (`Container`, `SectionHeader`, `Badge`, `Button`, `Card`) located in `components/ui/`.
2. **Modular Section Architecture**: Dedicated, self-contained components in `components/sections/` matching every section and annex of the official document:
   - `HeroSection.tsx` - Executive positioning, commercial focus, and strategic callouts
   - `TheCaseSection.tsx` - The 5 access obstructions & the Kaizen Promise
   - `CorporateOverviewSection.tsx` - Purpose, Mission, Vision, 6 Core Values & At-a-Glance table
   - `PortfoliosSection.tsx` - Three portfolios with distinct development status (Established Focus: Pluslife TB POC vs. Strategic Expansions)
   - `AccessModelSection.tsx` - The 6-Stage Access Pathway (Understand, Assess, Enable, Deliver, Sustain, Learn)
   - `WhatMakesUsDifferentSection.tsx` - Operating at the intersection of 4 disciplines & partnership coalition
   - `SocialImpactCharterSection.tsx` - Part II: Clauses 9 to 11.6 (Affordability, DRAP statutory entry, scientific independence, anti-bribery, climate, privacy)
   - `GovernanceSafeguardsSection.tsx` - Section 12: Ownership disclosure, 6 structural safeguards (DOPASI Foundation separation), registers & escalation
   - `ScorecardSection.tsx` - Annex A: Proposed 8-domain Access & Impact Scorecard & reporting guardrails
   - `VerificationSection.tsx` - Annex B: Pre-release verification checklist & regulatory references (SECP, DRAP, WHO)
   - `ConsultantInquirySection.tsx` & `ContactModal.tsx` - Section 8: Partner dialogue & technology evaluation inquiry
3. **Clean & Professional Consultant Theme**: Deep navy, warm ivory/slate, precision teal accents, clear data cards, compliant disclosures, and zero unnecessary code bloat.

### Development & Build Commands
```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build static production export (outputs to /out directory)
npm run build
```
