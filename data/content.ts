export interface PortfolioItem {
  id: string;
  name: string;
  valueProposition: string;
  currentStage: string;
  isEstablished?: boolean;
}

export interface AccessStageItem {
  stage: string;
  aim: string;
  evidence: string;
}

export interface CharterCommitmentItem {
  id: string;
  title: string;
  points: string[];
}

export interface ScorecardRow {
  domain: string;
  indicator: string;
  evidence: string;
}

export interface ReferenceLink {
  title: string;
  url: string;
}

export const websiteContent = {
  header: {
    brand: "KAIZEN",
    fullEntity: "Kaizen Strategic Consultants Impex (Pvt.) Ltd.",
    documentTitle: "Corporate Profile & Social Impact Charter",
    tagline: "Bridging innovation and access to better health and a more resilient future.",
    quote: "Innovation creates its greatest value when it becomes accessible.",
    positioning:
      "A Pakistan-based, mission-driven commercial enterprise focused on expanding responsible access to innovative diagnostics, medicines and climate-resilience technologies.",
    draftNotice: "Working Draft • For Management & Board Review • October 2026",
    draftDisclaimer:
      "This document describes Kaizen’s intended mission and proposed policy commitments. The Social Impact Charter becomes effective only following formal corporate approval. Future business areas are described as strategic priorities, not existing operating capabilities.",
  },

  theCase: {
    heading: "From Breakthrough to Real-World Access",
    paragraph1:
      "New diagnostic tools, medicines and climate technologies create possibilities for healthier, safer and more resilient communities. Yet the path from innovation to practical use is often obstructed by regulatory complexity, fragmented supply chains, affordability constraints, limited technical capacity and insufficient last-mile support.",
    paragraph2:
      "Kaizen Strategic Consultants Impex (Pvt.) Ltd. (“Kaizen”) seeks to close that gap. We connect technology developers and manufacturers with market needs and local delivery realities, building commercially sustainable pathways for appropriate innovations to become available, usable and affordable.",
    promise:
      "Kaizen aims to combine disciplined commercial execution with measurable public value: products that reach priority settings, are used responsibly and remain available over time.",
    contentsList: [
      "Corporate Profile: Purpose, strategic portfolios, partners and operating model",
      "Social Impact Charter: Access commitments, integrity, governance and accountability",
      "Annex Frameworks: Proposed impact scorecard and publication-readiness checklist",
    ],
  },

  atAGlance: [
    {
      identity: "Legal Form",
      positioning: "Pakistan-incorporated private limited, for-profit company.",
    },
    {
      identity: "Current Commercial Focus",
      positioning:
        "Sole distribution arrangement for Pluslife near-point-of-care TB diagnostic technologies in Pakistan, as described by the company.",
    },
    {
      identity: "Growth Priorities",
      positioning:
        "Responsible access to medicines and therapeutics; climate resilience and sustainable technologies.",
    },
    {
      identity: "Operating Philosophy",
      positioning:
        "Responsible market access, evidence-informed selection, regulatory compliance, technical support and measurable access.",
    },
    {
      identity: "Institutional Independence",
      positioning:
        "Separate leadership, employees and financial operations from DOPASI Foundation; no current or planned direct intercompany transactions.",
    },
  ],

  whoWeAre: {
    heading: "Who We Are & Foundational Purpose",
    paragraph1:
      "Kaizen Strategic Consultants Impex (Pvt.) Ltd. is a Pakistan-based, mission-driven commercial enterprise working to accelerate access to health and climate technologies in markets where need does not always translate into availability.",
    paragraph2:
      "Our approach starts with an unmet need rather than a product catalogue. We seek commercially viable, locally appropriate solutions, support responsible market introduction and work with partners to improve availability, adoption and continuity of service. We view commercial sustainability as a means of maintaining access—not a substitute for measurable social outcomes.",
  },

  missionVisionValues: {
    mission:
      "To accelerate equitable and sustainable access to appropriate health and climate innovations by bridging global technological advances with local needs, capabilities and markets.",
    vision:
      "A future in which geography, income and market barriers do not prevent people and institutions from benefiting from innovations that improve health, safety and resilience.",
    values: [
      "Access with equity",
      "Scientific integrity",
      "Quality and safety",
      "Responsible enterprise",
      "Partnership",
      "Accountability",
    ],
  },

  whereWeWork: {
    heading: "Strategic Portfolios",
    intro:
      "Our strategy is organized around three complementary portfolios. Their current stages of development are deliberately distinguished.",
    portfolios: [
      {
        id: "diagnostics",
        name: "Diagnostic Innovation",
        valueProposition:
          "Support responsible market access for point-of-care and decentralized diagnostic platforms; training, product availability and appropriate use.",
        currentStage:
          "Established focus: Pluslife TB near-point-of-care technologies.",
        isEstablished: true,
      },
      {
        id: "medicines",
        name: "Medicines & Therapeutics",
        valueProposition:
          "Build compliant pathways that could improve availability of selected essential and innovative therapies in underserved markets.",
        currentStage:
          "Strategic expansion; product partnerships and approvals to be developed.",
        isEstablished: false,
      },
      {
        id: "climate",
        name: "Climate Resilience Technologies",
        valueProposition:
          "Identify practical technologies for climate adaptation and resilient services, including sustainable energy, cooling and occupational or facility-level solutions.",
        currentStage:
          "Strategic expansion; solutions and partnerships under exploration.",
        isEstablished: false,
      },
    ] as PortfolioItem[],
  },

  differentiation: {
    heading: "Our Strategic Disciplines",
    lead: "We aim to operate at the intersection of four disciplines: understanding unmet need; accessing promising innovation; navigating local market and regulatory realities; and measuring whether technology becomes reliably available and useful in practice. Our ambition is to build long-term partnerships rather than pursue one-off transactional sales.",
    disciplines: [
      {
        title: "Understanding Unmet Need",
        desc: "Starting with localized unmet epidemiological and clinical need rather than pushing a catalogue.",
      },
      {
        title: "Accessing Promising Innovation",
        desc: "Identifying and evaluating fit-for-purpose diagnostic, therapeutic and climate technologies globally.",
      },
      {
        title: "Navigating Regulatory Realities",
        desc: "Navigating statutory DRAP and SECP compliance, lawful importation, and distribution standards.",
      },
      {
        title: "Measuring Reliable Availability",
        desc: "Ensuring technology becomes reliably available, maintained, and clinically useful in practice.",
      },
    ],
  },

  accessModel: {
    heading: "From Innovation to Access",
    subheading: "The Six-Stage Operational Pathway",
    intro:
      "Kaizen’s proposed access model spans the following stages. The scope provided for a particular technology depends on the applicable regulatory permissions, resources and commercial agreement.",
    stages: [
      {
        stage: "Understand",
        aim: "Identify unmet needs, setting-specific requirements and relevant stakeholders.",
        evidence: "Documented need, priority populations and use case.",
      },
      {
        stage: "Assess",
        aim: "Review available evidence, product fit, quality and regulatory readiness.",
        evidence: "Product due diligence and lawful market-entry plan.",
      },
      {
        stage: "Enable",
        aim: "Develop manufacturer partnerships, market-access pathways and appropriate commercial arrangements.",
        evidence: "Authorized product availability and clear service obligations.",
      },
      {
        stage: "Deliver",
        aim: "Support compliant supply, customer training and technical service through qualified teams/partners.",
        evidence: "Facilities supplied; staff trained; service arrangements.",
      },
      {
        stage: "Sustain",
        aim: "Address continuity, affordability, maintenance and responsible use.",
        evidence: "Availability, uptime, access and support metrics.",
      },
      {
        stage: "Learn",
        aim: "Measure access indicators, listen to users and improve delivery.",
        evidence: "Documented feedback, corrective action and annual reporting.",
      },
    ] as AccessStageItem[],
  },

  partnershipAndBusiness: {
    partnerHeading: "Partnership Ecosystem",
    partnerText:
      "Kaizen seeks partnerships with technology innovators and manufacturers, licensed and qualified local service providers, health facilities, laboratories, responsible purchasers, climate technology developers, and institutions pursuing measurable access outcomes. Each relationship should have transparent commercial terms and clearly assigned regulatory and ethical responsibilities.",
    businessHeading: "Commercial Model & Public Value",
    businessModel: [
      "Kaizen is a for-profit enterprise. Depending on product scope and required approvals, income may come from authorized distribution, market-access and implementation support, technical services or associated commercial arrangements. The viability of this model should support continuity of supply, local capability and transparent service standards.",
      "A commercial model does not, on its own, establish social impact. Kaizen will assess whether its activities improve availability, affordability, appropriate use and service continuity, and will report results with clear definitions and evidence.",
    ],
  },

  invitation: {
    heading: "Partner Dialogue & Engagement",
    text: "We welcome dialogue with innovators and partners seeking to bring credible, fit-for-purpose technologies to Pakistan and, where appropriate, other underserved markets. We prioritize long-term value, practical deployment, responsible commercial conduct and measurable access.",
  },

  charter: {
    heading: "Social Impact Charter",
    purposeTitle: "Purpose & Legal Status",
    purposeAndStatus:
      "This Charter states Kaizen’s proposed mission-led standards for selecting technologies, conducting business, protecting independence and measuring impact. Once approved by the board of directors, it will guide relevant company operations, contracts and public disclosures. It does not change Kaizen’s status as a privately owned, for-profit company, nor does it imply Section 42 registration, charitable status or third-party social-enterprise certification.",
    socialPurposeTitle: "Our Social Purpose",
    socialPurpose:
      "We will pursue commercial activity that contributes to meaningful access to safe, appropriate and effective health or climate solutions, especially where structural or market barriers limit availability. We will not equate sales volume with social benefit without further evidence.",
    commitmentsHeading: "Policy Commitments",
    commitments: [
      {
        id: "access",
        title: "Access, Inclusion & Affordability",
        points: [
          "Prioritize well-defined unmet needs and assess the suitability of technologies for resource-constrained settings.",
          "Seek commercially realistic access arrangements, including transparent pricing principles and opportunities to reduce avoidable cost barriers.",
          "Monitor geographic reach and, where feasible, whether solutions become available beyond well-served urban centres.",
        ],
      },
      {
        id: "safety",
        title: "Safety, Quality & Lawful Market Entry",
        points: [
          "Market, import and distribute only within applicable legal authorizations, including relevant DRAP requirements for health products and technologies.",
          "Make only evidence-supported performance and regulatory claims; do not present research, endorsements, approvals or registrations that have not been documented.",
          "Maintain proportionate systems for complaints, quality concerns, product traceability, training, servicing and corrective action.",
        ],
      },
      {
        id: "integrity",
        title: "Scientific Integrity & Responsible Communication",
        points: [
          "Respect the independence of research institutions, investigators, ethics committees and purchasers.",
          "Disclose relevant financial interests in product evaluation, academic publication, advocacy and policy engagement according to applicable requirements.",
          "Do not interfere with independent study protocols, data analysis, interpretation or publication of results; do not use nonpublic research data without appropriate authorization.",
        ],
      },
      {
        id: "ethics",
        title: "Ethical Commercial Practice",
        points: [
          "Prohibit bribery, kickbacks, improper inducements, misleading marketing, undisclosed commissions and conflicts that undermine objective decision-making.",
          "Apply fair treatment, appropriate training and safe working practices to employees and legitimate business partners.",
          "Document material supplier and agent relationships, beneficial interests and applicable compliance responsibilities.",
        ],
      },
      {
        id: "climate",
        title: "Climate Responsibility & Responsible Sourcing",
        points: [
          "Assess whether climate technologies produce plausible and verifiable adaptation, health or environmental benefits in their intended context.",
          "Consider lifecycle impacts, energy use, waste management, serviceability and responsible disposal when selecting and supplying products.",
          "Avoid unsupported environmental claims or claims of carbon savings without an appropriate assessment method.",
        ],
      },
      {
        id: "transparency",
        title: "Transparency, Privacy & Accountability",
        points: [
          "Maintain accurate corporate records, ownership declarations, contracts and financial documentation.",
          "Handle personal, health and institutional data lawfully and proportionately, using explicit permissions and appropriate safeguards.",
          "Publish a concise annual Access & Impact Update following the adoption and implementation timetable set out below.",
        ],
      },
    ] as CharterCommitmentItem[],
  },

  independenceAndSafeguards: {
    heading: "Institutional Independence & Conflict-of-Interest Safeguards",
    context:
      "Kaizen recognizes that one of its shareholders is also the CEO of DOPASI Foundation, a legally separate Section 42 nonprofit engaged in public health research and implementation. Transparency and separation are essential to maintaining public trust in both entities.",
    ownershipTitle: "Statutory Ownership Disclosure",
    ownershipDisclosure:
      "Kinz-ul-Eman, Chief Executive Officer of DOPASI Foundation, holds a 50% ownership interest in Kaizen. Her involvement in Kaizen is as a shareholder; the company operates through its own CEO, employees and management arrangements.",
    safeguardsIntro:
      "Kaizen proposes the following safeguards for board approval and formalization through implementing procedures:",
    safeguards: [
      "No direct DOPASI–Kaizen sales, purchases, invoicing, payments or other intercompany financial transactions; none have occurred to date and none are intended under the current policy.",
      "DOPASI procures applicable Pluslife products directly from the manufacturer, independently of Kaizen. Any contractual right of Kaizen to commissions, rebates, credits or other indirect benefits associated with such purchases must be identified and independently assessed before the no-benefit position is represented publicly.",
      "Separate personnel, records, bank accounts, commercial decision-making and communications; no subsidized access to DOPASI staff, donor resources, confidential information or research assets.",
      "The shareholder serving as DOPASI CEO will disclose the interest and refrain from DOPASI decisions where her financial interest could reasonably affect procurement, product selection, study oversight or contractual decisions.",
      "Kaizen will not present DOPASI research as its own work, make unsupported claims of independent endorsement, or seek privileged access to findings that are not properly available to others.",
      "Any future potential exception to the non-transaction policy requires external legal review and documented, independent governance approval before consideration; no such exception is contemplated by this Charter.",
    ],
  },

  governanceAndOversight: {
    heading: "Governance, Implementation & Oversight",
    oversight: {
      title: "Board & Operational Oversight",
      paragraph1:
        "The Kaizen board of directors will be responsible for adopting this Charter, setting the appropriate risk tolerance and reviewing material deviations. The separate Kaizen CEO and management team will be responsible for operational implementation, regulatory compliance and accurate monitoring of performance.",
      paragraph2:
        "Management should maintain a simple Conflict Register and Product Compliance Register, with at least annual declarations from directors and relevant senior personnel. A designated responsible officer should coordinate complaints and concerns, maintain an escalation log and report material issues to the board.",
    },
    reporting: {
      title: "Impact Measurement & Reporting",
      paragraph1:
        "Within 90 days of adoption, management should establish a baseline for the indicators in Annex A, confirm available data sources and propose realistic annual targets for board approval. Targets should not be published until validated; missing data should be stated rather than estimated.",
      paragraph2:
        "Within 12 months after adoption, Kaizen should produce its first annual Access & Impact Update showing commercial reach, distribution quality, access and affordability efforts, training, integrity issues and climate metrics where relevant. Outcomes must be distinguished from inputs and outputs, and medical or climate impact must not be attributed to Kaizen without a credible methodology.",
    },
    amendments: {
      title: "Review & Amendments",
      text: "This Charter should be reviewed at least annually, and earlier where a material change occurs in ownership, leadership, product categories, regulation, intercompany relationships or risk exposure. Amendments require a documented decision of Kaizen’s board of directors.",
    },
    adoption: {
      title: "Adoption & Governance Formalization",
      note: "The provisions above are proposed commitments. They become Kaizen policy only on documented approval by its authorized governing body.",
      items: [
        { label: "Board Resolution Reference", value: "Pending formal resolution" },
        { label: "Effective Date", value: "Upon board approval" },
        { label: "Approved By", value: "Board of Directors" },
        { label: "Next Scheduled Review", value: "Annual review" },
        { label: "Version Owner", value: "Kaizen CEO / designated compliance officer" },
      ],
    },
  },

  scorecard: {
    heading: "Access & Impact Scorecard",
    subtitle: "Measure What Changes Because Access Improves",
    note: "The following indicators are a starting framework, not statements of current performance. All baselines, targets and methods should be validated by Kaizen’s management before external use.",
    table: [
      {
        domain: "Reach",
        indicator:
          "Number of facilities or other customers receiving an authorized technology; underserved locations served.",
        evidence:
          "Invoices/delivery logs; geographical classification; report unique units.",
      },
      {
        domain: "Affordability",
        indicator:
          "Price trend and documented access-pricing arrangements for eligible markets.",
        evidence:
          "Price lists and approved price-support terms; avoid unsupported affordability assertions.",
      },
      {
        domain: "Availability",
        indicator:
          "Stockout days, fulfilment time, and fulfilment rate for active product lines.",
        evidence: "Order and inventory systems; define reporting period.",
      },
      {
        domain: "Service Quality",
        indicator:
          "Equipment service response time; proportion operational where reliable data exist.",
        evidence: "Qualified service records, maintenance logs.",
      },
      {
        domain: "Capacity",
        indicator:
          "Number of end users trained and competence-assessment completion.",
        evidence: "Training rosters; deduplicate repeat trainees.",
      },
      {
        domain: "Product Integrity",
        indicator:
          "Regulatory authorization status; substantiated quality or safety issues and actions.",
        evidence:
          "Product compliance register; report responsibly and confidentially.",
      },
      {
        domain: "Scientific Integrity",
        indicator:
          "Declarations filed; material conflicts escalated/resolved; no misleading performance claims.",
        evidence:
          "Conflict register, publication declarations, issue log.",
      },
      {
        domain: "Climate Portfolio",
        indicator:
          "Where applicable: independently supportable energy, cooling, exposure or resilience measures.",
        evidence:
          "Only report outcome claims when a valid method and baseline exist.",
      },
    ] as ScorecardRow[],
    reportingGuardrails:
      "Report scope, period, definitions, exclusions and data gaps. Distinguish product availability from patient-level impact. Do not imply WHO endorsement, regulatory approval or exclusive rights beyond documented manufacturer and regulatory permissions. For climate outcomes, distinguish modeled benefits from measured changes.",
  },

  verification: {
    heading: "Publication & Governance Verification",
    subtitle: "Verification Before External Release",
    checklist: [
      "Confirm official registered corporate name, shareholding and legal identity against SECP records.",
      "Confirm Kaizen’s Pluslife distribution territory, product scope, exclusivity term and manufacturer-direct policies.",
      "Confirm product-specific DRAP authorizations and legally permitted scope of importing, distributing, and servicing.",
      "Confirm board approval of the mission statement, Charter, conflict protocol and responsibility assignments.",
      "Validate public ownership statement and formal disclosure made to DOPASI’s disinterested governing body.",
      "Check language distinguishing existing diagnostics activity from planned medicines and climate portfolios.",
      "Set first KPI baselines and realistic targets without fabricating volumes, prices, beneficiaries or health outcomes.",
      "Approve communications rules governing study results, use of partner names, logos, research data and endorsements.",
    ],
    referencePoints: [
      {
        title: "SECP, Section 42 companies (distinction from for-profit entities)",
        url: "https://www.secp.gov.pk/licensing/section-42-companies/",
      },
      {
        title: "SECP, Companies Act 2017 (corporate governance and disclosures)",
        url: "https://www.secp.gov.pk/document/the-companies-act-2017-updated-18-aug-2022/",
      },
      {
        title: "DRAP, medical-device establishment licensing",
        url: "https://www.dra.gov.pk/therapeutic-goods/licensing-and-inspections/medical-devices-establishment-licenses/",
      },
      {
        title: "DRAP, drug-registration application types",
        url: "https://www.dra.gov.pk/therapeutic-goods/drugs/application-types/",
      },
      {
        title: "WHO, access to medicines and health products",
        url: "https://www.who.int/our-work/access-to-medicines-and-health-products",
      },
      {
        title: "WHO, guidance for climate-resilient health care facilities",
        url: "https://www.who.int/publications/i/item/9789240012226",
      },
    ] as ReferenceLink[],
    documentStatus:
      "Strategic and governance working draft. Not legal advice, proof of regulatory authorization, certification as a social enterprise or evidence of achieved social outcomes. Formal adoption and legal/regulatory review are recommended before publication.",
  },
};

export const pdfContent = websiteContent;
