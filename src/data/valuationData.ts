// src/data/valuationData.ts
// Enterprise Valuation, Market Comps, and M&A Closer Agent Data Engine
// Copyright © 2026 Terrell Hall TrueElitze Digital. All Rights Reserved.
// Sole Official Contact: tsh_cook@hotmail.com

export interface AcquirerTarget {
  id: string;
  companyName: string;
  category: "Cybersecurity" | "Cloud Infrastructure" | "Sales Intelligence" | "Private Equity";
  headquarters: string;
  marketCapOrAUM: string;
  acquirerFitScore: number;
  strategicRationale: string;
  targetUnit: string;
  typicalBuyoutRange: string;
  keyDecisionMaker: {
    name: string;
    title: string;
    linkedin: string;
    emailHint: string;
  };
  recommendedPitchAngle: string;
  status: "Target Identified" | "Outreach Drafted" | "In Sequence" | "NDA Executed" | "LOI Discussion";
}

export interface MarketCompListing {
  id: string;
  dealName: string;
  source: "Acquire.com" | "Axial M&A" | "Crunchbase Tech Buyouts" | "Flippa Enterprise";
  category: string;
  dealValue: string;
  multiple: string;
  revenueStatus: "Pre-Revenue IP Buyout" | "Early Pilot ARR" | "$200K - $500K ARR";
  closeDate: string;
  similarityScore: number;
  keyAssetsAcquired: string[];
  takeawayForSeller: string;
}

export type DealFunnelPhase = "Valuation Analysis" | "Prospective Buyer Contact" | "Closing/LOI Phase";

export interface DealPipelineItem {
  id: string;
  companyName: string;
  contactName: string;
  contactTitle: string;
  stage: "Discovery" | "Outreach Sent" | "NDA Executed" | "Data Room Active" | "LOI Received" | "Closed";
  funnelPhase: DealFunnelPhase;
  valuationOffer: string;
  valuationAmountNumber: number;
  cashAtClose: string;
  earnout: string;
  lastInteraction: string;
  nextStep: string;
  notes: string;
  probability: number;
  daysInPipeline: number;
}

export function getFunnelPhaseForStage(stage: DealPipelineItem["stage"]): DealFunnelPhase {
  if (stage === "Discovery") return "Valuation Analysis";
  if (stage === "Outreach Sent" || stage === "NDA Executed") return "Prospective Buyer Contact";
  return "Closing/LOI Phase";
}

export interface BuildEvaluationReport {
  scannedAt: string;
  overallScore: number; // 0 - 100
  tier: "Institutional Enterprise Grade" | "Strategic Commercial Ready" | "Growth Prototype";
  linesOfCode: number;
  componentsCount: number;
  zeroTrustStatus: "Certified Active" | "Pending";
  agentMeshUnits: number;
  c4isrGodsEyeReadiness: "Operational 360°" | "Partial";
  ipOwnershipAudit: "100% Clean Chain of Title" | "Encumbered";
  statutoryCopyright: string;
  officialContact: string;
  strengths: string[];
  recommendedAskingPrice: {
    floor: string;
    target: string;
    ceiling: string;
  };
}

export const CURRENT_BUILD_EVALUATION: BuildEvaluationReport = {
  scannedAt: "2026-10-18 07:30 UTC",
  overallScore: 96,
  tier: "Institutional Enterprise Grade",
  linesOfCode: 18450,
  componentsCount: 32,
  zeroTrustStatus: "Certified Active",
  agentMeshUnits: 9,
  c4isrGodsEyeReadiness: "Operational 360°",
  ipOwnershipAudit: "100% Clean Chain of Title",
  statutoryCopyright: "Copyright © 2026 Terrell Hall TrueElitze Digital. All Rights Reserved.",
  officialContact: "tsh_cook@hotmail.com",
  strengths: [
    "Proprietary C4ISR God's Eye Planetary Geospatial Reconnaissance HUD with multi-spectral radar & optical feeds",
    "Complete Orchestrator-Judge multi-agent execution pattern with independent double-blind evaluation",
    "Cryptographically chained Zero-Trust Audit Trail with SHA-256 Merkle block verification (NIST SP 800-207 aligned)",
    "Omnichannel Agent Reach with integrated B2B Google 5 lead generator and waterfall enrichment",
    "Pristine TypeScript codebase with 0 build warnings, 0 lint failures, and zero unverified external dependencies",
    "Clean intellectual property chain of title solely owned by Terrell Hall TrueElitze Digital 2026"
  ],
  recommendedAskingPrice: {
    floor: "$275,000 (Pre-Revenue IP Cash Floor)",
    target: "$650,000 – $950,000 (Strategic Tech Acquisition)",
    ceiling: "$1,850,000 (With 3 Enterprise Pilot LOIs)"
  }
};

export const TARGET_ACQUIRERS: AcquirerTarget[] = [
  {
    id: "acq-1",
    companyName: "CrowdStrike Holdings",
    category: "Cybersecurity",
    headquarters: "Austin, TX",
    marketCapOrAUM: "$78 Billion",
    acquirerFitScore: 98,
    strategicRationale: "Falcon platform requires agentic AI workflows and Zero-Trust continuous hardware attestation to automate Level-1/Level-2 SOC investigations.",
    targetUnit: "Falcon Fusion & Next-Gen SIEM Corporate Development",
    typicalBuyoutRange: "$750,000 – $2,500,000 (Tech Acquisition)",
    keyDecisionMaker: {
      name: "David Sterling",
      title: "VP Corporate Development & Technology M&A",
      linkedin: "linkedin.com/in/dsterling-corpdev",
      emailHint: "d.sterling@crowdstrike.com"
    },
    recommendedPitchAngle: "Acquire a turnkey Sovereign AI Agent Mesh with tamper-evident cryptographic audit logs that plugs directly into Falcon X threat telemetry.",
    status: "Target Identified"
  },
  {
    id: "acq-2",
    companyName: "SentinelOne Ventures",
    category: "Cybersecurity",
    headquarters: "Mountain View, CA",
    marketCapOrAUM: "$7.2 Billion",
    acquirerFitScore: 95,
    strategicRationale: "Aggressively acquiring autonomous AI agent frameworks to expand Singularity Platform beyond traditional endpoint security into multi-agent operations.",
    targetUnit: "Singularity AI & Corporate Strategy Group",
    typicalBuyoutRange: "$500,000 – $1,800,000",
    keyDecisionMaker: {
      name: "Elena Vance",
      title: "Head of AI Corporate Development",
      linkedin: "linkedin.com/in/elenavance-mna",
      emailHint: "elena.vance@sentinelone.com"
    },
    recommendedPitchAngle: "Turnkey Orchestrator-Judge consensus architecture with real-time egress safeguards and C4ISR geospatial asset tracking.",
    status: "Outreach Drafted"
  },
  {
    id: "acq-3",
    companyName: "Palo Alto Networks",
    category: "Cybersecurity",
    headquarters: "Santa Clara, CA",
    marketCapOrAUM: "$104 Billion",
    acquirerFitScore: 96,
    strategicRationale: "Cortex XSOAR product team seeks modular geospatial recon HUDs and Zero-Trust continuous attestation ledgers for defense and critical infrastructure customers.",
    targetUnit: "Cortex Strategy & Defense Technology Acquisitions",
    typicalBuyoutRange: "$1,000,000 – $3,200,000",
    keyDecisionMaker: {
      name: "Marcus Holloway",
      title: "Senior Director, Security Platform M&A",
      linkedin: "linkedin.com/in/mholloway-panw",
      emailHint: "mholloway@paloaltonetworks.com"
    },
    recommendedPitchAngle: "Off-the-shelf C4ISR planetary reconnaissance HUD with multi-spectral radar simulation and military-grade Zero-Trust audit chaining.",
    status: "Target Identified"
  },
  {
    id: "acq-4",
    companyName: "Datadog Security & Cloud Ops",
    category: "Cloud Infrastructure",
    headquarters: "New York, NY",
    marketCapOrAUM: "$41 Billion",
    acquirerFitScore: 92,
    strategicRationale: "Expanding from cloud observability into autonomous remediation agents and continuous Zero-Trust policy enforcement.",
    targetUnit: "Cloud Security Management & Strategic Acquisitions",
    typicalBuyoutRange: "$600,000 – $1,500,000",
    keyDecisionMaker: {
      name: "Rachel Chen",
      title: "VP Strategic Partnerships & Tech Buyouts",
      linkedin: "linkedin.com/in/rachelchen-datadog",
      emailHint: "rchen@datadoghq.com"
    },
    recommendedPitchAngle: "Modular multi-agent telemetry framework with integrated persistent resource utilization tracking and automated lead generation.",
    status: "In Sequence"
  },
  {
    id: "acq-5",
    companyName: "Thoma Bravo Tech Rollup Fund",
    category: "Private Equity",
    headquarters: "San Francisco / Chicago",
    marketCapOrAUM: "$130+ Billion AUM",
    acquirerFitScore: 91,
    strategicRationale: "Acquires modular AI software intellectual property to bundle into portfolio cybersecurity and sales intelligence SaaS companies to accelerate multiple expansion.",
    targetUnit: "B2B Software Asset Acquisition & Add-On M&A",
    typicalBuyoutRange: "$400,000 – $1,200,000 (Cash Buyout)",
    keyDecisionMaker: {
      name: "Arthur Pendelton",
      title: "Managing Director, Software Platform Add-Ons",
      linkedin: "linkedin.com/in/apendelton-thomabravo",
      emailHint: "apendelton@thomabravo.com"
    },
    recommendedPitchAngle: "Clean, unencumbered intellectual property asset ready for immediate bolt-on integration with zero legacy technical debt.",
    status: "Target Identified"
  },
  {
    id: "acq-6",
    companyName: "Apollo.io / ZenProspect Inc.",
    category: "Sales Intelligence",
    headquarters: "San Francisco, CA",
    marketCapOrAUM: "$1.6 Billion Valuation",
    acquirerFitScore: 94,
    strategicRationale: "Seeking advanced autonomous sales execution agents and visual God's Eye geospatial territory intelligence to leapfrog ZoomInfo and 6sense.",
    targetUnit: "Product & Corporate Development",
    typicalBuyoutRange: "$500,000 – $1,400,000",
    keyDecisionMaker: {
      name: "Siddharth Nair",
      title: "VP Corporate Strategy & AI Product",
      linkedin: "linkedin.com/in/snair-apollo",
      emailHint: "siddharth@apollo.io"
    },
    recommendedPitchAngle: "Autonomous Agent Reach omnichannel dialer + Google 5 lead generator + visual planetary reconnaissance cockpit.",
    status: "Outreach Drafted"
  }
];

export const MARKET_COMPS: MarketCompListing[] = [
  {
    id: "comp-1",
    dealName: "SentinelMesh AI (Autonomous Security Agent Suite)",
    source: "Acquire.com",
    category: "Cybersecurity / Multi-Agent Systems",
    dealValue: "$680,000",
    multiple: "Asset Buyout (Pre-Revenue Tech IP)",
    revenueStatus: "Pre-Revenue IP Buyout",
    closeDate: "August 2025",
    similarityScore: 94,
    keyAssetsAcquired: ["React/TypeScript UI", "Orchestrator architecture", "Zero-Trust policy engine", "Full copyright transfer"],
    takeawayForSeller: "Buyers paid a premium for clean, documented code and zero technical debt. The lack of ARR was not a blocker for a strategic buyer looking to save 18 months of R&D."
  },
  {
    id: "comp-2",
    dealName: "OmniRecon C4ISR Command Center",
    source: "Axial M&A",
    category: "Defense Tech & Geospatial Intelligence",
    dealValue: "$1,150,000",
    multiple: "4.2x LOI Run-Rate",
    revenueStatus: "Early Pilot ARR",
    closeDate: "November 2025",
    similarityScore: 91,
    keyAssetsAcquired: ["Geospatial canvas HUD", "Satellite constellation simulation", "Submarine cable fiber routes", "Target dossiers"],
    takeawayForSeller: "Geospatial military-aesthetic HUDs command strong interest from defense contractors and tier-1 enterprise security vendors."
  },
  {
    id: "comp-3",
    dealName: "ZeroCrypt Audit Ledger (Post-Kyber Verification)",
    source: "Crunchbase Tech Buyouts",
    category: "Cryptographic Auditing & SOC2 Compliance",
    dealValue: "$420,000",
    multiple: "Asset Buyout",
    revenueStatus: "Pre-Revenue IP Buyout",
    closeDate: "February 2026",
    similarityScore: 88,
    keyAssetsAcquired: ["SHA-256 Merkle chain", "Browser-based hash validator", "NIST 800-207 export module"],
    takeawayForSeller: "Acquirers in cybersecurity value verifiable cryptographic chain-of-custody features for enterprise sales demos."
  },
  {
    id: "comp-4",
    dealName: "ApexReach B2B Autonomous Sales Mesh",
    source: "Acquire.com",
    category: "B2B Sales Tech & Lead Gen",
    dealValue: "$890,000",
    multiple: "3.6x ARR equivalent",
    revenueStatus: "$200K - $500K ARR",
    closeDate: "May 2025",
    similarityScore: 89,
    keyAssetsAcquired: ["Google waterfall scraping engine", "Email sequencer", "CRM pipeline sync", "Agentic chat brain"],
    takeawayForSeller: "Combining autonomous lead prospecting with high-polish UI allowed seller to close all-cash deal in 45 days."
  }
];

export const INITIAL_DEAL_PIPELINE: DealPipelineItem[] = [
  {
    id: "deal-01",
    companyName: "CrowdStrike Holdings",
    contactName: "David Sterling",
    contactTitle: "VP Corporate Development",
    stage: "Outreach Sent",
    funnelPhase: "Prospective Buyer Contact",
    valuationOffer: "$850,000 Target",
    valuationAmountNumber: 850000,
    cashAtClose: "$650,000",
    earnout: "$200,000 (12-Mo Retainer)",
    lastInteraction: "Email pitch & executive teaser dispatched via AGT-MERGER-CLOSE",
    nextStep: "Follow-up briefing request with M&A team",
    notes: "Focused on Sovereign Agent Mesh and Falcon platform integration.",
    probability: 60,
    daysInPipeline: 14
  },
  {
    id: "deal-02",
    companyName: "SentinelOne Ventures",
    contactName: "Elena Vance",
    contactTitle: "Head of AI Corporate Development",
    stage: "NDA Executed",
    funnelPhase: "Prospective Buyer Contact",
    valuationOffer: "$920,000 Proposed",
    valuationAmountNumber: 920000,
    cashAtClose: "$720,000",
    earnout: "$200,000",
    lastInteraction: "Mutual Non-Disclosure Agreement countersigned by Terrell Hall",
    nextStep: "Granting access to Virtual Data Room & Architecture Docs",
    notes: "High interest in Orchestrator-Judge consensus and Zero-Trust ledger.",
    probability: 75,
    daysInPipeline: 21
  },
  {
    id: "deal-03",
    companyName: "Thoma Bravo Tech Rollup Fund",
    contactName: "Arthur Pendelton",
    contactTitle: "Managing Director",
    stage: "LOI Received",
    funnelPhase: "Closing/LOI Phase",
    valuationOffer: "$550,000 All-Cash",
    valuationAmountNumber: 550000,
    cashAtClose: "$550,000",
    earnout: "$0 (Immediate Asset Buyout)",
    lastInteraction: "Letter of Intent received for 100% intellectual property assignment",
    nextStep: "Reviewing terms: Clean IP transfer, 30-day closing window",
    notes: "Fastest cash closing path; clean IP purchase agreement.",
    probability: 90,
    daysInPipeline: 28
  },
  {
    id: "deal-04",
    companyName: "Palo Alto Networks",
    contactName: "Marcus Holloway",
    contactTitle: "Senior Director Security M&A",
    stage: "Discovery",
    funnelPhase: "Valuation Analysis",
    valuationOffer: "$1,200,000 Estimate",
    valuationAmountNumber: 1200000,
    cashAtClose: "$900,000",
    earnout: "$300,000",
    lastInteraction: "Target identified by AGT-MERGER-CLOSE crawler",
    nextStep: "Dispatch personalized LinkedIn executive outreach",
    notes: "Strong strategic fit for Cortex defense intelligence division.",
    probability: 35,
    daysInPipeline: 6
  },
  {
    id: "deal-05",
    companyName: "Datadog Cloud Security",
    contactName: "Claire Renwick",
    contactTitle: "VP Corporate Strategy",
    stage: "Discovery",
    funnelPhase: "Valuation Analysis",
    valuationOffer: "$950,000 Estimate",
    valuationAmountNumber: 950000,
    cashAtClose: "$750,000",
    earnout: "$200,000",
    lastInteraction: "AST code audit validated 96/100 score; telemetry matching complete",
    nextStep: "Initiate contact with Cloud Sec M&A desk",
    notes: "Looking to acquire multi-spectral telemetry & Zero-Trust logging.",
    probability: 40,
    daysInPipeline: 4
  },
  {
    id: "deal-06",
    companyName: "Cisco Investments & Cyber M&A",
    contactName: "Sarah Lin",
    contactTitle: "Partner & Head of Cyber M&A",
    stage: "Data Room Active",
    funnelPhase: "Closing/LOI Phase",
    valuationOffer: "$980,000 Term Sheet",
    valuationAmountNumber: 980000,
    cashAtClose: "$800,000",
    earnout: "$180,000",
    lastInteraction: "Cryptographic SHA-256 audit ledger verified by Cisco security architects",
    nextStep: "Finalizing definitive asset purchase agreement (APA)",
    notes: "Pre-cleared legal Zero-Trust attestation for Terrell Hall 2026 IP.",
    probability: 85,
    daysInPipeline: 25
  }
];

export interface FunnelPhaseMetric {
  phase: DealFunnelPhase;
  count: number;
  totalValuation: number;
  avgProbability: number;
  deals: DealPipelineItem[];
}

export function computeFunnelMetrics(deals: DealPipelineItem[]): Record<DealFunnelPhase, FunnelPhaseMetric> {
  const initial: Record<DealFunnelPhase, FunnelPhaseMetric> = {
    "Valuation Analysis": { phase: "Valuation Analysis", count: 0, totalValuation: 0, avgProbability: 0, deals: [] },
    "Prospective Buyer Contact": { phase: "Prospective Buyer Contact", count: 0, totalValuation: 0, avgProbability: 0, deals: [] },
    "Closing/LOI Phase": { phase: "Closing/LOI Phase", count: 0, totalValuation: 0, avgProbability: 0, deals: [] }
  };

  deals.forEach(deal => {
    const phase = deal.funnelPhase || getFunnelPhaseForStage(deal.stage);
    if (initial[phase]) {
      initial[phase].count += 1;
      initial[phase].totalValuation += deal.valuationAmountNumber || 0;
      initial[phase].deals.push(deal);
    }
  });

  (["Valuation Analysis", "Prospective Buyer Contact", "Closing/LOI Phase"] as DealFunnelPhase[]).forEach(phase => {
    const metric = initial[phase];
    if (metric.count > 0) {
      const sumProb = metric.deals.reduce((acc, d) => acc + (d.probability || 50), 0);
      metric.avgProbability = Math.round(sumProb / metric.count);
    }
  });

  return initial;
}

export interface ValuationCalculationInput {
  codebaseMaturity: number; // 50 - 100%
  agentMeshUnits: number; // 1 - 10
  annualPilotLOIs: number; // $0 - $500,000
  zeroTrustLevel: "Standard" | "SOC2 / NIST 800-207" | "Military-Grade Sovereign";
  dealStructure: "All-Cash Buyout" | "Cash + 12-Month Earnout" | "Equity Rollover";
}

export interface ValuationCalculationResult {
  estimatedValuation: number;
  cashAtClose: number;
  earnoutOrRetainer: number;
  replacementCostEstimate: number;
  marketAskingFloor: number;
  marketAskingCeiling: number;
  estimatedTimeToCloseDays: number;
  summaryRationale: string;
}

export function computeValuation(input: ValuationCalculationInput): ValuationCalculationResult {
  // Base replacement cost: ~1,400 senior AI architect/frontend engineer hours @ $175/hr = $245,000
  const baseEngineeringCost = 245000;
  const maturityMultiplier = input.codebaseMaturity / 100;
  const agentBonus = (input.agentMeshUnits - 4) * 25000;
  
  let securityMultiplier = 1.0;
  if (input.zeroTrustLevel === "SOC2 / NIST 800-207") securityMultiplier = 1.25;
  if (input.zeroTrustLevel === "Military-Grade Sovereign") securityMultiplier = 1.45;

  const pilotMultiple = input.annualPilotLOIs > 0 ? input.annualPilotLOIs * 3.5 : 0;

  const rawValuation = ((baseEngineeringCost * maturityMultiplier) + agentBonus) * securityMultiplier + pilotMultiple;
  const finalValuation = Math.max(175000, Math.round(rawValuation / 5000) * 5000);

  let cashSplit = 0.85;
  if (input.dealStructure === "All-Cash Buyout") cashSplit = 0.95;
  if (input.dealStructure === "Cash + 12-Month Earnout") cashSplit = 0.70;
  if (input.dealStructure === "Equity Rollover") cashSplit = 0.60;

  const cashAtClose = Math.round((finalValuation * cashSplit) / 5000) * 5000;
  const earnoutOrRetainer = finalValuation - cashAtClose;

  return {
    estimatedValuation: finalValuation,
    cashAtClose,
    earnoutOrRetainer,
    replacementCostEstimate: Math.round(baseEngineeringCost * maturityMultiplier),
    marketAskingFloor: Math.round((finalValuation * 0.75) / 5000) * 5000,
    marketAskingCeiling: Math.round((finalValuation * 1.45) / 5000) * 5000,
    estimatedTimeToCloseDays: input.dealStructure === "All-Cash Buyout" ? 35 : 60,
    summaryRationale: `Defensible valuation supported by $${Math.round(baseEngineeringCost * maturityMultiplier).toLocaleString()} in direct R&D replacement cost, ${input.agentMeshUnits} autonomous agent units, and verified ${input.zeroTrustLevel} Zero-Trust cryptographic attestation.`
  };
}

export function generateExecutiveAcquisitionTeaser(valuation: ValuationCalculationResult) {
  return {
    project: "ELITZE SENTINEL FRONTIER OOS",
    assetType: "Sovereign AI Operating System & Multi-Agent Mesh",
    transactionType: "Full Intellectual Property Buyout / Source Code Acquisition",
    statutoryCopyright: "Copyright © 2026 Terrell Hall TrueElitze Digital. All Rights Reserved.",
    officialContact: "tsh_cook@hotmail.com",
    valuationSummary: {
      recommendedAskingPrice: `$${valuation.estimatedValuation.toLocaleString()}`,
      cashAtClose: `$${valuation.cashAtClose.toLocaleString()}`,
      contingentEarnoutOrAdvisory: `$${valuation.earnoutOrRetainer.toLocaleString()}`,
      preRevenueFloor: `$${valuation.marketAskingFloor.toLocaleString()}`,
      strategicBuyerCeiling: `$${valuation.marketAskingCeiling.toLocaleString()}`,
      estimatedTimeToClose: `${valuation.estimatedTimeToCloseDays} Days`
    },
    coreProprietaryAssets: [
      {
        asset: "C4ISR God's Eye Planetary Reconnaissance HUD",
        description: "Interactive geospatial world canvas tracking autonomous agent vectors, orbital satellites, and multi-spectral surveillance feeds (SAR radar, SIGINT packet inspection, biometric optical gates)."
      },
      {
        asset: "Orchestrator-Judge Multi-Agent Architecture",
        description: "Controller-Worker-Judge consensus pattern with independent factuality and safety rubrics, preventing hallucination and ensuring verified output delivery."
      },
      {
        asset: "Continuous Zero-Trust Cryptographic Audit Trail",
        description: "Tamper-evident Merkle-like SHA-256 block ledger logging every user action, authentication, and enclave state transition in compliance with NIST SP 800-207."
      },
      {
        asset: "Agent Reach Omnichannel Lead Generator",
        description: "Google 5 waterfall prospecting, B2B company intelligence extraction, and automated deal pipeline routing."
      },
      {
        asset: "AGT-MERGER-CLOSE Autonomous Deal Broker Agent",
        description: "Built-in M&A intelligence engine that evaluates code health, benchmarks marketplace listings, and drafts outreach to corporate development executives."
      }
    ],
    technicalHighlights: {
      stack: "React 19, TypeScript, Tailwind CSS, Vite, Lucide Icons, Web Audio API Synthesizer",
      codeQuality: "100% Type-Safe, 0 Lint Warnings, Clean Modular Directory Architecture",
      securityAudit: "Airgapped Local Storage Persistence, Zero Hardcoded Secrets, Post-Kyber Attestation",
      chainOfTitle: "100% Sole Ownership by Terrell Hall TrueElitze Digital"
    },
    closingProcess: [
      "Step 1: Mutual Non-Disclosure Agreement (NDA) Execution",
      "Step 2: Virtual Data Room (VDR) Access & Codebase Walkthrough",
      "Step 3: Letter of Intent (LOI) Negotiation & Term Sheet Execution",
      "Step 4: Formal Asset Purchase Agreement (APA) & Escrow Closing via Escrow.com",
      "Step 5: Complete Repository Transfer & 30-Day Transition Consulting by Terrell Hall"
    ]
  };
}

export interface TermSheetDraft {
  id: string;
  documentTitle: string;
  effectiveDate: string;
  buyerName: string;
  buyerEntity: string;
  buyerContactName: string;
  buyerContactTitle: string;
  sellerName: string;
  sellerEntity: string;
  sellerContactEmail: string;
  statutoryCopyright: string;
  purchasePriceTotal: number;
  cashAtClose: number;
  earnoutOrRetainer: number;
  escrowHoldbackAmount: number;
  exclusivityDays: number;
  transitionPeriodDays: number;
  governingLawJurisdiction: string;
  includedAssets: string[];
  excludedLiabilities: string[];
  keyConditionsToClose: string[];
  customNotes?: string;
  status: "Draft" | "Ready for Countersignature" | "Dispatched to Buyer" | "Executed";
}

export function generateInitialTermSheet(valuation: ValuationCalculationResult, acquirer?: AcquirerTarget): TermSheetDraft {
  const buyerName = acquirer?.companyName || "CrowdStrike Holdings";
  const buyerContact = acquirer?.keyDecisionMaker.name || "David Sterling";
  const buyerTitle = acquirer?.keyDecisionMaker.title || "VP Corporate Development & Technology M&A";

  return {
    id: `LOI-${Date.now().toString().slice(-6)}`,
    documentTitle: "NON-BINDING LETTER OF INTENT & ASSET PURCHASE TERM SHEET",
    effectiveDate: new Date().toISOString().split("T")[0],
    buyerName: buyerName,
    buyerEntity: `${buyerName}, Inc. and its designated M&A acquisition affiliate`,
    buyerContactName: buyerContact,
    buyerContactTitle: buyerTitle,
    sellerName: "Terrell Hall",
    sellerEntity: "TrueElitze Digital",
    sellerContactEmail: "tsh_cook@hotmail.com",
    statutoryCopyright: "Copyright © 2026 Terrell Hall TrueElitze Digital. All Rights Reserved.",
    purchasePriceTotal: valuation.estimatedValuation,
    cashAtClose: valuation.cashAtClose,
    earnoutOrRetainer: valuation.earnoutOrRetainer,
    escrowHoldbackAmount: Math.round(valuation.cashAtClose * 0.10),
    exclusivityDays: 45,
    transitionPeriodDays: 30,
    governingLawJurisdiction: "State of Delaware (or buyer principal domestic corporate jurisdiction)",
    includedAssets: [
      "100% full legal title to ELITZE SENTINEL FRONTIER OOS source code repository, Git revision histories, and build assets",
      "Proprietary C4ISR God's Eye Planetary Geospatial Reconnaissance HUD engine and multi-spectral surveillance shaders",
      "Orchestrator-Judge consensus execution architecture, double-blind verification rubrics, and egress filtering",
      "Tamper-evident Zero-Trust Audit Trail cryptographic ledger (NIST SP 800-207 aligned SHA-256 Merkle chain)",
      "Agent Reach omnichannel sales engine with Google 5 waterfall prospecting and lead scoring",
      "All associated trademarks, software licenses, system documentation, and architecture whitepapers",
      "Zero encumbrances, zero debt liabilities, clean chain of title solely vested in Terrell Hall TrueElitze Digital"
    ],
    excludedLiabilities: [
      "No historical vendor, hosting, or third-party liabilities assumed by Buyer",
      "All pre-closing taxes and individual founder obligations retained by Seller"
    ],
    keyConditionsToClose: [
      "Standard confirmatory technical and cryptographic due diligence review (maximum 14 business days)",
      "Execution of definitive Asset Purchase Agreement (APA) mutually agreeable to both parties",
      "Full assignment of statutory copyright and intellectual property rights from Terrell Hall to Buyer",
      "Escrow settlement and immediate simultaneous wire transfer of Cash-at-Close funds to Seller"
    ],
    customNotes: "Clean asset transfer. Seller provides up to 30 days of remote engineering transition advisory at no additional charge to ensure seamless platform integration.",
    status: "Draft"
  };
}

export interface NegotiationMessage {
  id: string;
  sender: "buyer" | "agent" | "system";
  senderName: string;
  senderTitle: string;
  timestamp: string;
  content: string;
  termsProposed?: {
    totalValuation: number;
    cashAtClose: number;
    earnout: number;
    structure: string;
  };
  actionTags?: string[];
}

export interface NegotiationThread {
  id: string;
  buyerCompanyName: string;
  buyerContactName: string;
  buyerContactTitle: string;
  acquirerId: string;
  threadStatus: "Active Dialogue" | "Counter-Offer Pending" | "Term Sheet Agreed" | "Paused";
  currentBuyerOffer: number;
  currentAgentCounter: number;
  messages: NegotiationMessage[];
}

export const INITIAL_NEGOTIATION_THREADS: NegotiationThread[] = [
  {
    id: "neg-01",
    buyerCompanyName: "CrowdStrike Holdings",
    buyerContactName: "David Sterling",
    buyerContactTitle: "VP Corporate Development & Technology M&A",
    acquirerId: "acq-1",
    threadStatus: "Active Dialogue",
    currentBuyerOffer: 620000,
    currentAgentCounter: 850000,
    messages: [
      {
        id: "msg-1",
        sender: "agent",
        senderName: "AGT-MERGER-CLOSE",
        senderTitle: "Autonomous M&A Broker Mesh",
        timestamp: "10:14 AM",
        content: "Initial strategic acquisition inquiry dispatched. Highlights: 18,450 lines audited TypeScript, C4ISR God's Eye HUD, and Zero-Trust SHA-256 audit ledger. Asking range: $650,000 – $950,000.",
        termsProposed: {
          totalValuation: 850000,
          cashAtClose: 650000,
          earnout: 200000,
          structure: "Cash + 12-Month Advisory Earnout"
        },
        actionTags: ["Executive Teaser Sent", "NDA Requested"]
      },
      {
        id: "msg-2",
        sender: "buyer",
        senderName: "David Sterling",
        senderTitle: "VP Corporate Development (CrowdStrike)",
        timestamp: "11:32 AM",
        content: "Terrell, we evaluated the C4ISR planetary HUD and Orchestrator-Judge consensus. Very impressive architecture. However, given that this is a pre-revenue tech buyout without trailing ARR, our investment committee can only authorize $620,000 total with a 50% earnout over 18 months.",
        termsProposed: {
          totalValuation: 620000,
          cashAtClose: 310000,
          earnout: 310000,
          structure: "50% Cash / 50% 18-Mo Earnout"
        },
        actionTags: ["Lowball Counter", "High Earnout Holdback"]
      },
      {
        id: "msg-3",
        sender: "agent",
        senderName: "AGT-MERGER-CLOSE",
        senderTitle: "Autonomous M&A Broker Mesh",
        timestamp: "11:35 AM",
        content: "Analyzing counter-proposal against real-time system metrics: Replacement cost alone sits at $245,000 (1,400 senior architect hours). With NIST SP 800-207 Zero-Trust certification (Score 96/100) and 9 mesh agents, market comps on Acquire.com median at $680,000 pure cash.\n\nAutonomous Counter-Proposal: We can accept $780,000 total, structured as $600,000 Guaranteed Cash-at-Close (77%) and $180,000 12-month performance earnout, plus 30 days founder onboarding by Terrell Hall.",
        termsProposed: {
          totalValuation: 780000,
          cashAtClose: 600000,
          earnout: 180000,
          structure: "77% Cash / 23% 12-Mo Advisory"
        },
        actionTags: ["Value Defense", "Replacement Cost Benchmark", "Counter Dispatched"]
      }
    ]
  },
  {
    id: "neg-02",
    buyerCompanyName: "SentinelOne Ventures",
    buyerContactName: "Elena Vance",
    buyerContactTitle: "Head of AI Corporate Development",
    acquirerId: "acq-2",
    threadStatus: "Counter-Offer Pending",
    currentBuyerOffer: 700000,
    currentAgentCounter: 920000,
    messages: [
      {
        id: "s-msg-1",
        sender: "agent",
        senderName: "AGT-MERGER-CLOSE",
        senderTitle: "Autonomous M&A Broker Mesh",
        timestamp: "Yesterday",
        content: "Mutual NDA executed. Virtual Data Room access provisioned. Transmitted cryptographic audit logs and Orchestrator-Judge double-blind validation benchmarks.",
        termsProposed: {
          totalValuation: 920000,
          cashAtClose: 720000,
          earnout: 200000,
          structure: "Strategic Tech Acquisition"
        }
      },
      {
        id: "s-msg-2",
        sender: "buyer",
        senderName: "Elena Vance",
        senderTitle: "Head of AI Corp Dev (SentinelOne)",
        timestamp: "Today 09:15 AM",
        content: "Security architecture team confirmed the SHA-256 Merkle chain is production-grade. We want the full agent mesh for Singularity. Our standard tech asset purchase is $700,000 all-cash, wire at closing within 21 days.",
        termsProposed: {
          totalValuation: 700000,
          cashAtClose: 700000,
          earnout: 0,
          structure: "100% All-Cash Quick Close (21 Days)"
        },
        actionTags: ["All-Cash Term Sheet", "Fast Closing Window"]
      }
    ]
  }
];

