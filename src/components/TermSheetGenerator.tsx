// src/components/TermSheetGenerator.tsx
// Dynamic Term Sheet & Letter of Intent (LOI) Document Generator
// Copyright © 2026 Terrell Hall TrueElitze Digital. All Rights Reserved.
// Sole Official Contact: tsh_cook@hotmail.com

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  FileText,
  Download,
  Printer,
  Copy,
  Check,
  Building2,
  DollarSign,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Sparkles,
  ArrowRight,
  Send,
  Eye,
  Sliders,
  Briefcase,
  Layers,
  Lock
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/Card";
import { Button } from "./ui/Button";
import { Badge } from "./ui/Badge";
import {
  ValuationCalculationResult,
  AcquirerTarget,
  TARGET_ACQUIRERS,
  TermSheetDraft,
  generateInitialTermSheet,
  DealPipelineItem
} from "../data/valuationData";
import { recordAuditEvent } from "../data/auditTrailData";
import { OFFICIAL_COPYRIGHT, OFFICIAL_CONTACT_EMAIL } from "../data/authSecurityData";

interface TermSheetGeneratorProps {
  valuationResult: ValuationCalculationResult;
  initialAcquirerId?: string;
  onSyncToPipeline?: (deal: DealPipelineItem) => void;
  theme?: "light" | "dark";
}

export default function TermSheetGenerator({
  valuationResult,
  initialAcquirerId,
  onSyncToPipeline,
  theme = "dark"
}: TermSheetGeneratorProps) {
  // Select initial acquirer
  const defaultAcquirer = TARGET_ACQUIRERS.find(a => a.id === initialAcquirerId) || TARGET_ACQUIRERS[0];
  const [selectedAcquirerId, setSelectedAcquirerId] = useState<string>(defaultAcquirer.id);
  const selectedAcquirer = TARGET_ACQUIRERS.find(a => a.id === selectedAcquirerId) || defaultAcquirer;

  // Active View Mode: "edit" | "preview"
  const [viewMode, setViewMode] = useState<"edit" | "preview">("preview");

  // Term Sheet Draft State
  const [draft, setDraft] = useState<TermSheetDraft>(() => generateInitialTermSheet(valuationResult, selectedAcquirer));

  // Copy / Export Toast Feedback
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const showCopyToast = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  // Switch Buyer Target and re-populate draft
  const handleBuyerChange = (acqId: string) => {
    setSelectedAcquirerId(acqId);
    const acq = TARGET_ACQUIRERS.find(a => a.id === acqId);
    if (!acq) return;

    setDraft(prev => ({
      ...prev,
      buyerName: acq.companyName,
      buyerEntity: `${acq.companyName}, Inc. and its M&A Corporate Development affiliate`,
      buyerContactName: acq.keyDecisionMaker.name,
      buyerContactTitle: acq.keyDecisionMaker.title
    }));
  };

  // Apply Deal Structure Preset
  const handleApplyPreset = (preset: "standard" | "floor" | "earnout" | "pilots") => {
    if (preset === "standard") {
      setDraft(prev => ({
        ...prev,
        purchasePriceTotal: valuationResult.estimatedValuation,
        cashAtClose: valuationResult.cashAtClose,
        earnoutOrRetainer: valuationResult.earnoutOrRetainer,
        escrowHoldbackAmount: Math.round(valuationResult.cashAtClose * 0.10),
        exclusivityDays: 45,
        customNotes: "Standard strategic acquisition structure grounded in audited 96/100 enterprise readiness score."
      }));
      showToast("Applied Standard Strategic Acquisition terms.");
    } else if (preset === "floor") {
      setDraft(prev => ({
        ...prev,
        purchasePriceTotal: valuationResult.marketAskingFloor,
        cashAtClose: valuationResult.marketAskingFloor,
        earnoutOrRetainer: 0,
        escrowHoldbackAmount: 0,
        exclusivityDays: 21,
        customNotes: "Accelerated all-cash asset buyout floor. 100% wire transfer at close with zero earnout conditions."
      }));
      showToast("Applied All-Cash Pre-Revenue Floor terms ($275K).");
    } else if (preset === "earnout") {
      const balancedTotal = Math.round((valuationResult.estimatedValuation * 1.15) / 5000) * 5000;
      const balancedCash = Math.round((balancedTotal * 0.65) / 5000) * 5000;
      const balancedEarnout = balancedTotal - balancedCash;
      setDraft(prev => ({
        ...prev,
        purchasePriceTotal: balancedTotal,
        cashAtClose: balancedCash,
        earnoutOrRetainer: balancedEarnout,
        escrowHoldbackAmount: Math.round(balancedCash * 0.10),
        exclusivityDays: 60,
        customNotes: "Performance-leveraged earnout package with higher total consideration contingent upon platform scale."
      }));
      showToast("Applied Cash + Performance Earnout structure.");
    } else if (preset === "pilots") {
      const pilotTotal = Math.round((valuationResult.marketAskingCeiling) / 5000) * 5000;
      const pilotCash = Math.round((pilotTotal * 0.85) / 5000) * 5000;
      setDraft(prev => ({
        ...prev,
        purchasePriceTotal: pilotTotal,
        cashAtClose: pilotCash,
        earnoutOrRetainer: pilotTotal - pilotCash,
        escrowHoldbackAmount: Math.round(pilotCash * 0.10),
        exclusivityDays: 45,
        customNotes: "Strategic tier-1 buyer package including early pilot pipeline conversion rights."
      }));
      showToast("Applied Strategic Ceiling with Pilots structure.");
    }
  };

  // Toggle Included Asset Item
  const handleToggleAsset = (item: string) => {
    setDraft(prev => {
      const exists = prev.includedAssets.includes(item);
      return {
        ...prev,
        includedAssets: exists
          ? prev.includedAssets.filter(i => i !== item)
          : [...prev.includedAssets, item]
      };
    });
  };

  // Generate plain text / markdown representation of LOI
  const generateDocumentText = () => {
    return `# ${draft.documentTitle}
Effective Date: ${draft.effectiveDate}
Document ID: ${draft.id}

PARTIES TO TRANSACTION:
• SELLER: ${draft.sellerName}, Chief Architect & Sole Owner of ${draft.sellerEntity}
• SELLER CONTACT: ${draft.sellerContactEmail} (Official Sole Contact Channel)
• STATUTORY REGISTRATION: ${draft.statutoryCopyright}
• BUYER: ${draft.buyerEntity}
• BUYER PRINCIPAL: ${draft.buyerContactName}, ${draft.buyerContactTitle}

--------------------------------------------------------------------------------
ARTICLE I: TRANSACTION STRUCTURE & PURCHASE CONSIDERATION
1.1 Asset Purchase: Buyer intends to acquire 100% full legal and beneficial title to all software codebases, system architectures, and intellectual property assets constituting ELITZE SENTINEL FRONTIER OOS.
1.2 Total Purchase Price: $${draft.purchasePriceTotal.toLocaleString()} USD
    (a) Guaranteed Cash-at-Close: $${draft.cashAtClose.toLocaleString()} USD (Wire Transfer via Escrow.com at Closing)
    (b) Advisory / Performance Consideration: $${draft.earnoutOrRetainer.toLocaleString()} USD (12-Month Structure)
    (c) Escrow Indemnity Holdback: $${draft.escrowHoldbackAmount.toLocaleString()} USD (Released after 90 days)

--------------------------------------------------------------------------------
ARTICLE II: SCHEDULE OF ACQUIRED INTELLECTUAL PROPERTY ASSETS
The transaction includes 100% ownership and clean chain of title to:
${draft.includedAssets.map((asset, idx) => `  ${idx + 1}. ${asset}`).join("\n")}

--------------------------------------------------------------------------------
ARTICLE III: EXCLUDED LIABILITIES
Buyer shall not assume, and Seller shall retain, all liabilities of Seller of any kind, character, or description:
${draft.excludedLiabilities.map((liab, idx) => `  ${idx + 1}. ${liab}`).join("\n")}

--------------------------------------------------------------------------------
ARTICLE IV: EXCLUSIVITY & CONFIDENTIAL DUE DILIGENCE
4.1 Exclusivity: In consideration of the substantial expense to be incurred by Buyer in evaluating the acquisition, Seller agrees that for a period of ${draft.exclusivityDays} days following execution, Seller shall not solicit or negotiate any alternative acquisition transaction.
4.2 Technical Confirmatory Diligence: Buyer shall complete confirmatory code review of the 18,450 lines of TypeScript, NIST SP 800-207 Zero-Trust cryptographic audit trails, and multi-agent mesh within 14 business days.

--------------------------------------------------------------------------------
ARTICLE V: TRANSITION SERVICES & FOUNDER COMMITMENT
Seller (${draft.sellerName}) shall provide up to ${draft.transitionPeriodDays} days of remote technical onboarding and architecture advisory to Buyer's engineering division at no additional charge.

--------------------------------------------------------------------------------
ARTICLE VI: CONDITIONS PRECEDENT TO CLOSING
${draft.keyConditionsToClose.map((cond, idx) => `  ${idx + 1}. ${cond}`).join("\n")}

--------------------------------------------------------------------------------
ARTICLE VII: GOVERNING LAW & LEGAL EFFECT
This Letter of Intent constitutes an expression of mutual intent. The provisions of Articles IV (Exclusivity) and VII (Governing Law) shall be legally binding upon execution. This document shall be governed by the laws of ${draft.governingLawJurisdiction}.

--------------------------------------------------------------------------------
COUNTER-SIGNATURES & ACKNOWLEDGEMENT

SELLER:
Signature: _____________________________________
Name: ${draft.sellerName}
Title: Founder & Chief Architect, ${draft.sellerEntity}
Sole Official Email: ${draft.sellerContactEmail}
Date: ________________________

BUYER:
Signature: _____________________________________
Name: ${draft.buyerContactName}
Title: ${draft.buyerContactTitle}
Representing: ${draft.buyerEntity}
Date: ________________________
`;
  };

  // Export as Markdown File
  const handleExportMarkdown = () => {
    const text = generateDocumentText();
    const blob = new Blob([text], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `TERM_SHEET_LOI_${draft.buyerName.replace(/\s+/g, "_")}_2026.md`;
    a.click();
    URL.revokeObjectURL(url);

    showToast("Exported formal Term Sheet LOI (.md).");
    recordAuditEvent({
      action: "TERM_SHEET_LOI_EXPORTED",
      category: "DATA_EXPORT",
      target: `${draft.buyerName} Term Sheet Document`,
      details: `Generated formal Letter of Intent for $${draft.purchasePriceTotal.toLocaleString()} ($${draft.cashAtClose.toLocaleString()} Cash-at-Close).`,
      severity: "LOW",
      zeroTrustDecision: "ALLOW"
    });
  };

  // Export as Structured JSON
  const handleExportJson = () => {
    const payload = {
      ...draft,
      statutoryAttestation: OFFICIAL_COPYRIGHT,
      authorizedContact: OFFICIAL_CONTACT_EMAIL,
      generatedTimestamp: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `TERM_SHEET_LOI_${draft.buyerName.replace(/\s+/g, "_")}_2026.json`;
    a.click();
    URL.revokeObjectURL(url);

    showToast("Exported structured Term Sheet JSON.");
  };

  // Print Document
  const handlePrint = () => {
    window.print();
    recordAuditEvent({
      action: "TERM_SHEET_PRINT_TRIGGERED",
      category: "DATA_EXPORT",
      target: `${draft.buyerName} Term Sheet Document`,
      details: "Printed formal Letter of Intent document.",
      severity: "LOW",
      zeroTrustDecision: "ALLOW"
    });
  };

  // Push LOI to Pipeline
  const handlePushToPipeline = () => {
    const dealItem: DealPipelineItem = {
      id: `deal-loi-${Date.now()}`,
      companyName: draft.buyerName,
      contactName: draft.buyerContactName,
      contactTitle: draft.buyerContactTitle,
      stage: "LOI Received",
      funnelPhase: "Closing/LOI Phase",
      valuationOffer: `$${draft.purchasePriceTotal.toLocaleString()} LOI`,
      valuationAmountNumber: draft.purchasePriceTotal,
      cashAtClose: `$${draft.cashAtClose.toLocaleString()}`,
      earnout: `$${draft.earnoutOrRetainer.toLocaleString()}`,
      lastInteraction: `Formal Letter of Intent (LOI) drafted and ready for closing via Escrow.com.`,
      nextStep: "Countersign LOI; commence 45-day exclusivity confirmatory diligence",
      notes: draft.customNotes || "Turnkey clean IP asset purchase agreement.",
      probability: 90,
      daysInPipeline: 1
    };

    if (onSyncToPipeline) {
      onSyncToPipeline(dealItem);
    }

    showToast(`Pushed LOI for ${draft.buyerName} directly into Deal Pipeline Phase 3 (Closing/LOI Phase).`);
    recordAuditEvent({
      action: "LOI_PUSHED_TO_PIPELINE",
      category: "STATE_TRANSITION",
      target: `${draft.buyerName} LOI`,
      details: `Enrolled formal LOI with $${draft.cashAtClose.toLocaleString()} Cash-at-Close into Closing/LOI Phase.`,
      severity: "CRITICAL",
      zeroTrustDecision: "ALLOW"
    });
  };

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed top-20 right-6 z-50 bg-zinc-900 border border-emerald-500/50 text-emerald-400 px-4 py-2.5 rounded-xl shadow-2xl font-mono text-xs flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header Bar */}
      <div className="bg-zinc-900/90 border border-zinc-800 p-5 rounded-2xl shadow-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-purple-950/60 border border-purple-500/40 flex items-center justify-center text-purple-400 shadow-inner">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-purple-400 font-bold">
                  Legal M&A Documentation
                </span>
                <span className="text-zinc-600">•</span>
                <span className="text-[10px] font-mono text-zinc-400">Formal LOI Engine</span>
              </div>
              <h2 className="text-lg font-bold text-white font-mono flex items-center gap-2">
                DYNAMIC TERM SHEET & LOI GENERATOR
              </h2>
            </div>
          </div>
          <p className="text-xs text-zinc-400 mt-2 max-w-2xl leading-relaxed font-mono">
            Draft, customize, and export formal non-binding Letter of Intent (LOI) documents and Asset Purchase Term Sheets bound to real-time system valuation data.
          </p>
        </div>

        {/* Global Financial High-Water Badges */}
        <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
          <div className="bg-zinc-950 border border-zinc-800 px-3.5 py-1.5 rounded-xl">
            <span className="text-[10px] text-zinc-500 block uppercase">Draft Purchase Price</span>
            <strong className="text-white">${draft.purchasePriceTotal.toLocaleString()}</strong>
          </div>
          <div className="bg-zinc-950 border border-emerald-500/40 px-3.5 py-1.5 rounded-xl">
            <span className="text-[10px] text-emerald-400 block uppercase">Cash at Close</span>
            <strong className="text-emerald-300">${draft.cashAtClose.toLocaleString()}</strong>
          </div>
          <div className="bg-zinc-950 border border-zinc-800 px-3.5 py-1.5 rounded-xl">
            <span className="text-[10px] text-zinc-500 block uppercase">Exclusivity</span>
            <strong className="text-cyan-400">{draft.exclusivityDays} Days</strong>
          </div>
        </div>
      </div>

      {/* Control Bar: Buyer Switcher, Presets & Mode Toggle */}
      <div className="bg-zinc-950 border border-zinc-800 p-4 rounded-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-3 font-mono text-xs">
        {/* Buyer Selection */}
        <div className="flex items-center gap-2 w-full md:w-auto">
          <span className="text-zinc-500 text-[11px] uppercase flex items-center gap-1">
            <Building2 className="w-3.5 h-3.5" /> Buyer:
          </span>
          <select
            value={selectedAcquirerId}
            onChange={(e) => handleBuyerChange(e.target.value)}
            className="bg-zinc-900 border border-zinc-800 rounded-lg p-2 text-white font-mono text-xs focus:outline-none focus:border-purple-500"
          >
            {TARGET_ACQUIRERS.map(acq => (
              <option key={acq.id} value={acq.id}>
                {acq.companyName} ({acq.keyDecisionMaker.name})
              </option>
            ))}
          </select>
        </div>

        {/* Strategic Deal Presets */}
        <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
          <span className="text-zinc-500 uppercase mr-1">Presets:</span>
          <button
            onClick={() => handleApplyPreset("standard")}
            className="px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 hover:border-purple-500/50 text-purple-300 transition-colors"
          >
            Standard M&A ($850K)
          </button>
          <button
            onClick={() => handleApplyPreset("floor")}
            className="px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 hover:border-blue-500/50 text-blue-300 transition-colors"
          >
            All-Cash Floor ($275K)
          </button>
          <button
            onClick={() => handleApplyPreset("earnout")}
            className="px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 hover:border-emerald-500/50 text-emerald-300 transition-colors"
          >
            Earnout Leverage
          </button>
          <button
            onClick={() => handleApplyPreset("pilots")}
            className="px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 hover:border-amber-500/50 text-amber-300 transition-colors"
          >
            Strategic Rollup
          </button>
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center bg-zinc-900 rounded-lg p-0.5 border border-zinc-800">
          <button
            onClick={() => setViewMode("preview")}
            className={`px-3 py-1 rounded transition-colors flex items-center gap-1.5 ${
              viewMode === "preview" ? "bg-purple-600 text-white font-bold shadow" : "text-zinc-400 hover:text-white"
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Formal Preview</span>
          </button>
          <button
            onClick={() => setViewMode("edit")}
            className={`px-3 py-1 rounded transition-colors flex items-center gap-1.5 ${
              viewMode === "edit" ? "bg-purple-600 text-white font-bold shadow" : "text-zinc-400 hover:text-white"
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>Edit Terms</span>
          </button>
        </div>
      </div>

      {/* VIEW MODE 1: FORMAL LOI LEGAL PREVIEW */}
      {viewMode === "preview" && (
        <div className="space-y-4">
          {/* Action Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-zinc-900/60 p-3 rounded-xl border border-zinc-800 font-mono text-xs">
            <div className="flex items-center gap-2 text-zinc-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Document Status: <strong className="text-white">Active Draft Ready for Execution</strong></span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => showCopyToast(generateDocumentText(), "loi-text")}
                className="border-zinc-700 text-zinc-300 hover:text-white font-mono text-xs"
              >
                {copiedKey === "loi-text" ? <Check className="w-3.5 h-3.5 mr-1 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 mr-1" />}
                COPY TEXT
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={handleExportMarkdown}
                className="border-zinc-700 text-zinc-300 hover:text-white font-mono text-xs"
              >
                <Download className="w-3.5 h-3.5 mr-1" />
                EXPORT .MD
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={handleExportJson}
                className="border-zinc-700 text-zinc-300 hover:text-white font-mono text-xs"
              >
                <Download className="w-3.5 h-3.5 mr-1" />
                EXPORT .JSON
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={handlePrint}
                className="border-zinc-700 text-zinc-300 hover:text-white font-mono text-xs"
              >
                <Printer className="w-3.5 h-3.5 mr-1" />
                PRINT / PDF
              </Button>

              <Button
                size="sm"
                onClick={handlePushToPipeline}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                PUSH TO PIPELINE (PHASE 3)
              </Button>
            </div>
          </div>

          {/* Formal Legal Document Sheet */}
          <Card className="bg-zinc-950 border border-zinc-800 p-8 sm:p-12 rounded-2xl shadow-2xl font-mono text-xs space-y-6 text-zinc-300 leading-relaxed max-w-4xl mx-auto border-t-4 border-t-purple-600">
            {/* Document Header */}
            <div className="text-center space-y-2 border-b border-zinc-800 pb-6">
              <span className="text-[10px] tracking-widest uppercase text-purple-400 font-bold block">
                CONFIDENTIAL M&A TERM SHEET
              </span>
              <h1 className="text-lg sm:text-xl font-bold text-white tracking-wide">
                {draft.documentTitle}
              </h1>
              <div className="text-[11px] text-zinc-500">
                Effective Date: {draft.effectiveDate} • Document Identifier: {draft.id}
              </div>
            </div>

            {/* Recitals and Parties */}
            <div className="space-y-3 text-[11px]">
              <h3 className="font-bold text-white uppercase text-xs tracking-wider border-b border-zinc-800/80 pb-1">
                Parties to the Transaction
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-zinc-900/60 rounded-xl border border-zinc-800/80">
                <div>
                  <span className="text-zinc-500 uppercase text-[10px] font-bold block">Seller Entity</span>
                  <strong className="text-white text-xs">{draft.sellerName}</strong>
                  <div className="text-zinc-400">Chief Architect & Sole Proprietor, {draft.sellerEntity}</div>
                  <div className="text-blue-400 text-[10px] mt-1">{draft.sellerContactEmail}</div>
                </div>

                <div>
                  <span className="text-zinc-500 uppercase text-[10px] font-bold block">Buyer Entity</span>
                  <strong className="text-white text-xs">{draft.buyerEntity}</strong>
                  <div className="text-zinc-400">Attention: {draft.buyerContactName}</div>
                  <div className="text-zinc-500 text-[10px] mt-1">{draft.buyerContactTitle}</div>
                </div>
              </div>
            </div>

            {/* Article I: Transaction Structure */}
            <div className="space-y-2.5 text-[11px]">
              <h3 className="font-bold text-white uppercase text-xs tracking-wider border-b border-zinc-800/80 pb-1">
                Article I: Transaction Structure & Purchase Price
              </h3>
              <p>
                1.1 <strong>Asset Purchase:</strong> Buyer shall acquire 100% of all software codebases, copyright ownership, trademark rights, and intellectual property assets comprising the sovereign AI operating system known as <strong>ELITZE SENTINEL FRONTIER OOS</strong>.
              </p>
              <div className="p-4 bg-zinc-900/80 border border-zinc-800 rounded-xl space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-zinc-400">Total Agreed Enterprise Consideration:</span>
                  <strong className="text-emerald-400 text-sm">${draft.purchasePriceTotal.toLocaleString()} USD</strong>
                </div>
                <div className="border-t border-zinc-800 pt-2 grid grid-cols-1 sm:grid-cols-3 gap-3 text-[10px]">
                  <div>
                    <span className="text-zinc-500 block">Cash at Close (Wire):</span>
                    <strong className="text-white text-xs">${draft.cashAtClose.toLocaleString()}</strong>
                  </div>
                  <div>
                    <span className="text-zinc-500 block">Advisory / Earnout:</span>
                    <strong className="text-blue-400 text-xs">${draft.earnoutOrRetainer.toLocaleString()}</strong>
                  </div>
                  <div>
                    <span className="text-zinc-500 block">Escrow Holdback:</span>
                    <strong className="text-amber-400 text-xs">${draft.escrowHoldbackAmount.toLocaleString()}</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Article II: Included Assets Schedule */}
            <div className="space-y-2 text-[11px]">
              <h3 className="font-bold text-white uppercase text-xs tracking-wider border-b border-zinc-800/80 pb-1">
                Article II: Schedule of Included Intellectual Property Assets
              </h3>
              <ul className="space-y-1.5 pl-4 list-decimal marker:text-purple-400">
                {draft.includedAssets.map((asset, i) => (
                  <li key={i} className="text-zinc-300">
                    {asset}
                  </li>
                ))}
              </ul>
            </div>

            {/* Article III: Excluded Liabilities */}
            <div className="space-y-2 text-[11px]">
              <h3 className="font-bold text-white uppercase text-xs tracking-wider border-b border-zinc-800/80 pb-1">
                Article III: Excluded Liabilities
              </h3>
              <p>
                Buyer shall purchase the assets free and clear of all encumbrances and shall assume no liabilities, debt obligations, or contracts of Seller:
              </p>
              <ul className="space-y-1 pl-4 list-disc marker:text-zinc-500">
                {draft.excludedLiabilities.map((liab, i) => (
                  <li key={i} className="text-zinc-400">{liab}</li>
                ))}
              </ul>
            </div>

            {/* Article IV: Exclusivity */}
            <div className="space-y-2 text-[11px]">
              <h3 className="font-bold text-white uppercase text-xs tracking-wider border-b border-zinc-800/80 pb-1">
                Article IV: Exclusivity & Due Diligence Period
              </h3>
              <p>
                4.1 <strong>Exclusivity Period:</strong> For a period of <strong>{draft.exclusivityDays} consecutive days</strong> following the countersignature of this Letter of Intent, Seller agrees not to solicit, encourage, or entertain any offers from any third party regarding an acquisition of the assets.
              </p>
              <p>
                4.2 <strong>Confirmatory Code Audit:</strong> Buyer shall conduct technical due diligence through the Virtual Data Room (VDR), verifying zero build warnings, Merkle-chained SHA-256 logs, and test coverage within 14 business days.
              </p>
            </div>

            {/* Article V: Founder Transition Commitment */}
            <div className="space-y-2 text-[11px]">
              <h3 className="font-bold text-white uppercase text-xs tracking-wider border-b border-zinc-800/80 pb-1">
                Article V: Founder Transition Services
              </h3>
              <p>
                Founder Terrell Hall commits to providing up to <strong>{draft.transitionPeriodDays} days</strong> of technical orientation and integration advisory to ensure smooth platform handover into Buyer's corporate infrastructure.
              </p>
            </div>

            {/* Article VI: Conditions Precedent to Closing */}
            <div className="space-y-2 text-[11px]">
              <h3 className="font-bold text-white uppercase text-xs tracking-wider border-b border-zinc-800/80 pb-1">
                Article VI: Conditions to Closing & Governing Law
              </h3>
              <ul className="space-y-1 pl-4 list-disc marker:text-zinc-500">
                {draft.keyConditionsToClose.map((cond, i) => (
                  <li key={i} className="text-zinc-400">{cond}</li>
                ))}
              </ul>
              <p className="mt-2 text-zinc-500">
                Governing Law: This term sheet and definitive agreements shall be governed by the laws of {draft.governingLawJurisdiction}.
              </p>
            </div>

            {/* Signature Blocks */}
            <div className="border-t-2 border-zinc-800 pt-6 space-y-6">
              <div className="text-[11px] text-zinc-400 text-center">
                IN WITNESS WHEREOF, the parties have caused this Letter of Intent to be executed by their duly authorized representatives.
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4">
                <div className="border-t border-zinc-700 pt-2 space-y-1">
                  <span className="text-[10px] text-zinc-500 uppercase font-bold block">SELLER:</span>
                  <div className="font-serif italic text-base text-purple-300">Terrell Hall</div>
                  <div className="font-bold text-white">{draft.sellerName}</div>
                  <div className="text-zinc-400 text-[10px]">Founder & Chief Architect, {draft.sellerEntity}</div>
                  <div className="text-zinc-500 text-[10px]">Date: {draft.effectiveDate}</div>
                  <div className="text-blue-400 text-[10px]">Official Contact: {draft.sellerContactEmail}</div>
                </div>

                <div className="border-t border-zinc-700 pt-2 space-y-1">
                  <span className="text-[10px] text-zinc-500 uppercase font-bold block">BUYER:</span>
                  <div className="h-6" />
                  <div className="font-bold text-white">{draft.buyerContactName}</div>
                  <div className="text-zinc-400 text-[10px]">{draft.buyerContactTitle}</div>
                  <div className="text-zinc-500 text-[10px]">For and on behalf of: {draft.buyerEntity}</div>
                  <div className="text-zinc-500 text-[10px]">Date: ________________________</div>
                </div>
              </div>
            </div>

            {/* Statutory Legal Footer */}
            <div className="border-t border-zinc-800 pt-4 text-center text-[10px] text-zinc-500">
              {draft.statutoryCopyright} • Authorized Sole Contact: {draft.sellerContactEmail}
            </div>
          </Card>
        </div>
      )}

      {/* VIEW MODE 2: INTERACTIVE DRAFTING & EDITING */}
      {viewMode === "edit" && (
        <Card className="bg-zinc-950 border-zinc-800 p-6 rounded-2xl shadow-xl font-mono text-xs space-y-6">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <div className="flex items-center gap-2">
              <Sliders className="w-4 h-4 text-purple-400" />
              <h3 className="font-bold text-white text-sm">
                EDIT TERM SHEET CLAUSES & FINANCIAL CONSIDERATION
              </h3>
            </div>
            <Button
              size="sm"
              onClick={() => setViewMode("preview")}
              className="bg-purple-600 hover:bg-purple-500 text-white font-mono text-xs"
            >
              PREVIEW FORMAL DOCUMENT
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Purchase Price & Cash at Close */}
            <div className="space-y-4">
              <div>
                <label className="block text-zinc-400 text-[10px] uppercase font-bold mb-1">
                  Total Enterprise Purchase Consideration ($ USD)
                </label>
                <input
                  type="number"
                  step="5000"
                  value={draft.purchasePriceTotal}
                  onChange={(e) => setDraft({ ...draft, purchasePriceTotal: Number(e.target.value) })}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-2.5 text-white font-mono text-xs focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-zinc-400 text-[10px] uppercase font-bold mb-1">
                  Guaranteed Cash-at-Close (Wire Transfer at Closing)
                </label>
                <input
                  type="number"
                  step="5000"
                  value={draft.cashAtClose}
                  onChange={(e) => setDraft({ ...draft, cashAtClose: Number(e.target.value) })}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-2.5 text-emerald-400 font-mono text-xs focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-zinc-400 text-[10px] uppercase font-bold mb-1">
                  Advisory / Performance Contingent Consideration
                </label>
                <input
                  type="number"
                  step="5000"
                  value={draft.earnoutOrRetainer}
                  onChange={(e) => setDraft({ ...draft, earnoutOrRetainer: Number(e.target.value) })}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-2.5 text-blue-400 font-mono text-xs focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-zinc-400 text-[10px] uppercase font-bold mb-1">
                  Escrow Indemnity Holdback Amount
                </label>
                <input
                  type="number"
                  step="1000"
                  value={draft.escrowHoldbackAmount}
                  onChange={(e) => setDraft({ ...draft, escrowHoldbackAmount: Number(e.target.value) })}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-2.5 text-amber-400 font-mono text-xs focus:outline-none focus:border-purple-500"
                />
              </div>
            </div>

            {/* Timeframes & Entity Names */}
            <div className="space-y-4">
              <div>
                <label className="block text-zinc-400 text-[10px] uppercase font-bold mb-1">
                  Buyer Corporate Entity Name
                </label>
                <input
                  type="text"
                  value={draft.buyerEntity}
                  onChange={(e) => setDraft({ ...draft, buyerEntity: e.target.value })}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-2.5 text-white font-mono text-xs focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-zinc-400 text-[10px] uppercase font-bold mb-1">
                  Exclusivity Window Duration ({draft.exclusivityDays} Days)
                </label>
                <input
                  type="range"
                  min="14"
                  max="90"
                  step="1"
                  value={draft.exclusivityDays}
                  onChange={(e) => setDraft({ ...draft, exclusivityDays: Number(e.target.value) })}
                  className="w-full accent-purple-500 cursor-pointer"
                />
              </div>

              <div>
                <label className="block text-zinc-400 text-[10px] uppercase font-bold mb-1">
                  Founder Transition Engineering Commitment ({draft.transitionPeriodDays} Days)
                </label>
                <input
                  type="range"
                  min="0"
                  max="90"
                  step="15"
                  value={draft.transitionPeriodDays}
                  onChange={(e) => setDraft({ ...draft, transitionPeriodDays: Number(e.target.value) })}
                  className="w-full accent-purple-500 cursor-pointer"
                />
              </div>

              <div>
                <label className="block text-zinc-400 text-[10px] uppercase font-bold mb-1">
                  Governing Law & Legal Jurisdiction
                </label>
                <input
                  type="text"
                  value={draft.governingLawJurisdiction}
                  onChange={(e) => setDraft({ ...draft, governingLawJurisdiction: e.target.value })}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-2.5 text-white font-mono text-xs focus:outline-none focus:border-purple-500"
                />
              </div>
            </div>
          </div>

          {/* Included Asset Schedule Checkboxes */}
          <div className="space-y-3 pt-3 border-t border-zinc-800">
            <span className="text-[10px] uppercase text-zinc-400 font-bold block">
              Toggle Acquired Intellectual Property Schedule Items
            </span>
            <div className="space-y-2">
              {[
                "100% full legal title to ELITZE SENTINEL FRONTIER OOS source code repository, Git revision histories, and build assets",
                "Proprietary C4ISR God's Eye Planetary Geospatial Reconnaissance HUD engine and multi-spectral surveillance shaders",
                "Orchestrator-Judge consensus execution architecture, double-blind verification rubrics, and egress filtering",
                "Tamper-evident Zero-Trust Audit Trail cryptographic ledger (NIST SP 800-207 aligned SHA-256 Merkle chain)",
                "Agent Reach omnichannel sales engine with Google 5 waterfall prospecting and lead scoring",
                "All associated trademarks, software licenses, system documentation, and architecture whitepapers",
                "Zero encumbrances, zero debt liabilities, clean chain of title solely vested in Terrell Hall TrueElitze Digital"
              ].map((item, i) => {
                const isChecked = draft.includedAssets.includes(item);
                return (
                  <label key={i} className="flex items-start gap-2.5 cursor-pointer text-zinc-300 hover:text-white">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => handleToggleAsset(item)}
                      className="mt-0.5 accent-purple-500"
                    />
                    <span className="text-[11px] leading-relaxed">{item}</span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Custom Deal Notes */}
          <div>
            <label className="block text-zinc-400 text-[10px] uppercase font-bold mb-1">
              Custom M&A Notes & Special Covenants
            </label>
            <textarea
              rows={3}
              value={draft.customNotes || ""}
              onChange={(e) => setDraft({ ...draft, customNotes: e.target.value })}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-2.5 text-zinc-300 font-mono text-xs focus:outline-none focus:border-purple-500"
              placeholder="Add specific escrow milestones, intellectual property warranties, or technical deliverables..."
            />
          </div>

          {/* Footer Save / Preview Buttons */}
          <div className="flex items-center justify-between pt-3 border-t border-zinc-800">
            <span className="text-[10px] text-zinc-500">
              Auto-saves to browser memory & cryptographic audit session.
            </span>
            <Button
              onClick={() => {
                setViewMode("preview");
                showToast("Term Sheet draft updated.");
              }}
              className="bg-purple-600 hover:bg-purple-500 text-white font-mono text-xs"
            >
              SAVE & PREVIEW LOI
            </Button>
          </div>
        </Card>
      )}

      {/* Statutory Footer */}
      <div className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-800 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-zinc-400 gap-2">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{OFFICIAL_COPYRIGHT}</span>
        </div>
        <div>
          Sole Official M&A Contact: <strong className="text-blue-400">{OFFICIAL_CONTACT_EMAIL}</strong>
        </div>
      </div>
    </div>
  );
}
