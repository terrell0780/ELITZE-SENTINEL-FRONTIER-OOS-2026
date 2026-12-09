// src/components/DealPipelineVisualization.tsx
// Deal Pipeline Funnel Visualization Engine using Recharts
// Tracking progress from 'Valuation Analysis' to 'Prospective Buyer Contact' to 'Closing/LOI Phase'
// Copyright © 2026 Terrell Hall TrueElitze Digital. All Rights Reserved.
// Sole Official Contact: tsh_cook@hotmail.com

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  FunnelChart,
  Funnel,
  LabelList,
  Tooltip,
  ResponsiveContainer,
  Cell
} from "recharts";
import {
  TrendingUp,
  DollarSign,
  ShieldCheck,
  CheckCircle2,
  Users,
  Briefcase,
  FileText,
  ArrowRight,
  Filter,
  Download,
  Plus,
  RefreshCw,
  ExternalLink,
  ChevronRight,
  Eye,
  Clock,
  Sparkles,
  Lock,
  Layers,
  ChevronDown
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/Card";
import { Button } from "./ui/Button";
import { Badge } from "./ui/Badge";
import {
  DealPipelineItem,
  DealFunnelPhase,
  computeFunnelMetrics,
  getFunnelPhaseForStage,
  TARGET_ACQUIRERS
} from "../data/valuationData";
import { recordAuditEvent } from "../data/auditTrailData";
import { OFFICIAL_COPYRIGHT, OFFICIAL_CONTACT_EMAIL } from "../data/authSecurityData";

interface DealPipelineVisualizationProps {
  deals: DealPipelineItem[];
  onAdvanceDealStage: (dealId: string) => void;
  onAddAcquirerToPipeline?: (acquirerId: string) => void;
  onDownloadTeaser?: () => void;
  theme?: "light" | "dark";
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: any[];
}

export default function DealPipelineVisualization({
  deals,
  onAdvanceDealStage,
  onAddAcquirerToPipeline,
  onDownloadTeaser,
  theme = "dark"
}: DealPipelineVisualizationProps) {
  // Funnel Mode: "conversion" | "capital" | "count"
  const [metricMode, setMetricMode] = useState<"conversion" | "capital" | "count">("conversion");
  // Active Filter for Stage
  const [selectedPhaseFilter, setSelectedPhaseFilter] = useState<"ALL" | DealFunnelPhase>("ALL");
  // Deal Detail Modal State
  const [selectedDealForModal, setSelectedDealForModal] = useState<DealPipelineItem | null>(null);
  // Add Deal Modal State
  const [isAddBuyerModalOpen, setIsAddBuyerModalOpen] = useState<boolean>(false);
  const [selectedAcquirerToAdd, setSelectedAcquirerToAdd] = useState<string>(TARGET_ACQUIRERS[0]?.id || "");
  const [customDealValuation, setCustomDealValuation] = useState<string>("850000");

  // Toast feedback
  const [feedbackToast, setFeedbackToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setFeedbackToast(msg);
    setTimeout(() => setFeedbackToast(null), 3000);
  };

  // Compute live funnel phase metrics
  const phaseMetrics = useMemo(() => {
    return computeFunnelMetrics(deals);
  }, [deals]);

  const totalDealsCount = deals.length;
  const totalPipelineCapital = useMemo(() => {
    return deals.reduce((acc, d) => acc + (d.valuationAmountNumber || 0), 0);
  }, [deals]);

  // Funnel chart data formatted for Recharts Funnel
  const funnelChartData = useMemo(() => {
    const analysisMetric = phaseMetrics["Valuation Analysis"];
    const contactMetric = phaseMetrics["Prospective Buyer Contact"];
    const closingMetric = phaseMetrics["Closing/LOI Phase"];

    // Base conversion values for normalized visual representation
    let analysisVal = 100;
    let contactVal = 65;
    let closingVal = 32;

    if (metricMode === "capital") {
      analysisVal = Math.max(10, Math.round(analysisMetric.totalValuation / 1000));
      contactVal = Math.max(8, Math.round(contactMetric.totalValuation / 1000));
      closingVal = Math.max(5, Math.round(closingMetric.totalValuation / 1000));
    } else if (metricMode === "count") {
      analysisVal = Math.max(1, analysisMetric.count);
      contactVal = Math.max(1, contactMetric.count);
      closingVal = Math.max(1, closingMetric.count);
    } else {
      // Dynamic conversion progression relative to total
      const total = Math.max(1, totalDealsCount);
      analysisVal = 100;
      contactVal = Math.max(20, Math.round(((contactMetric.count + closingMetric.count) / total) * 100));
      closingVal = Math.max(10, Math.round((closingMetric.count / total) * 100));
    }

    return [
      {
        name: "Valuation Analysis",
        phaseKey: "Valuation Analysis" as DealFunnelPhase,
        value: analysisVal,
        dealCount: analysisMetric.count,
        totalValuationFormatted: `$${(analysisMetric.totalValuation / 1000000).toFixed(2)}M`,
        avgProb: `${analysisMetric.avgProbability}%`,
        conversionRate: "100%",
        dropoff: `${100 - (contactMetric.count > 0 ? Math.round((contactMetric.count / Math.max(1, analysisMetric.count)) * 100) : 35)}% Dropoff`,
        fill: "#6366f1", // Indigo
        stroke: "#818cf8",
        leadTime: "5 - 7 Days",
        keyMilestone: "AST Code Scan & 96/100 Readiness Certification"
      },
      {
        name: "Prospective Buyer Contact",
        phaseKey: "Prospective Buyer Contact" as DealFunnelPhase,
        value: contactVal,
        dealCount: contactMetric.count,
        totalValuationFormatted: `$${(contactMetric.totalValuation / 1000000).toFixed(2)}M`,
        avgProb: `${contactMetric.avgProbability}%`,
        conversionRate: `${Math.round(((contactMetric.count + closingMetric.count) / Math.max(1, totalDealsCount)) * 100)}%`,
        dropoff: `${Math.round((closingMetric.count / Math.max(1, contactMetric.count)) * 100)}% to LOI`,
        fill: "#06b6d4", // Cyan
        stroke: "#22d3ee",
        leadTime: "12 - 18 Days",
        keyMilestone: "Direct M&A Outreach & Mutual NDA Execution"
      },
      {
        name: "Closing/LOI Phase",
        phaseKey: "Closing/LOI Phase" as DealFunnelPhase,
        value: closingVal,
        dealCount: closingMetric.count,
        totalValuationFormatted: `$${(closingMetric.totalValuation / 1000000).toFixed(2)}M`,
        avgProb: `${closingMetric.avgProbability}%`,
        conversionRate: `${Math.round((closingMetric.count / Math.max(1, totalDealsCount)) * 100)}%`,
        dropoff: "Final Wire / IP Assignment",
        fill: "#10b981", // Emerald
        stroke: "#34d399",
        leadTime: "25 - 35 Days",
        keyMilestone: "Virtual Data Room Diligence, LOI & Escrow Closing"
      }
    ];
  }, [phaseMetrics, metricMode, totalDealsCount]);

  // Filter deals based on selected stage
  const filteredDeals = useMemo(() => {
    if (selectedPhaseFilter === "ALL") return deals;
    return deals.filter(deal => {
      const p = deal.funnelPhase || getFunnelPhaseForStage(deal.stage);
      return p === selectedPhaseFilter;
    });
  }, [deals, selectedPhaseFilter]);

  // Custom Tooltip Component for Recharts Funnel
  const CustomFunnelTooltip = ({ active, payload }: CustomTooltipProps) => {
    if (!active || !payload || !payload.length) return null;
    const data = payload[0].payload;

    return (
      <div className="bg-zinc-950/95 border border-zinc-700/80 rounded-xl p-3.5 shadow-2xl backdrop-blur-md font-mono text-xs max-w-xs space-y-2 z-50">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
          <div className="flex items-center gap-2">
            <span 
              className="w-3 h-3 rounded-full shrink-0 shadow-sm" 
              style={{ backgroundColor: data.fill }} 
            />
            <strong className="text-white text-xs">{data.name}</strong>
          </div>
          <Badge variant="outline" className="text-[10px] border-zinc-700 text-zinc-300">
            Phase {data.name === "Valuation Analysis" ? "1" : data.name === "Prospective Buyer Contact" ? "2" : "3"}
          </Badge>
        </div>

        <div className="grid grid-cols-2 gap-2 text-[11px] pt-1">
          <div>
            <span className="text-zinc-500 block text-[10px] uppercase">Active Deals</span>
            <strong className="text-white text-sm">{data.dealCount} Acquirers</strong>
          </div>
          <div>
            <span className="text-zinc-500 block text-[10px] uppercase">Capital Volume</span>
            <strong className="text-emerald-400 text-sm">{data.totalValuationFormatted}</strong>
          </div>
          <div>
            <span className="text-zinc-500 block text-[10px] uppercase">Win Probability</span>
            <strong className="text-cyan-400">{data.avgProb}</strong>
          </div>
          <div>
            <span className="text-zinc-500 block text-[10px] uppercase">Avg Lead Time</span>
            <strong className="text-amber-300">{data.leadTime}</strong>
          </div>
        </div>

        <div className="border-t border-zinc-800/80 pt-1.5 text-[10px] text-zinc-400">
          <span className="text-zinc-500 block uppercase font-bold">Key Milestone:</span>
          {data.keyMilestone}
        </div>
      </div>
    );
  };

  // Export Funnel Telemetry JSON
  const handleExportTelemetry = () => {
    const payload = {
      reportType: "DEAL_PIPELINE_FUNNEL_TELEMETRY",
      timestamp: new Date().toISOString(),
      statutoryCopyright: OFFICIAL_COPYRIGHT,
      authorizedContact: OFFICIAL_CONTACT_EMAIL,
      funnelSummary: {
        totalDeals: totalDealsCount,
        totalCapitalVolume: totalPipelineCapital,
        metricMode,
        phases: funnelChartData
      },
      deals
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `DEAL_PIPELINE_FUNNEL_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);

    showToast("Deal pipeline funnel telemetry exported successfully.");
    recordAuditEvent({
      action: "DEAL_FUNNEL_TELEMETRY_EXPORTED",
      category: "DATA_EXPORT",
      target: "M&A Pipeline Funnel Data",
      details: `Exported funnel report covering ${totalDealsCount} deals across Valuation Analysis, Buyer Contact, and Closing/LOI Phase.`,
      severity: "LOW",
      zeroTrustDecision: "ALLOW"
    });
  };

  // Add Buyer Target to Pipeline
  const handleAddBuyer = () => {
    const acquirer = TARGET_ACQUIRERS.find(a => a.id === selectedAcquirerToAdd);
    if (!acquirer) return;

    if (onAddAcquirerToPipeline) {
      onAddAcquirerToPipeline(acquirer.id);
    }

    setIsAddBuyerModalOpen(false);
    showToast(`Added ${acquirer.companyName} to Deal Pipeline Funnel.`);
    recordAuditEvent({
      action: "ACQUIRER_ADDED_TO_FUNNEL",
      category: "SYSTEM_INTEGRITY",
      target: acquirer.companyName,
      details: `Enrolled target in Valuation Analysis phase with initial target offer of $${Number(customDealValuation).toLocaleString()}.`,
      severity: "INFO",
      zeroTrustDecision: "ALLOW"
    });
  };

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      <AnimatePresence>
        {feedbackToast && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed top-20 right-6 z-50 bg-zinc-900 border border-emerald-500/50 text-emerald-400 px-4 py-2.5 rounded-xl shadow-2xl font-mono text-xs flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            {feedbackToast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Deal Pipeline Visualization Header */}
      <div className="bg-zinc-900/90 border border-zinc-800 p-5 rounded-2xl shadow-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-cyan-950/60 border border-cyan-500/40 flex items-center justify-center text-cyan-400 shadow-inner">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400 font-bold">
                  M&A Conversion Engine
                </span>
                <span className="text-zinc-600">•</span>
                <span className="text-[10px] font-mono text-zinc-400">Recharts Funnel Engine</span>
              </div>
              <h2 className="text-lg font-bold text-white font-mono flex items-center gap-2">
                DEAL PIPELINE VISUALIZATION
              </h2>
            </div>
          </div>
          <p className="text-xs text-zinc-400 mt-2 max-w-2xl leading-relaxed">
            Real-time multi-stage funnel tracking progress from <strong className="text-indigo-400">Valuation Analysis</strong> through <strong className="text-cyan-400">Prospective Buyer Contact</strong> to final <strong className="text-emerald-400">Closing/LOI Phase</strong> under Zero-Trust IP transfer protocols.
          </p>
        </div>

        {/* Global Pipeline High-Water KPIs */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="bg-zinc-950 border border-zinc-800 px-3.5 py-2 rounded-xl font-mono">
            <span className="text-[10px] text-zinc-500 uppercase block">Total Pipeline Value</span>
            <strong className="text-base text-emerald-400">
              ${(totalPipelineCapital / 1000000).toFixed(2)}M
            </strong>
          </div>

          <div className="bg-zinc-950 border border-zinc-800 px-3.5 py-2 rounded-xl font-mono">
            <span className="text-[10px] text-zinc-500 uppercase block">Funnel Conversion</span>
            <strong className="text-base text-cyan-400">
              {Math.round((phaseMetrics["Closing/LOI Phase"].count / Math.max(1, totalDealsCount)) * 100)}%
            </strong>
          </div>

          <div className="bg-zinc-950 border border-zinc-800 px-3.5 py-2 rounded-xl font-mono">
            <span className="text-[10px] text-zinc-500 uppercase block">Active Deal Count</span>
            <strong className="text-base text-white">
              {totalDealsCount} Acquirers
            </strong>
          </div>

          <Button
            onClick={handleExportTelemetry}
            variant="outline"
            size="sm"
            className="border-zinc-700 text-zinc-300 hover:text-white font-mono text-xs flex items-center gap-1.5 h-10"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">EXPORT</span> JSON
          </Button>
        </div>
      </div>

      {/* Funnel Metric Controls & View Selector Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-zinc-950/70 border border-zinc-800/80 p-3 rounded-xl">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <span className="text-zinc-500 font-mono text-[11px] uppercase flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" /> Metric Mode:
          </span>
          <div className="flex items-center bg-zinc-900 rounded-lg p-0.5 border border-zinc-800 text-xs font-mono">
            <button
              onClick={() => setMetricMode("conversion")}
              className={`px-3 py-1 rounded transition-colors ${
                metricMode === "conversion" ? "bg-indigo-600 text-white font-bold shadow" : "text-zinc-400 hover:text-white"
              }`}
            >
              Conversion %
            </button>
            <button
              onClick={() => setMetricMode("capital")}
              className={`px-3 py-1 rounded transition-colors ${
                metricMode === "capital" ? "bg-cyan-600 text-white font-bold shadow" : "text-zinc-400 hover:text-white"
              }`}
            >
              Capital ($ M&A)
            </button>
            <button
              onClick={() => setMetricMode("count")}
              className={`px-3 py-1 rounded transition-colors ${
                metricMode === "count" ? "bg-emerald-600 text-white font-bold shadow" : "text-zinc-400 hover:text-white"
              }`}
            >
              Deal Count
            </button>
          </div>
        </div>

        {/* Phase Filter Quick-Tabs */}
        <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto text-[11px] font-mono">
          <span className="text-zinc-500 uppercase mr-1">Filter View:</span>
          {(["ALL", "Valuation Analysis", "Prospective Buyer Contact", "Closing/LOI Phase"] as const).map(p => (
            <button
              key={p}
              onClick={() => setSelectedPhaseFilter(p)}
              className={`px-2.5 py-1 rounded-md border transition-all ${
                selectedPhaseFilter === p
                  ? p === "Valuation Analysis" ? "bg-indigo-600/20 border-indigo-500 text-indigo-300 font-bold"
                  : p === "Prospective Buyer Contact" ? "bg-cyan-600/20 border-cyan-500 text-cyan-300 font-bold"
                  : p === "Closing/LOI Phase" ? "bg-emerald-600/20 border-emerald-500 text-emerald-300 font-bold"
                  : "bg-zinc-800 border-zinc-600 text-white font-bold"
                  : "bg-zinc-900 border-zinc-800/80 text-zinc-400 hover:text-white"
              }`}
            >
              {p === "ALL" ? "All Phases" : p}
            </button>
          ))}
        </div>
      </div>

      {/* Main Visualization Grid: Recharts Funnel Chart + Phase Breakdown Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Recharts Funnel Chart (7 Cols) */}
        <Card className="lg:col-span-7 bg-zinc-950 border-zinc-800 p-5 rounded-2xl shadow-2xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-zinc-800/80 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-cyan-400" />
                <h3 className="font-mono font-bold text-white text-sm">
                  RECHARTS M&A FUNNEL DYNAMICS
                </h3>
              </div>
              <span className="text-[10px] font-mono text-zinc-400 bg-zinc-900 border border-zinc-800 px-2.5 py-1 rounded-lg">
                Mode: {metricMode.toUpperCase()}
              </span>
            </div>

            {/* Recharts Funnel Chart Canvas */}
            <div className="w-full h-[280px] sm:h-[300px] flex items-center justify-center relative">
              <ResponsiveContainer width="100%" height={280}>
                <FunnelChart margin={{ top: 10, right: 30, bottom: 10, left: 30 }}>
                  <Tooltip content={<CustomFunnelTooltip />} />
                  <Funnel
                    dataKey="value"
                    data={funnelChartData}
                    isAnimationActive={true}
                  >
                    <LabelList
                      position="right"
                      fill="#e4e4e7"
                      stroke="none"
                      dataKey="name"
                      className="font-mono text-[11px] font-semibold"
                    />
                    {funnelChartData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={entry.fill}
                        stroke={entry.stroke}
                        strokeWidth={1.5}
                        className="cursor-pointer transition-opacity hover:opacity-85"
                        onClick={() => setSelectedPhaseFilter(entry.phaseKey)}
                      />
                    ))}
                  </Funnel>
                </FunnelChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Funnel Progress Step Visual Bar */}
          <div className="border-t border-zinc-800/80 pt-4 mt-2">
            <div className="grid grid-cols-3 gap-2 font-mono text-[11px]">
              {funnelChartData.map((step, idx) => (
                <button
                  key={step.name}
                  onClick={() => setSelectedPhaseFilter(step.phaseKey)}
                  className={`p-2.5 rounded-xl border text-left transition-all ${
                    selectedPhaseFilter === step.phaseKey
                      ? "bg-zinc-900 border-zinc-500 shadow-md ring-1 ring-zinc-500/50"
                      : "bg-zinc-900/50 border-zinc-800/80 hover:bg-zinc-900"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span 
                      className="text-[10px] font-bold uppercase tracking-wider" 
                      style={{ color: step.fill }}
                    >
                      Stage {idx + 1}
                    </span>
                    <span className="text-[10px] text-zinc-500">{step.conversionRate}</span>
                  </div>
                  <strong className="text-white text-xs block truncate">{step.name}</strong>
                  <div className="text-[10px] text-zinc-400 mt-1 flex justify-between">
                    <span>{step.dealCount} deals</span>
                    <span className="text-emerald-400 font-bold">{step.totalValuationFormatted}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </Card>

        {/* Right Column: 3 Stage Metric Details & Velocity Panels (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          {/* Phase 1 Detail Card */}
          <Card 
            onClick={() => setSelectedPhaseFilter("Valuation Analysis")}
            className={`p-4 rounded-2xl border transition-all cursor-pointer font-mono text-xs ${
              selectedPhaseFilter === "Valuation Analysis"
                ? "bg-indigo-950/30 border-indigo-500 shadow-lg"
                : "bg-zinc-950 border-zinc-800 hover:border-indigo-500/40"
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-indigo-950/80 border border-indigo-500/50 flex items-center justify-center text-indigo-400">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-indigo-400 font-bold block uppercase">Phase 1</span>
                  <h4 className="text-sm font-bold text-white">Valuation Analysis</h4>
                </div>
              </div>
              <Badge variant="outline" className="border-indigo-500/40 text-indigo-300 text-[10px]">
                {phaseMetrics["Valuation Analysis"].count} Qualified Deals
              </Badge>
            </div>

            <p className="text-[11px] text-zinc-400 mt-2.5 leading-relaxed">
              Automated AST code evaluation, NIST SP 800-207 Zero-Trust attestation, and strategic tech buyer indexing.
            </p>

            <div className="grid grid-cols-2 gap-2 mt-3 p-2 bg-zinc-900/60 rounded-xl border border-zinc-800/80 text-[11px]">
              <div>
                <span className="text-zinc-500 block text-[10px]">Total Valuation Volume</span>
                <strong className="text-emerald-400">
                  ${(phaseMetrics["Valuation Analysis"].totalValuation / 1000).toLocaleString()}K
                </strong>
              </div>
              <div>
                <span className="text-zinc-500 block text-[10px]">Readiness Certified</span>
                <strong className="text-white">96 / 100 (Enterprise)</strong>
              </div>
            </div>
          </Card>

          {/* Phase 2 Detail Card */}
          <Card 
            onClick={() => setSelectedPhaseFilter("Prospective Buyer Contact")}
            className={`p-4 rounded-2xl border transition-all cursor-pointer font-mono text-xs ${
              selectedPhaseFilter === "Prospective Buyer Contact"
                ? "bg-cyan-950/30 border-cyan-500 shadow-lg"
                : "bg-zinc-950 border-zinc-800 hover:border-cyan-500/40"
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-cyan-950/80 border border-cyan-500/50 flex items-center justify-center text-cyan-400">
                  <Users className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-cyan-400 font-bold block uppercase">Phase 2</span>
                  <h4 className="text-sm font-bold text-white">Prospective Buyer Contact</h4>
                </div>
              </div>
              <Badge variant="outline" className="border-cyan-500/40 text-cyan-300 text-[10px]">
                {phaseMetrics["Prospective Buyer Contact"].count} Active Reaches
              </Badge>
            </div>

            <p className="text-[11px] text-zinc-400 mt-2.5 leading-relaxed">
              Targeted executive pitch dispatches, bilateral non-disclosure agreements (NDAs), and technical briefings with Corporate Dev.
            </p>

            <div className="grid grid-cols-2 gap-2 mt-3 p-2 bg-zinc-900/60 rounded-xl border border-zinc-800/80 text-[11px]">
              <div>
                <span className="text-zinc-500 block text-[10px]">Target Acquirers</span>
                <strong className="text-cyan-300">CrowdStrike, SentinelOne</strong>
              </div>
              <div>
                <span className="text-zinc-500 block text-[10px]">NDA Execution Rate</span>
                <strong className="text-emerald-400">100% Signed</strong>
              </div>
            </div>
          </Card>

          {/* Phase 3 Detail Card */}
          <Card 
            onClick={() => setSelectedPhaseFilter("Closing/LOI Phase")}
            className={`p-4 rounded-2xl border transition-all cursor-pointer font-mono text-xs ${
              selectedPhaseFilter === "Closing/LOI Phase"
                ? "bg-emerald-950/30 border-emerald-500 shadow-lg"
                : "bg-zinc-950 border-zinc-800 hover:border-emerald-500/40"
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-emerald-950/80 border border-emerald-500/50 flex items-center justify-center text-emerald-400">
                  <Briefcase className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-emerald-400 font-bold block uppercase">Phase 3</span>
                  <h4 className="text-sm font-bold text-white">Closing / LOI Phase</h4>
                </div>
              </div>
              <Badge variant="outline" className="border-emerald-500/40 text-emerald-300 text-[10px]">
                {phaseMetrics["Closing/LOI Phase"].count} Term Sheets Active
              </Badge>
            </div>

            <p className="text-[11px] text-zinc-400 mt-2.5 leading-relaxed">
              Virtual Data Room (VDR) code audit, Letter of Intent negotiation, clean chain of title transfer, and escrow disbursement.
            </p>

            <div className="grid grid-cols-2 gap-2 mt-3 p-2 bg-zinc-900/60 rounded-xl border border-zinc-800/80 text-[11px]">
              <div>
                <span className="text-zinc-500 block text-[10px]">Active Offers</span>
                <strong className="text-emerald-400">Thoma Bravo, Cisco</strong>
              </div>
              <div>
                <span className="text-zinc-500 block text-[10px]">Cash Wire Ready</span>
                <strong className="text-white">$1,350,000 Total</strong>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Filtered Deals Roster Aligned With Selected Funnel Phase */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-white font-mono flex items-center gap-2">
              <FileText className="w-4 h-4 text-cyan-400" />
              DEALS IN SELECTED FUNNEL STAGE:{" "}
              <span className="text-cyan-400 font-bold uppercase">
                {selectedPhaseFilter === "ALL" ? "All Active Pipeline Deals" : selectedPhaseFilter}
              </span>
            </h3>
            <p className="text-xs text-zinc-400 mt-0.5 font-mono">
              Displaying {filteredDeals.length} opportunities moving through the acquisition lifecycle.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              onClick={() => setIsAddBuyerModalOpen(true)}
              size="sm"
              className="bg-cyan-600 hover:bg-cyan-500 text-white font-mono text-xs flex items-center gap-1.5 h-8.5"
            >
              <Plus className="w-3.5 h-3.5" />
              ENROLL BUYER IN FUNNEL
            </Button>
          </div>
        </div>

        {/* Deals Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 font-mono text-xs">
          {filteredDeals.map(deal => {
            const currentPhase = deal.funnelPhase || getFunnelPhaseForStage(deal.stage);
            const isClosing = currentPhase === "Closing/LOI Phase";
            const isContact = currentPhase === "Prospective Buyer Contact";

            return (
              <Card 
                key={deal.id}
                className="bg-zinc-950 border-zinc-800 p-4 rounded-2xl shadow-xl flex flex-col justify-between hover:border-zinc-700 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <span className={`text-[10px] font-bold uppercase block ${
                        isClosing ? "text-emerald-400" : isContact ? "text-cyan-400" : "text-indigo-400"
                      }`}>
                        {currentPhase}
                      </span>
                      <h4 className="text-base font-bold text-white mt-0.5">{deal.companyName}</h4>
                      <div className="text-[11px] text-zinc-400">
                        {deal.contactName} • <span className="text-zinc-500">{deal.contactTitle}</span>
                      </div>
                    </div>
                    <Badge variant="outline" className={`text-[10px] font-mono ${
                      deal.stage === "Closed" ? "border-emerald-500 text-emerald-400 bg-emerald-950/40" :
                      deal.stage === "LOI Received" ? "border-emerald-500/60 text-emerald-300 bg-emerald-950/30" :
                      deal.stage === "Data Room Active" ? "border-cyan-500 text-cyan-300 bg-cyan-950/30" :
                      deal.stage === "NDA Executed" ? "border-blue-500 text-blue-300 bg-blue-950/30" :
                      "border-zinc-700 text-zinc-400"
                    }`}>
                      {deal.stage}
                    </Badge>
                  </div>

                  {/* Financial Highlights */}
                  <div className="grid grid-cols-2 gap-2 p-2.5 bg-zinc-900/60 border border-zinc-800/80 rounded-xl text-[11px]">
                    <div>
                      <span className="text-zinc-500 block text-[10px]">Valuation Target</span>
                      <strong className="text-white">{deal.valuationOffer}</strong>
                    </div>
                    <div>
                      <span className="text-zinc-500 block text-[10px]">Cash at Close</span>
                      <strong className="text-emerald-400">{deal.cashAtClose}</strong>
                    </div>
                  </div>

                  {/* Telemetry Log */}
                  <div className="space-y-1 text-[11px]">
                    <div className="text-zinc-400 truncate">
                      <span className="text-zinc-500">Last Telemetry:</span> {deal.lastInteraction}
                    </div>
                    <div className="text-zinc-300">
                      <span className="text-zinc-500">Next Action:</span>{" "}
                      <span className="text-cyan-300 font-bold">{deal.nextStep}</span>
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="pt-3 border-t border-zinc-800/80 mt-4 flex items-center justify-between gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => onAdvanceDealStage(deal.id)}
                    className="border-zinc-700 hover:border-cyan-500 text-cyan-300 font-mono text-[11px] h-8 flex-1 flex items-center justify-center gap-1"
                  >
                    ADVANCE STAGE <ArrowRight className="w-3.5 h-3.5" />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setSelectedDealForModal(deal)}
                    className="border-zinc-800 text-zinc-400 hover:text-white font-mono text-[11px] h-8 px-2.5"
                  >
                    <Eye className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Enroll Buyer Modal */}
      {isAddBuyerModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-zinc-950 border border-cyan-500/40 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl font-mono text-xs"
          >
            <div className="bg-zinc-900 px-5 py-4 border-b border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Plus className="w-4 h-4 text-cyan-400" />
                <span className="font-bold text-white text-sm">ENROLL BUYER INTO M&A FUNNEL</span>
              </div>
              <button 
                onClick={() => setIsAddBuyerModalOpen(false)}
                className="text-zinc-400 hover:text-white p-1"
              >
                ✕
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div>
                <label className="block text-zinc-400 text-[10px] uppercase font-bold mb-1">
                  Select Pre-Screened Strategic Acquirer
                </label>
                <select
                  value={selectedAcquirerToAdd}
                  onChange={(e) => setSelectedAcquirerToAdd(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-2.5 text-white font-mono text-xs focus:outline-none focus:border-cyan-500"
                >
                  {TARGET_ACQUIRERS.map(acq => (
                    <option key={acq.id} value={acq.id}>
                      {acq.companyName} ({acq.category} — Fit Score: {acq.acquirerFitScore}/100)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-zinc-400 text-[10px] uppercase font-bold mb-1">
                  Target Valuation Offer ($ USD)
                </label>
                <input
                  type="number"
                  value={customDealValuation}
                  onChange={(e) => setCustomDealValuation(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-2.5 text-white font-mono text-xs focus:outline-none focus:border-cyan-500"
                  placeholder="850000"
                />
                <span className="text-[10px] text-zinc-500 mt-1 block">
                  Enters funnel at Phase 1: Valuation Analysis & Fit Scoring.
                </span>
              </div>

              <div className="p-3 bg-zinc-900/60 rounded-xl border border-zinc-800 text-[11px] text-zinc-400 space-y-1">
                <div className="text-zinc-300 font-bold">Standard Enrolment Workflow:</div>
                <div>1. Auto-associates AST codebase audit and NIST SP 800-207 Zero-Trust attestation.</div>
                <div>2. Queues personalized acquisition outreach letter for corporate development desk.</div>
                <div>3. Initiates cryptographic tracking in tamper-evident audit ledger.</div>
              </div>
            </div>

            <div className="p-4 bg-zinc-900 border-t border-zinc-800 flex items-center justify-end gap-2">
              <Button
                variant="outline"
                onClick={() => setIsAddBuyerModalOpen(false)}
                className="border-zinc-700 text-zinc-300"
              >
                CANCEL
              </Button>
              <Button
                onClick={handleAddBuyer}
                className="bg-cyan-600 hover:bg-cyan-500 text-white font-mono text-xs"
              >
                ENROLL TARGET
              </Button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Deal Detail Forensic Modal */}
      {selectedDealForModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-zinc-950 border border-zinc-700 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl font-mono text-xs"
          >
            <div className="bg-zinc-900 px-5 py-4 border-b border-zinc-800 flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-cyan-400">
                  {selectedDealForModal.funnelPhase || getFunnelPhaseForStage(selectedDealForModal.stage)}
                </span>
                <h3 className="text-base font-bold text-white">{selectedDealForModal.companyName}</h3>
              </div>
              <button 
                onClick={() => setSelectedDealForModal(null)}
                className="text-zinc-400 hover:text-white p-1"
              >
                ✕
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-3 p-3 bg-zinc-900/60 rounded-xl border border-zinc-800">
                <div>
                  <span className="text-zinc-500 block text-[10px]">Decision Maker</span>
                  <strong className="text-white">{selectedDealForModal.contactName}</strong>
                  <div className="text-zinc-400 text-[10px]">{selectedDealForModal.contactTitle}</div>
                </div>
                <div>
                  <span className="text-zinc-500 block text-[10px]">Current Stage</span>
                  <strong className="text-emerald-400">{selectedDealForModal.stage}</strong>
                </div>
                <div>
                  <span className="text-zinc-500 block text-[10px]">Valuation Target</span>
                  <strong className="text-white">{selectedDealForModal.valuationOffer}</strong>
                </div>
                <div>
                  <span className="text-zinc-500 block text-[10px]">Cash at Close</span>
                  <strong className="text-cyan-300">{selectedDealForModal.cashAtClose}</strong>
                </div>
              </div>

              <div>
                <span className="text-zinc-400 text-[10px] uppercase font-bold block mb-1">
                  M&A Deal Notes & Strategy
                </span>
                <div className="p-3 bg-zinc-900 rounded-lg border border-zinc-800 text-zinc-300 leading-relaxed">
                  {selectedDealForModal.notes}
                </div>
              </div>

              <div>
                <span className="text-zinc-400 text-[10px] uppercase font-bold block mb-1">
                  Next Scheduled Milestone
                </span>
                <div className="p-3 bg-zinc-900 rounded-lg border border-zinc-800 text-cyan-300">
                  {selectedDealForModal.nextStep}
                </div>
              </div>
            </div>

            <div className="p-4 bg-zinc-900 border-t border-zinc-800 flex items-center justify-between">
              <span className="text-[10px] text-zinc-500">
                Statutory Owner: Terrell Hall 2026
              </span>
              <Button
                onClick={() => {
                  onAdvanceDealStage(selectedDealForModal.id);
                  setSelectedDealForModal(null);
                }}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs"
              >
                ADVANCE TO NEXT STAGE
              </Button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Statutory Footer */}
      <div className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-zinc-400 gap-2">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{OFFICIAL_COPYRIGHT}</span>
        </div>
        <div>
          Official Contact: <strong className="text-blue-400">{OFFICIAL_CONTACT_EMAIL}</strong>
        </div>
      </div>
    </div>
  );
}
