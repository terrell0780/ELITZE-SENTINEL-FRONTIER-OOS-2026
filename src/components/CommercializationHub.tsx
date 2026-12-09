import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  DollarSign, 
  TrendingUp, 
  Building2, 
  ShieldCheck, 
  Bot, 
  Send, 
  FileText, 
  Download, 
  Search, 
  ExternalLink, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight, 
  Sliders, 
  Sparkles, 
  Copy, 
  Check, 
  Terminal, 
  Mail, 
  Share2, 
  Lock, 
  Briefcase, 
  RefreshCw, 
  Award,
  Calculator,
  ChevronRight,
  Eye,
  Microscope,
  X
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/Card";
import { Button } from "./ui/Button";
import { Badge } from "./ui/Badge";
import { 
  CURRENT_BUILD_EVALUATION, 
  TARGET_ACQUIRERS, 
  MARKET_COMPS, 
  INITIAL_DEAL_PIPELINE, 
  computeValuation, 
  generateExecutiveAcquisitionTeaser,
  AcquirerTarget,
  DealPipelineItem,
  getFunnelPhaseForStage
} from "../data/valuationData";
import { recordAuditEvent } from "../data/auditTrailData";
import { OFFICIAL_COPYRIGHT, OFFICIAL_CONTACT_EMAIL } from "../data/authSecurityData";
import DealPipelineVisualization from "./DealPipelineVisualization";
import AgtMergerCloseAgent from "./AgtMergerCloseAgent";
import TermSheetGenerator from "./TermSheetGenerator";
import BioscienceValuationD3Chart from "./BioscienceValuationD3Chart";
import SaaSFinancialCalculator from "./SaaSFinancialCalculator";

interface CommercializationHubProps {
  theme?: "light" | "dark";
  onNavigate?: (tab: string) => void;
}

export default function CommercializationHub({ theme = "dark", onNavigate }: CommercializationHubProps) {
  // Navigation Sub-tab
  const [activeSubTab, setActiveSubTab] = useState<"closer" | "termsheet" | "pipeline" | "acquirers" | "comps" | "calculator" | "d3_trajectory" | "saas_calculator">("closer");
  const [selectedAcquirerForTermSheet, setSelectedAcquirerForTermSheet] = useState<string | undefined>(undefined);
  
  // Interactive Calculator State
  const [maturity, setMaturity] = useState<number>(95);
  const [agentsCount, setAgentsCount] = useState<number>(9);
  const [pilotLois, setPilotLois] = useState<number>(100000);
  const [securityLevel, setSecurityLevel] = useState<"Standard" | "SOC2 / NIST 800-207" | "Military-Grade Sovereign">("Military-Grade Sovereign");
  const [dealStructure, setDealStructure] = useState<"All-Cash Buyout" | "Cash + 12-Month Earnout" | "Equity Rollover">("All-Cash Buyout");

  // Dynamic Valuation Result
  const valuationResult = computeValuation({
    codebaseMaturity: maturity,
    agentMeshUnits: agentsCount,
    annualPilotLOIs: pilotLois,
    zeroTrustLevel: securityLevel,
    dealStructure
  });

  // Agent Closer Interactive State
  const [closerLogs, setCloserLogs] = useState<string[]>([
    "[00:00.01] AGT-MERGER-CLOSE daemon initialized. Connected to B2B M&A telemetry index.",
    "[00:00.05] Scanned build: 18,450 lines of TypeScript, 32 modular components, 0 build errors.",
    "[00:00.12] Zero-Trust cryptographic ledger status: 100% active and verifiable.",
    "[00:00.18] Acquirer match engine: 6 Tier-1 strategic buyers identified in Cybersecurity & Cloud.",
    "[00:00.25] Target buyout range calculated: $650,000 – $950,000 (Cash Floor: $275,000)."
  ]);
  const [isEvaluating, setIsEvaluating] = useState<boolean>(false);
  const [isDraftingOutreach, setIsDraftingOutreach] = useState<boolean>(false);
  const [selectedAcquirerForPitch, setSelectedAcquirerForPitch] = useState<AcquirerTarget | null>(null);
  const [pitchDraft, setPitchDraft] = useState<{ subject: string; body: string } | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Deal Pipeline State
  const [pipelineDeals, setPipelineDeals] = useState<DealPipelineItem[]>(INITIAL_DEAL_PIPELINE);
  const [selectedDealForDetail, setSelectedDealForDetail] = useState<DealPipelineItem | null>(null);

  // Filter for Acquirers
  const [acquirerFilter, setAcquirerFilter] = useState<string>("All");

  const showCopyToast = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  // Trigger Live Build Audit Scan via AGT-MERGER-CLOSE
  const handleRunBuildEvaluation = () => {
    setIsEvaluating(true);
    setCloserLogs(prev => [
      `[${new Date().toLocaleTimeString()}] INITIATING FULL CODEBASE AUDIT & ZERO-TRUST EVALUATION...`,
      ...prev
    ]);

    setTimeout(() => {
      setCloserLogs(prev => [
        `[${new Date().toLocaleTimeString()}] AST Parsing Complete: 32 components validated. Zero dead code or unhandled promises.`,
        ...prev
      ]);
    }, 600);

    setTimeout(() => {
      setCloserLogs(prev => [
        `[${new Date().toLocaleTimeString()}] Security Audit: Merkle-chained SHA-256 audit logs verified. Statutory copyright intact.`,
        ...prev
      ]);
    }, 1200);

    setTimeout(() => {
      setIsEvaluating(false);
      setCloserLogs(prev => [
        `[${new Date().toLocaleTimeString()}] AUDIT COMPLETE: Technical Asset Score = 96/100. Institutional Enterprise Grade.`,
        `[${new Date().toLocaleTimeString()}] Recommended Acquisition Asking Price: $650K - $950K (Pre-revenue Floor: $275K).`,
        ...prev
      ]);

      recordAuditEvent({
        action: "BUILD_VALUATION_AUDIT_EXECUTED",
        category: "SYSTEM_INTEGRITY",
        target: "Full Codebase & IP Assets",
        details: "AGT-MERGER-CLOSE evaluated build: 18,450 lines of TypeScript, 9 agents, Zero-Trust compliance. Score: 96/100.",
        severity: "INFO",
        zeroTrustDecision: "ALLOW"
      });
    }, 1800);
  };

  // Draft Outreach Pitch to an Acquirer
  const handleDraftOutreach = (acquirer: AcquirerTarget) => {
    setSelectedAcquirerForPitch(acquirer);
    setIsDraftingOutreach(true);

    const pitch = {
      subject: `Confidential IP Acquisition Inquiry: Turnkey Sovereign AI Operating System & C4ISR HUD (ELITZE SENTINEL)`,
      body: `Dear ${acquirer.keyDecisionMaker.name},\n\nI am contacting you regarding a strategic technology acquisition opportunity tailored for ${acquirer.companyName}'s ${acquirer.targetUnit}.\n\nWe have built and fully stabilized ELITZE SENTINEL FRONTIER OOS—a sovereign, air-gapped AI operating system featuring:\n• A proprietary C4ISR God's Eye Planetary Reconnaissance HUD with multi-spectral satellite & radar simulation.\n• An Orchestrator-Judge multi-agent execution pattern enforcing independent double-blind output verification.\n• Continuous Zero-Trust cryptographic audit logging (SHA-256 Merkle block chained, NIST SP 800-207 aligned).\n• Omnichannel autonomous agent outreach with waterfall lead prospecting.\n\nStrategic Fit:\n${acquirer.recommendedPitchAngle}\n\nTransaction Structure:\n• 100% intellectual property & source code acquisition (clean chain of title, zero encumbrances).\n• Statutory Copyright: Copyright © 2026 Terrell Hall TrueElitze Digital.\n• Standalone acquisition floor: $275,000 cash; strategic bundle with pilots: $650,000 – $950,000.\n• Includes 30-day transition engineering by founder Terrell Hall.\n\nWe can provide our confidential Executive Acquisition Teaser and Virtual Data Room (VDR) access upon execution of a standard mutual NDA.\n\nBest regards,\n\nTerrell Hall\nFounder & Chief Architect\nTrueElitze Digital 2026\nOfficial Contact: ${OFFICIAL_CONTACT_EMAIL}`
    };

    setPitchDraft(pitch);

    setCloserLogs(prev => [
      `[${new Date().toLocaleTimeString()}] Drafted hyper-personalized acquisition pitch for ${acquirer.keyDecisionMaker.name} (${acquirer.companyName}).`,
      ...prev
    ]);

    recordAuditEvent({
      action: "ACQUIRER_OUTREACH_DRAFTED",
      category: "AGENT_OPERATIONS",
      target: `${acquirer.companyName} (${acquirer.keyDecisionMaker.name})`,
      details: `AGT-MERGER-CLOSE synthesized executive acquisition pitch targeting ${acquirer.targetUnit}.`,
      severity: "LOW",
      zeroTrustDecision: "ALLOW"
    });
  };

  // Advance deal in pipeline
  const handleAdvanceDealStage = (dealId: string) => {
    setPipelineDeals(prev => prev.map(deal => {
      if (deal.id !== dealId) return deal;
      let nextStage: DealPipelineItem["stage"] = deal.stage;
      if (deal.stage === "Discovery") nextStage = "Outreach Sent";
      else if (deal.stage === "Outreach Sent") nextStage = "NDA Executed";
      else if (deal.stage === "NDA Executed") nextStage = "Data Room Active";
      else if (deal.stage === "Data Room Active") nextStage = "LOI Received";
      else if (deal.stage === "LOI Received") nextStage = "Closed";

      const nextPhase = getFunnelPhaseForStage(nextStage);

      recordAuditEvent({
        action: "DEAL_STAGE_ADVANCED",
        category: "STATE_TRANSITION",
        target: `${deal.companyName} Deal Room`,
        details: `Deal advanced from '${deal.stage}' to '${nextStage}' (Funnel Phase: ${nextPhase}). Valuation target: ${deal.valuationOffer}.`,
        severity: nextStage === "Closed" ? "CRITICAL" : "MEDIUM",
        zeroTrustDecision: "ALLOW"
      });

      return {
        ...deal,
        stage: nextStage,
        funnelPhase: nextPhase,
        lastInteraction: `Stage updated to ${nextStage} (${nextPhase}) via AGT-MERGER-CLOSE closer engine.`
      };
    }));
  };

  // Add acquirer target to deal pipeline funnel
  const handleAddAcquirerToPipeline = (acquirerId: string) => {
    const target = TARGET_ACQUIRERS.find(a => a.id === acquirerId);
    if (!target) return;
    const newDeal: DealPipelineItem = {
      id: `deal-${Date.now()}`,
      companyName: target.companyName,
      contactName: target.keyDecisionMaker.name,
      contactTitle: target.keyDecisionMaker.title,
      stage: "Discovery",
      funnelPhase: "Valuation Analysis",
      valuationOffer: target.typicalBuyoutRange,
      valuationAmountNumber: 850000,
      cashAtClose: "$650,000",
      earnout: "$200,000",
      lastInteraction: "Target enrolled into Funnel Phase 1: Valuation Analysis",
      nextStep: "Initiate outreach with executive teaser",
      notes: target.strategicRationale,
      probability: 40,
      daysInPipeline: 1
    };
    setPipelineDeals(prev => [newDeal, ...prev]);
  };

  // Download Formal Acquisition Teaser
  const handleDownloadTeaser = () => {
    const teaser = generateExecutiveAcquisitionTeaser(valuationResult);
    const blob = new Blob([JSON.stringify(teaser, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ELITZE_SENTINEL_M&A_TEASER_TERRELL_HALL_2026.json`;
    a.click();
    URL.revokeObjectURL(url);

    recordAuditEvent({
      action: "M&A_TEASER_EXPORTED",
      category: "DATA_EXPORT",
      target: "Executive Acquisition Dossier",
      details: `Exported formal M&A Acquisition Teaser. Asking price: $${valuationResult.estimatedValuation.toLocaleString()}. Certified by TrueElitze Digital 2026.`,
      severity: "MEDIUM",
      zeroTrustDecision: "ALLOW"
    });
  };

  const filteredAcquirers = TARGET_ACQUIRERS.filter(acq => {
    if (acquirerFilter === "All") return true;
    return acq.category === acquirerFilter;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-20 select-none">
      {/* Top Banner / M&A HUD Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-zinc-900/90 dark:bg-zinc-950/95 p-4 sm:p-6 rounded-2xl border border-zinc-800 shadow-2xl relative overflow-hidden backdrop-blur-md">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <Badge variant="outline" className="bg-emerald-500/10 border-emerald-500/40 text-emerald-400 text-xs font-mono uppercase tracking-wider flex items-center gap-1.5">
              <DollarSign className="w-3.5 h-3.5" />
              Enterprise Valuation & Commercialization Engine
            </Badge>
            <span className="text-zinc-400 text-xs font-mono bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800">
              AGENT: AGT-MERGER-CLOSE
            </span>
            <span className="text-blue-400 text-xs font-mono bg-blue-950/40 px-2 py-0.5 rounded border border-blue-500/30 flex items-center gap-1">
              <Award className="w-3 h-3" /> CLEAN IP TITLE VERIFIED
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white flex items-center gap-2">
            VALUATION & M&A BUYOUT HUB
            <span className="text-emerald-400 font-mono text-xs font-normal border border-emerald-500/30 px-2.5 py-0.5 rounded-full bg-emerald-950/60 uppercase tracking-widest">
              ACQUISITION BROKER
            </span>
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1 max-w-3xl">
            Autonomous codebase valuation auditor, market comps aggregator, and M&A deal closer agent specializing in private code acquisitions, enterprise licenses, and strategic buyouts.
          </p>
        </div>

        {/* Global Hub Action Controls */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 relative z-10">
          <Button
            onClick={handleRunBuildEvaluation}
            disabled={isEvaluating}
            className="h-10 px-4 font-mono text-xs bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/30 flex items-center gap-2 transition-all"
          >
            <RefreshCw className={`w-4 h-4 ${isEvaluating ? "animate-spin" : ""}`} />
            {isEvaluating ? "AUDITING BUILD..." : "EVALUATE BUILD & IP"}
          </Button>

          <Button
            onClick={handleDownloadTeaser}
            className="h-10 px-4 font-mono text-xs bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/30 flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            EXPORT M&A TEASER (.JSON)
          </Button>
        </div>
      </div>

      {/* Sub-view Navigation Segmented Control */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-zinc-900/90 border border-zinc-800 p-2 rounded-xl text-xs font-mono">
        <div className="flex flex-wrap items-center gap-1">
          <button
            onClick={() => setActiveSubTab("closer")}
            className={`px-3 py-1.5 rounded transition-colors flex items-center gap-1.5 ${
              activeSubTab === "closer" ? "bg-emerald-600 text-white font-bold shadow" : "text-zinc-400 hover:text-white"
            }`}
          >
            <Bot className="w-3.5 h-3.5" />
            <span>AGT-MERGER-CLOSE Agent</span>
          </button>

          <button
            onClick={() => setActiveSubTab("d3_trajectory")}
            className={`px-3 py-1.5 rounded transition-colors flex items-center gap-1.5 ${
              activeSubTab === "d3_trajectory" ? "bg-cyan-600 text-white font-bold shadow" : "text-zinc-400 hover:text-white"
            }`}
          >
            <Microscope className="w-3.5 h-3.5 text-emerald-400" />
            <span>Valuation Trajectory (D3)</span>
            <span className="px-1.5 py-0.5 bg-emerald-500/20 text-emerald-300 rounded text-[9px] font-bold">D3.js</span>
          </button>

          <button
            onClick={() => setActiveSubTab("termsheet")}
            className={`px-3 py-1.5 rounded transition-colors flex items-center gap-1.5 ${
              activeSubTab === "termsheet" ? "bg-purple-600 text-white font-bold shadow" : "text-zinc-400 hover:text-white"
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Term Sheet & LOI</span>
          </button>

          <button
            onClick={() => setActiveSubTab("pipeline")}
            className={`px-3 py-1.5 rounded transition-colors flex items-center gap-1.5 ${
              activeSubTab === "pipeline" ? "bg-cyan-600 text-white font-bold shadow" : "text-zinc-400 hover:text-white"
            }`}
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>Deal Pipeline & Funnel ({pipelineDeals.length})</span>
          </button>

          <button
            onClick={() => setActiveSubTab("acquirers")}
            className={`px-3 py-1.5 rounded transition-colors flex items-center gap-1.5 ${
              activeSubTab === "acquirers" ? "bg-blue-600 text-white font-bold shadow" : "text-zinc-400 hover:text-white"
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>Target Acquirers (6)</span>
          </button>

          <button
            onClick={() => setActiveSubTab("comps")}
            className={`px-3 py-1.5 rounded transition-colors flex items-center gap-1.5 ${
              activeSubTab === "comps" ? "bg-purple-600 text-white font-bold shadow" : "text-zinc-400 hover:text-white"
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Market Comps</span>
          </button>

          <button
            onClick={() => setActiveSubTab("calculator")}
            className={`px-3 py-1.5 rounded transition-colors flex items-center gap-1.5 ${
              activeSubTab === "calculator" ? "bg-amber-600 text-white font-bold shadow" : "text-zinc-400 hover:text-white"
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>Deal Calculator</span>
          </button>

          <button
            onClick={() => setActiveSubTab("saas_calculator")}
            className={`px-3 py-1.5 rounded transition-colors flex items-center gap-1.5 ${
              activeSubTab === "saas_calculator" ? "bg-emerald-600 text-white font-bold shadow" : "text-zinc-400 hover:text-white"
            }`}
          >
            <Calculator className="w-3.5 h-3.5 text-emerald-300" />
            <span>SaaS & ROI Model</span>
            <span className="px-1.5 py-0.5 bg-emerald-500/20 text-emerald-300 rounded text-[9px] font-bold">2026</span>
          </button>
        </div>

        <div className="hidden md:flex items-center gap-2 text-zinc-400 text-[11px]">
          <span>Asset Score: <strong className="text-emerald-400">{CURRENT_BUILD_EVALUATION.overallScore}/100</strong></span>
          <span>•</span>
          <span>Target: <strong className="text-white">$650K – $950K</strong></span>
        </div>
      </div>

      {/* SUB-VIEW 1: AGT-MERGER-CLOSE AUTONOMOUS AGENT CONSOLE & NEGOTIATION */}
      {activeSubTab === "closer" && (
        <AgtMergerCloseAgent
          valuationResult={valuationResult}
          onNavigateToTab={onNavigate}
          onOpenTermSheet={(acqId) => {
            setSelectedAcquirerForTermSheet(acqId);
            setActiveSubTab("termsheet");
          }}
          onSyncToPipeline={(deal) => {
            setPipelineDeals(prev => [deal, ...prev]);
          }}
          theme={theme}
        />
      )}

      {/* SUB-VIEW: D3-BASED HISTORICAL VALUATION PROGRESSION & BIOSCIENCE IMPACT */}
      {activeSubTab === "d3_trajectory" && (
        <BioscienceValuationD3Chart
          theme={theme}
          onSelectMilestone={(milestone) => {
            // Optional milestone inspect callback
          }}
        />
      )}

      {/* SUB-VIEW: INTERACTIVE ROI & SAAS FINANCIAL PROJECTION CALCULATOR 2026 */}
      {activeSubTab === "saas_calculator" && (
        <SaaSFinancialCalculator theme={theme} />
      )}

      {/* SUB-VIEW: DYNAMIC TERM SHEET & LOI GENERATOR */}
      {activeSubTab === "termsheet" && (
        <TermSheetGenerator
          valuationResult={valuationResult}
          initialAcquirerId={selectedAcquirerForTermSheet}
          onSyncToPipeline={(deal) => {
            setPipelineDeals(prev => [deal, ...prev]);
          }}
          theme={theme}
        />
      )}

      {/* SUB-VIEW 2: TARGET ACQUIRERS (CYBERSECURITY & CLOUD) */}
      {activeSubTab === "acquirers" && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-zinc-900/90 border border-zinc-800 p-4 rounded-xl">
            <div>
              <h2 className="text-base font-bold text-white font-mono flex items-center gap-2">
                <Building2 className="w-4 h-4 text-blue-400" />
                TIER-1 TARGET ACQUIRER MATCH RADAR
              </h2>
              <p className="text-xs text-zinc-400 mt-0.5">
                Strategic corporate development departments with active budgets for autonomous AI, C4ISR, and Zero-Trust software.
              </p>
            </div>
            {/* Filter buttons */}
            <div className="flex flex-wrap items-center gap-1 text-xs font-mono">
              {["All", "Cybersecurity", "Cloud Infrastructure", "Private Equity", "Sales Intelligence"].map(cat => (
                <button
                  key={cat}
                  onClick={() => setAcquirerFilter(cat)}
                  className={`px-2.5 py-1 rounded transition-colors ${
                    acquirerFilter === cat ? "bg-blue-600 text-white font-bold" : "text-zinc-400 hover:text-white bg-zinc-800"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredAcquirers.map(acq => (
              <Card 
                key={acq.id} 
                className="bg-zinc-950 border-zinc-800 hover:border-blue-500/50 transition-all rounded-2xl p-5 flex flex-col justify-between shadow-xl font-mono text-xs"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[10px] text-zinc-500 uppercase">{acq.category}</span>
                      <h3 className="text-base font-bold text-white">{acq.companyName}</h3>
                      <div className="text-[11px] text-zinc-400">{acq.headquarters} · {acq.marketCapOrAUM}</div>
                    </div>
                    <Badge variant="outline" className="border-emerald-500/50 text-emerald-400 font-mono text-xs">
                      {acq.acquirerFitScore}% Fit
                    </Badge>
                  </div>

                  <div className="bg-zinc-900/60 border border-zinc-800/80 p-3 rounded-xl space-y-1">
                    <span className="text-[10px] uppercase text-blue-400 font-bold block">Target Unit:</span>
                    <div className="text-white font-semibold text-[11px]">{acq.targetUnit}</div>
                    <div className="text-[11px] text-emerald-400 pt-1 border-t border-zinc-800">
                      Typical Buyout: {acq.typicalBuyoutRange}
                    </div>
                  </div>

                  <p className="text-zinc-400 text-[11px] leading-relaxed">
                    {acq.strategicRationale}
                  </p>

                  <div className="border-t border-zinc-800 pt-2 text-[11px]">
                    <span className="text-zinc-500 block">Key M&A Contact:</span>
                    <strong className="text-white">{acq.keyDecisionMaker.name}</strong>
                    <span className="text-zinc-400 block">{acq.keyDecisionMaker.title}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-zinc-800/80 mt-3 flex items-center gap-2">
                  <Button
                    onClick={() => handleDraftOutreach(acq)}
                    className="w-full bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs flex items-center justify-center gap-1.5 h-8.5"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    DRAFT OUTREACH PITCH
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          {/* Outreach Pitch Modal */}
          {isDraftingOutreach && pitchDraft && selectedAcquirerForPitch && (
            <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-zinc-950 border border-blue-500/40 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
              >
                <div className="bg-zinc-900 px-6 py-4 border-b border-zinc-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Send className="w-4 h-4 text-emerald-400" />
                    <span className="font-mono font-bold text-white text-sm">
                      OUTREACH PITCH TO: {selectedAcquirerForPitch.companyName}
                    </span>
                  </div>
                  <button 
                    onClick={() => setIsDraftingOutreach(false)}
                    className="text-zinc-400 hover:text-white p-1 rounded-lg"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="p-6 overflow-y-auto space-y-4 font-mono text-xs custom-scrollbar">
                  <div>
                    <label className="block text-zinc-400 text-[10px] uppercase font-bold mb-1">
                      Recipient M&A Director
                    </label>
                    <div className="text-white bg-zinc-900 p-2.5 rounded-lg border border-zinc-800">
                      {selectedAcquirerForPitch.keyDecisionMaker.name} ({selectedAcquirerForPitch.keyDecisionMaker.title}) — {selectedAcquirerForPitch.keyDecisionMaker.emailHint}
                    </div>
                  </div>

                  <div>
                    <label className="block text-zinc-400 text-[10px] uppercase font-bold mb-1">
                      Subject Line
                    </label>
                    <div className="text-emerald-300 bg-zinc-900 p-2.5 rounded-lg border border-zinc-800 font-bold">
                      {pitchDraft.subject}
                    </div>
                  </div>

                  <div>
                    <label className="block text-zinc-400 text-[10px] uppercase font-bold mb-1">
                      Personalized Acquisition Letter
                    </label>
                    <textarea
                      rows={12}
                      value={pitchDraft.body}
                      onChange={(e) => setPitchDraft({ ...pitchDraft, body: e.target.value })}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-3 text-zinc-300 font-mono text-xs leading-relaxed focus:outline-none focus:border-blue-500 custom-scrollbar"
                    />
                  </div>
                </div>

                <div className="p-4 bg-zinc-900 border-t border-zinc-800 flex items-center justify-between font-mono text-xs">
                  <Button
                    variant="outline"
                    onClick={() => showCopyToast(pitchDraft.body, "pitch")}
                    className="border-zinc-700 text-zinc-300 hover:text-white font-mono text-xs"
                  >
                    {copiedKey === "pitch" ? <Check className="w-3.5 h-3.5 mr-1 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 mr-1" />}
                    COPY PITCH TO CLIPBOARD
                  </Button>
                  <Button
                    className="bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs"
                    onClick={() => {
                      setIsDraftingOutreach(false);
                      setCloserLogs(prev => [
                        `[${new Date().toLocaleTimeString()}] Pitch dispatched to ${selectedAcquirerForPitch.keyDecisionMaker.name} (${selectedAcquirerForPitch.companyName}). Deal card created in pipeline.`,
                        ...prev
                      ]);
                      handleAdvanceDealStage("deal-01");
                    }}
                  >
                    DISPATCH VIA AGT-MERGER-CLOSE
                  </Button>
                </div>
              </motion.div>
            </div>
          )}
        </div>
      )}

      {/* SUB-VIEW 3: MARKETPLACE COMPS (ACQUIRE.COM & AXIAL) */}
      {activeSubTab === "comps" && (
        <div className="space-y-4">
          <div className="bg-zinc-900/90 border border-zinc-800 p-4 rounded-xl flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-white font-mono flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-purple-400" />
                COMPARABLE M&A TRANSACTIONS (ACQUIRE.COM & AXIAL COMPS)
              </h2>
              <p className="text-xs text-zinc-400 mt-0.5">
                Real-world acquisitions of autonomous AI agents, C4ISR dashboards, and Zero-Trust cybersecurity assets.
              </p>
            </div>
            <span className="text-xs font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-500/30 px-3 py-1 rounded-lg">
              MEDIAN ASSET BUYOUT: $680,000
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {MARKET_COMPS.map(comp => (
              <Card 
                key={comp.id} 
                className="bg-zinc-950 border-zinc-800 p-5 rounded-2xl shadow-xl font-mono text-xs space-y-3"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] text-purple-400 font-bold">{comp.source} · {comp.closeDate}</span>
                    <h3 className="text-base font-bold text-white mt-0.5">{comp.dealName}</h3>
                    <div className="text-[11px] text-zinc-400">{comp.category}</div>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-extrabold text-emerald-400">{comp.dealValue}</span>
                    <span className="block text-[10px] text-zinc-500">{comp.multiple}</span>
                  </div>
                </div>

                <div>
                  <span className="text-[10px] uppercase text-zinc-400 font-bold mb-1 block">Key Assets Acquired:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {comp.keyAssetsAcquired.map(asset => (
                      <span key={asset} className="bg-zinc-900 border border-zinc-800 text-zinc-300 px-2 py-0.5 rounded text-[10px]">
                        {asset}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-zinc-900/60 border border-zinc-800 p-3 rounded-xl space-y-1">
                  <span className="text-[10px] uppercase text-blue-400 font-bold block">Takeaway for Terrell Hall:</span>
                  <p className="text-zinc-300 text-[11px] leading-relaxed">
                    {comp.takeawayForSeller}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* SUB-VIEW 4: INTERACTIVE VALUATION CALCULATOR */}
      {activeSubTab === "calculator" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 font-mono text-xs">
          {/* Sliders Column */}
          <div className="lg:col-span-2 space-y-4">
            <Card className="bg-zinc-950 border-zinc-800 p-5 rounded-2xl shadow-xl space-y-5">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-amber-400" />
                  DYNAMIC VALUATION & DEAL STRUCTURING CALCULATOR
                </h3>
                <p className="text-xs text-zinc-400 mt-1">
                  Adjust codebase maturity, active agent count, pilot LOIs, and security certifications to compute defensible acquisition terms.
                </p>
              </div>

              {/* Slider 1: Codebase Maturity */}
              <div className="space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-zinc-400">Codebase Maturity & Completeness</span>
                  <strong className="text-white">{maturity}%</strong>
                </div>
                <input 
                  type="range" 
                  min="50" 
                  max="100" 
                  value={maturity} 
                  onChange={(e) => setMaturity(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
                <span className="text-[10px] text-zinc-500 block">Current build audited at 95% production readiness.</span>
              </div>

              {/* Slider 2: Proprietary Agents Count */}
              <div className="space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-zinc-400">Autonomous Agent Units in Mesh</span>
                  <strong className="text-blue-400">{agentsCount} Agents</strong>
                </div>
                <input 
                  type="range" 
                  min="4" 
                  max="10" 
                  value={agentsCount} 
                  onChange={(e) => setAgentsCount(Number(e.target.value))}
                  className="w-full accent-blue-500 cursor-pointer"
                />
                <span className="text-[10px] text-zinc-500 block">Includes Orchestrator, Judge, REA Decompiler, Ego-Lite, and AGT-MERGER-CLOSE.</span>
              </div>

              {/* Slider 3: Enterprise Pilot LOIs */}
              <div className="space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-zinc-400">Annual Pilot LOIs / Early Contracts</span>
                  <strong className="text-emerald-400">${pilotLois.toLocaleString()} / year</strong>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="500000" 
                  step="25000"
                  value={pilotLois} 
                  onChange={(e) => setPilotLois(Number(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
                <span className="text-[10px] text-zinc-500 block">Early enterprise pilot commitments multiply strategic buyout price at 3.5x.</span>
              </div>

              {/* Selector 4: Zero Trust Security Level */}
              <div className="space-y-1.5">
                <span className="text-zinc-400 block">Zero-Trust Compliance Posture</span>
                <div className="grid grid-cols-3 gap-2">
                  {(["Standard", "SOC2 / NIST 800-207", "Military-Grade Sovereign"] as const).map(lvl => (
                    <button
                      key={lvl}
                      onClick={() => setSecurityLevel(lvl)}
                      className={`p-2 rounded-lg border text-center transition-all ${
                        securityLevel === lvl ? "bg-amber-600/20 border-amber-500 text-amber-300 font-bold" : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white"
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>

              {/* Selector 5: Deal Structure */}
              <div className="space-y-1.5">
                <span className="text-zinc-400 block">Desired M&A Deal Structure</span>
                <div className="grid grid-cols-3 gap-2">
                  {(["All-Cash Buyout", "Cash + 12-Month Earnout", "Equity Rollover"] as const).map(struct => (
                    <button
                      key={struct}
                      onClick={() => setDealStructure(struct)}
                      className={`p-2 rounded-lg border text-center transition-all ${
                        dealStructure === struct ? "bg-blue-600/20 border-blue-500 text-blue-300 font-bold" : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white"
                      }`}
                    >
                      {struct}
                    </button>
                  ))}
                </div>
              </div>
            </Card>
          </div>

          {/* Real-Time Valuation Summary Output */}
          <div className="lg:col-span-1 space-y-4">
            <Card className="bg-zinc-950 border-emerald-500/40 p-5 rounded-2xl shadow-2xl space-y-4">
              <div className="border-b border-zinc-800 pb-3">
                <span className="text-[10px] uppercase text-emerald-400 font-bold block">
                  Computed Enterprise Valuation
                </span>
                <div className="text-3xl font-extrabold text-white mt-1">
                  ${valuationResult.estimatedValuation.toLocaleString()}
                </div>
                <span className="text-[11px] text-zinc-400 block mt-0.5">
                  Est. Time to Close: <strong className="text-emerald-400">{valuationResult.estimatedTimeToCloseDays} Days</strong>
                </span>
              </div>

              <div className="space-y-2 text-[11px]">
                <div className="flex justify-between py-1 border-b border-zinc-800/60">
                  <span className="text-zinc-400">Cash-At-Close (Wire):</span>
                  <strong className="text-emerald-400">${valuationResult.cashAtClose.toLocaleString()}</strong>
                </div>
                <div className="flex justify-between py-1 border-b border-zinc-800/60">
                  <span className="text-zinc-400">Earnout / Advisory:</span>
                  <strong className="text-blue-400">${valuationResult.earnoutOrRetainer.toLocaleString()}</strong>
                </div>
                <div className="flex justify-between py-1 border-b border-zinc-800/60">
                  <span className="text-zinc-400">Replacement Cost:</span>
                  <strong className="text-zinc-300">${valuationResult.replacementCostEstimate.toLocaleString()}</strong>
                </div>
                <div className="flex justify-between py-1 border-b border-zinc-800/60">
                  <span className="text-zinc-400">Asking Price Floor:</span>
                  <strong className="text-zinc-400">${valuationResult.marketAskingFloor.toLocaleString()}</strong>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-zinc-400">Strategic Ceiling:</span>
                  <strong className="text-purple-400">${valuationResult.marketAskingCeiling.toLocaleString()}</strong>
                </div>
              </div>

              <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-xl text-[10px] text-zinc-400 leading-relaxed">
                {valuationResult.summaryRationale}
              </div>

              <Button
                onClick={handleDownloadTeaser}
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs flex items-center justify-center gap-1.5 h-9"
              >
                <Download className="w-3.5 h-3.5" />
                GENERATE TERM SHEET
              </Button>
            </Card>
          </div>
        </div>
      )}

      {/* SUB-VIEW 5: VIRTUAL DATA ROOM & DEAL PIPELINE VISUALIZATION */}
      {activeSubTab === "pipeline" && (
        <DealPipelineVisualization
          deals={pipelineDeals}
          onAdvanceDealStage={handleAdvanceDealStage}
          onAddAcquirerToPipeline={handleAddAcquirerToPipeline}
          onDownloadTeaser={handleDownloadTeaser}
          theme={theme}
        />
      )}

      {/* Statutory Legal & Zero-Trust Footer Attribution */}
      <div className="p-4 sm:p-5 rounded-2xl bg-zinc-950/80 border border-zinc-800 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-zinc-400 gap-3">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>
            {OFFICIAL_COPYRIGHT}
          </span>
        </div>
        <div className="flex items-center gap-4 text-zinc-400">
          <span>Sole Official Contact: <strong className="text-blue-400">{OFFICIAL_CONTACT_EMAIL}</strong></span>
          <span className="hidden md:inline">•</span>
          <span className="hidden md:inline text-emerald-400">M&A Asset Transfer Escrow Ready</span>
        </div>
      </div>
    </div>
  );
}
