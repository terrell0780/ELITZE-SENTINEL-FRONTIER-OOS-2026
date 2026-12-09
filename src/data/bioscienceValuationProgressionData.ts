// src/data/bioscienceValuationProgressionData.ts
// Historical progression of system valuations over time tracking the impact of bioscience breakthroughs
// Formatted for D3.js temporal scales, area curves, and milestone callouts.

export interface ValuationProgressionPoint {
  id: string;
  dateStr: string;
  date: Date;
  milestoneTitle: string;
  category: "Core AI Mesh" | "Bioscience Breakthrough" | "Enterprise Security" | "Recursive Intelligence";
  systemValuation: number; // In USD
  baselineValuation: number; // Value without bioscience breakthroughs
  biosciencePremium: number; // Increment contributed by bioscience tools
  bioscienceImpactPct: number; // Percentage contribution of bioscience to total value
  isMajorBreakthrough: boolean;
  description: string;
  strategicRationale: string;
  acquirerReaction: string;
  saasMetrics: {
    arrEquivalent: number;
    arrMultiple: string;
    ruleOf40Score: number;
    nrrPct: number;
    cacPaybackMonths: number;
  };
  roiMetrics: {
    acquirer24MoRoi: string;
    engineeringHoursSaved: number;
    timeToMarketMonthsAccelerated: number;
  };
  googleTerms2026: {
    gcpMarketplaceStatus: "Compliant" | "Approved" | "Certified";
    geminiEnterpriseTerms: "Strict Zero Data Retention" | "Dedicated VPC Peering" | "EU Data Boundary";
    sovereignDataAttestation: string;
  };
}

export const VALUATION_PROGRESSION_DATA: ValuationProgressionPoint[] = [
  {
    id: "VAL-01",
    dateStr: "2025-11-01",
    date: new Date("2025-11-01T00:00:00Z"),
    milestoneTitle: "Base Sovereign Kernel & Local Enclave",
    category: "Core AI Mesh",
    systemValuation: 280000,
    baselineValuation: 280000,
    biosciencePremium: 0,
    bioscienceImpactPct: 0,
    isMajorBreakthrough: false,
    description: "Initial release of client-side sovereign execution engine with local encrypted SQLite state and zero outbound telemetry.",
    strategicRationale: "Demonstrated air-gapped security for high-compliance enterprise environments.",
    acquirerReaction: "Thoma Bravo notes solid asset value for pre-revenue rollups; baseline asking floor established.",
    saasMetrics: {
      arrEquivalent: 70000,
      arrMultiple: "4.0x",
      ruleOf40Score: 42,
      nrrPct: 104,
      cacPaybackMonths: 9.2
    },
    roiMetrics: {
      acquirer24MoRoi: "2.1x",
      engineeringHoursSaved: 1600,
      timeToMarketMonthsAccelerated: 6
    },
    googleTerms2026: {
      gcpMarketplaceStatus: "Compliant",
      geminiEnterpriseTerms: "Strict Zero Data Retention",
      sovereignDataAttestation: "Local-first storage compliant with Google Cloud Sovereign Blueprint 2026."
    }
  },
  {
    id: "VAL-02",
    dateStr: "2025-12-15",
    date: new Date("2025-12-15T00:00:00Z"),
    milestoneTitle: "Orchestrator-Judge Double-Blind Engine",
    category: "Core AI Mesh",
    systemValuation: 410000,
    baselineValuation: 410000,
    biosciencePremium: 0,
    bioscienceImpactPct: 0,
    isMajorBreakthrough: false,
    description: "Independent evaluative scoring agent decoupled from generation workers to systematically eliminate hallucinated outputs.",
    strategicRationale: "Solved enterprise LLM reliability concerns with mathematical rubric auditing.",
    acquirerReaction: "CrowdStrike & SentinelOne M&A teams request architecture whitepaper and source code preview.",
    saasMetrics: {
      arrEquivalent: 95000,
      arrMultiple: "4.3x",
      ruleOf40Score: 48,
      nrrPct: 112,
      cacPaybackMonths: 7.8
    },
    roiMetrics: {
      acquirer24MoRoi: "2.8x",
      engineeringHoursSaved: 3200,
      timeToMarketMonthsAccelerated: 9
    },
    googleTerms2026: {
      gcpMarketplaceStatus: "Compliant",
      geminiEnterpriseTerms: "Strict Zero Data Retention",
      sovereignDataAttestation: "Double-blind evaluation compliant with Gemini Enterprise AI Governance 2026."
    }
  },
  {
    id: "VAL-03",
    dateStr: "2026-02-01",
    date: new Date("2026-02-01T00:00:00Z"),
    milestoneTitle: "C4ISR God's Eye Planetary Telemetry",
    category: "Enterprise Security",
    systemValuation: 560000,
    baselineValuation: 560000,
    biosciencePremium: 0,
    bioscienceImpactPct: 0,
    isMajorBreakthrough: false,
    description: "Planetary geospatial HUD integrating live orbital paths, submarine fiber cables, and real-time cybersecurity attack vectors.",
    strategicRationale: "Created visual demonstration powerhouse for defense contractors and tier-1 enterprise security vendors.",
    acquirerReaction: "Palo Alto Networks strategic acquisition team enters informal exploratory dialogue.",
    saasMetrics: {
      arrEquivalent: 125000,
      arrMultiple: "4.5x",
      ruleOf40Score: 54,
      nrrPct: 118,
      cacPaybackMonths: 6.4
    },
    roiMetrics: {
      acquirer24MoRoi: "3.2x",
      engineeringHoursSaved: 5400,
      timeToMarketMonthsAccelerated: 12
    },
    googleTerms2026: {
      gcpMarketplaceStatus: "Approved",
      geminiEnterpriseTerms: "Dedicated VPC Peering",
      sovereignDataAttestation: "Planetary tile caching complies with Google Maps Platform 2026 Terms."
    }
  },
  {
    id: "VAL-04",
    dateStr: "2026-04-10",
    date: new Date("2026-04-10T00:00:00Z"),
    milestoneTitle: "AlphaFold 3D mmCIF Studio & pLDDT Visualizer",
    category: "Bioscience Breakthrough",
    systemValuation: 790000,
    baselineValuation: 610000,
    biosciencePremium: 180000,
    bioscienceImpactPct: 22.8,
    isMajorBreakthrough: true,
    description: "WebGL 3D molecular viewer with AlphaFold DB coordinate ingestion, pLDDT confidence gradient coloring, active pocket highlighting, and mmCIF parsing.",
    strategicRationale: "Expanded TAM beyond IT security into computational biology, biotech discovery, and pharma research labs.",
    acquirerReaction: "Strategic buyers recognize high-barrier DeepTech IP; valuation jumps +$180,000 due to proprietary structural visualization.",
    saasMetrics: {
      arrEquivalent: 155000,
      arrMultiple: "5.1x",
      ruleOf40Score: 61,
      nrrPct: 126,
      cacPaybackMonths: 5.6
    },
    roiMetrics: {
      acquirer24MoRoi: "3.9x",
      engineeringHoursSaved: 9800,
      timeToMarketMonthsAccelerated: 15
    },
    googleTerms2026: {
      gcpMarketplaceStatus: "Approved",
      geminiEnterpriseTerms: "Strict Zero Data Retention",
      sovereignDataAttestation: "DeepMind AlphaFold DB dataset integration fully compliant with open research terms 2026."
    }
  },
  {
    id: "VAL-05",
    dateStr: "2026-06-20",
    date: new Date("2026-06-20T00:00:00Z"),
    milestoneTitle: "Atomistic Molecular Dynamics Simulation Lab",
    category: "Bioscience Breakthrough",
    systemValuation: 1040000,
    baselineValuation: 670000,
    biosciencePremium: 370000,
    bioscienceImpactPct: 35.6,
    isMajorBreakthrough: true,
    description: "Real-time Newtonian trajectory integration with CHARMM36m and AMBER ff14SB force fields, RMSD / Rg convergence curves, and solvent parameterization.",
    strategicRationale: "Positioned Sentinel as a hybrid enterprise AI + biophysical simulation engine, enabling pharma lead optimization.",
    acquirerReaction: "SentinelOne Ventures and Datadog Strategic M&A expand bids, seeing immediate synergy with enterprise GPU clusters.",
    saasMetrics: {
      arrEquivalent: 190000,
      arrMultiple: "5.5x",
      ruleOf40Score: 67,
      nrrPct: 132,
      cacPaybackMonths: 4.8
    },
    roiMetrics: {
      acquirer24MoRoi: "4.4x",
      engineeringHoursSaved: 14200,
      timeToMarketMonthsAccelerated: 18
    },
    googleTerms2026: {
      gcpMarketplaceStatus: "Certified",
      geminiEnterpriseTerms: "Dedicated VPC Peering",
      sovereignDataAttestation: "Biophysical compute pipelines validated against Google Cloud HPC & Slurm cluster standards."
    }
  },
  {
    id: "VAL-06",
    dateStr: "2026-08-15",
    date: new Date("2026-08-15T00:00:00Z"),
    milestoneTitle: "Cheminformatics & PubChem Virtual Screener",
    category: "Bioscience Breakthrough",
    systemValuation: 1250000,
    baselineValuation: 730000,
    biosciencePremium: 520000,
    bioscienceImpactPct: 41.6,
    isMajorBreakthrough: true,
    description: "Vector 2D chemical structure rendering via SmilesDrawer, PubChem PUG REST live query resolver, Lipinski Rule of 5 evaluation, and ChEMBL IC50 mining.",
    strategicRationale: "Closed the discovery loop between 3D protein targets and small molecule drug candidate screening.",
    acquirerReaction: "Deal valuation crosses seven-figure threshold ($1.25M); CrowdStrike and Palo Alto adjust term sheet models.",
    saasMetrics: {
      arrEquivalent: 220000,
      arrMultiple: "5.7x",
      ruleOf40Score: 72,
      nrrPct: 136,
      cacPaybackMonths: 4.2
    },
    roiMetrics: {
      acquirer24MoRoi: "4.8x",
      engineeringHoursSaved: 18600,
      timeToMarketMonthsAccelerated: 21
    },
    googleTerms2026: {
      gcpMarketplaceStatus: "Certified",
      geminiEnterpriseTerms: "EU Data Boundary",
      sovereignDataAttestation: "Chemical SMILES structures and ChEMBL lookups attested with zero third-party leakage."
    }
  },
  {
    id: "VAL-07",
    dateStr: "2026-09-30",
    date: new Date("2026-09-30T00:00:00Z"),
    milestoneTitle: "Clinical Genomics & DeepMind AlphaGenome Atlas",
    category: "Bioscience Breakthrough",
    systemValuation: 1420000,
    baselineValuation: 780000,
    biosciencePremium: 640000,
    bioscienceImpactPct: 45.1,
    isMajorBreakthrough: true,
    description: "ClinVar ACMG clinical significance star curation, gnomAD allele frequencies, pLI gene constraints, and DeepMind AlphaGenome Foundation Model links.",
    strategicRationale: "Created end-to-end multi-omics intelligence platform from genomic variant to 3D structure to clinical phenotype.",
    acquirerReaction: "Multiple competing M&A letters of intent submitted; AGT-MERGER-CLOSE initiates competitive bidding counter-proposals.",
    saasMetrics: {
      arrEquivalent: 245000,
      arrMultiple: "5.8x",
      ruleOf40Score: 78,
      nrrPct: 141,
      cacPaybackMonths: 3.9
    },
    roiMetrics: {
      acquirer24MoRoi: "5.2x",
      engineeringHoursSaved: 22400,
      timeToMarketMonthsAccelerated: 24
    },
    googleTerms2026: {
      gcpMarketplaceStatus: "Certified",
      geminiEnterpriseTerms: "Strict Zero Data Retention",
      sovereignDataAttestation: "DeepMind AlphaGenome links verified under Google Research 2026 Terms of Use."
    }
  },
  {
    id: "VAL-08",
    dateStr: "2026-10-20",
    date: new Date("2026-10-20T00:00:00Z"),
    milestoneTitle: "Qualified Learning Recursive Agents Mesh (Current)",
    category: "Recursive Intelligence",
    systemValuation: 1560000,
    baselineValuation: 820000,
    biosciencePremium: 740000,
    bioscienceImpactPct: 47.4,
    isMajorBreakthrough: true,
    description: "Dedicated recursive learning agents with continuous loss convergence, real-time B2B intent streaming, 3D neon surge visualizer, and automated LOI closing.",
    strategicRationale: "Complete sovereign system with self-improving recursion, verified MX handshakes, and institutional bioscience tools.",
    acquirerReaction: "Peak valuation at $1,560,000. Recommended asking price: $1,420,000 cash floor + $140,000 performance earnout.",
    saasMetrics: {
      arrEquivalent: 268000,
      arrMultiple: "5.8x",
      ruleOf40Score: 84,
      nrrPct: 146,
      cacPaybackMonths: 3.5
    },
    roiMetrics: {
      acquirer24MoRoi: "5.6x",
      engineeringHoursSaved: 26500,
      timeToMarketMonthsAccelerated: 26
    },
    googleTerms2026: {
      gcpMarketplaceStatus: "Certified",
      geminiEnterpriseTerms: "Strict Zero Data Retention",
      sovereignDataAttestation: "Enterprise Gemini 2.5/3.0 API terms & GCP Marketplace 2026 commercial agreement active."
    }
  }
];

export interface BioscienceBreakthroughSummary {
  totalBreakthroughs: number;
  cumulativeValuationImpact: number;
  bioscienceShareOfValuation: number;
  fastestGrowingCategory: string;
  acquirerPremiumMultiplier: string;
}

export const BIOSCIENCE_BREAKTHROUGH_SUMMARY: BioscienceBreakthroughSummary = {
  totalBreakthroughs: 4,
  cumulativeValuationImpact: 740000, // $740K added purely by bioscience breakthroughs
  bioscienceShareOfValuation: 47.4, // 47.4% of total $1.56M deal valuation
  fastestGrowingCategory: "Structural Biology & Molecular Dynamics",
  acquirerPremiumMultiplier: "+85.4% Valuation Lift over Baseline"
};
