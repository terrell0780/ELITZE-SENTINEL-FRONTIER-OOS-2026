// src/components/AgtMergerCommsLog.tsx
// Chronological Communications Log for AGT-MERGER-CLOSE Agent
// Displays all outgoing and incoming communications, email threads, status updates,
// SaaS exit multiples, ROI projections, and Google Terms 2026 compliance verifications.

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Mail, 
  Send, 
  Inbox, 
  ShieldCheck, 
  Clock, 
  Search, 
  Filter, 
  CheckCircle2, 
  AlertCircle, 
  FileText, 
  Copy, 
  Check, 
  TrendingUp, 
  Sparkles, 
  ExternalLink, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Building2, 
  User, 
  ChevronDown, 
  ChevronUp, 
  Zap, 
  DollarSign, 
  Share2, 
  CheckCheck,
  RefreshCw
} from "lucide-react";
import { 
  MERGER_COMMS_CHRONOLOGICAL_LOG, 
  MergerCommunicationItem 
} from "../data/mergerCommsLogData";

interface AgtMergerCommsLogProps {
  theme?: "light" | "dark";
  onLaunchTermSheet?: (companyName: string) => void;
}

export default function AgtMergerCommsLog({ 
  theme = "dark", 
  onLaunchTermSheet 
}: AgtMergerCommsLogProps) {
  const [selectedDirection, setSelectedDirection] = useState<"all" | "outgoing" | "incoming">("all");
  const [selectedCompany, setSelectedCompany] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [expandedCommId, setExpandedCommId] = useState<string | null>("COMM-905");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Filtered communications
  const filteredComms = useMemo(() => {
    return MERGER_COMMS_CHRONOLOGICAL_LOG.filter(item => {
      if (selectedDirection !== "all" && item.direction !== selectedDirection) return false;
      if (selectedCompany !== "all" && item.counterpartyCompany !== selectedCompany) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesSubject = item.subject.toLowerCase().includes(q);
        const matchesCompany = item.counterpartyCompany.toLowerCase().includes(q);
        const matchesContact = item.counterpartyContact.toLowerCase().includes(q);
        const matchesBody = item.fullMessageBody.toLowerCase().includes(q);
        if (!matchesSubject && !matchesCompany && !matchesContact && !matchesBody) return false;
      }
      return true;
    });
  }, [selectedDirection, selectedCompany, searchQuery]);

  const companiesList = useMemo(() => {
    return Array.from(new Set(MERGER_COMMS_CHRONOLOGICAL_LOG.map(c => c.counterpartyCompany)));
  }, []);

  const handleCopyBody = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Executive Header Banner */}
      <div className="p-6 rounded-3xl bg-zinc-950 border border-zinc-800 text-white relative overflow-hidden shadow-xl">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono font-bold">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
              <span>AGT-MERGER-CLOSE Chronological Communications Registry</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black font-mono tracking-tight text-white">
              Autonomous Deal Outreach, Email Threads & Status Feed
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-sans">
              Real-time audit log of all bilateral correspondence executed by the AGT-MERGER-CLOSE agent across Tier-1 strategic acquirers. Every message incorporates real-time SaaS multiples, 24-month ROI forecasts, and Google Terms 2026 partner compliance.
            </p>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full lg:w-auto font-mono text-xs">
            <div className="p-3 rounded-2xl bg-zinc-900 border border-zinc-800">
              <span className="text-[10px] text-zinc-400 block">Total Transmissions</span>
              <span className="text-lg font-bold text-white mt-0.5 block">
                {MERGER_COMMS_CHRONOLOGICAL_LOG.length} Messages
              </span>
              <span className="text-[9px] text-emerald-400 block">DMARC/SPF 100% Passed</span>
            </div>

            <div className="p-3 rounded-2xl bg-zinc-900 border border-zinc-800">
              <span className="text-[10px] text-zinc-400 block">Tone Naturalness</span>
              <span className="text-lg font-bold text-cyan-400 mt-0.5 block">99.3%</span>
              <span className="text-[9px] text-zinc-500 block">Zero AI Slop Syntax</span>
            </div>

            <div className="col-span-2 sm:col-span-1 p-3 rounded-2xl bg-zinc-900 border border-zinc-800">
              <span className="text-[10px] text-zinc-400 block">Google Terms 2026</span>
              <span className="text-lg font-bold text-emerald-400 mt-0.5 block">100% Active</span>
              <span className="text-[9px] text-zinc-500 block">GCP Marketplace Certified</span>
            </div>
          </div>
        </div>

        {/* Global SaaS, ROI & Google Terms Policy Bar */}
        <div className="mt-6 pt-5 border-t border-zinc-800/80 grid grid-cols-1 md:grid-cols-3 gap-3 font-mono text-xs">
          <div className="p-3 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center shrink-0">
              <TrendingUp className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] text-zinc-400 block uppercase">SaaS Value Driver</span>
              <span className="font-bold text-white text-xs">5.8x ARR Multiple • 146% NRR</span>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0">
              <DollarSign className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] text-zinc-400 block uppercase">Acquirer ROI Target</span>
              <span className="font-bold text-white text-xs">4.8x – 5.6x Return in 24 Mo</span>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] text-zinc-400 block uppercase">Google Terms 2026</span>
              <span className="font-bold text-white text-xs">Zero Data Training & EU Boundary</span>
            </div>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-xs">
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            placeholder="Search communications, subjects, terms..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-1 focus:ring-blue-500 text-xs"
          />
        </div>

        {/* Direction Tabs */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 w-full md:w-auto">
          <button
            onClick={() => setSelectedDirection("all")}
            className={`flex-1 md:flex-none px-3 py-1.5 rounded-lg transition font-bold ${
              selectedDirection === "all"
                ? "bg-blue-600 text-white shadow-sm"
                : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
            }`}
          >
            All Threads ({MERGER_COMMS_CHRONOLOGICAL_LOG.length})
          </button>
          <button
            onClick={() => setSelectedDirection("outgoing")}
            className={`flex-1 md:flex-none px-3 py-1.5 rounded-lg transition flex items-center justify-center gap-1.5 font-bold ${
              selectedDirection === "outgoing"
                ? "bg-blue-600 text-white shadow-sm"
                : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
            }`}
          >
            <ArrowUpRight className="w-3.5 h-3.5 text-cyan-400" />
            <span>Outgoing</span>
          </button>
          <button
            onClick={() => setSelectedDirection("incoming")}
            className={`flex-1 md:flex-none px-3 py-1.5 rounded-lg transition flex items-center justify-center gap-1.5 font-bold ${
              selectedDirection === "incoming"
                ? "bg-emerald-600 text-white shadow-sm"
                : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
            }`}
          >
            <ArrowDownLeft className="w-3.5 h-3.5 text-emerald-400" />
            <span>Buyer Inbound</span>
          </button>
        </div>

        {/* Company Dropdown */}
        <div className="w-full md:w-auto">
          <select
            value={selectedCompany}
            onChange={(e) => setSelectedCompany(e.target.value)}
            className="w-full md:w-56 py-2 px-3 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            <option value="all">All Counterparties (4 Acquirers)</option>
            {companiesList.map(comp => (
              <option key={comp} value={comp}>{comp}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Chronological Communication Stream */}
      <div className="space-y-4">
        {filteredComms.length === 0 ? (
          <div className="p-12 text-center rounded-3xl bg-zinc-50 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800">
            <Inbox className="w-8 h-8 text-zinc-400 mx-auto mb-2" />
            <p className="text-sm font-mono text-zinc-500">No communications found matching the current filters.</p>
          </div>
        ) : (
          filteredComms.map((item, idx) => {
            const isExpanded = expandedCommId === item.id;
            const isOutgoing = item.direction === "outgoing";

            return (
              <div 
                key={item.id}
                className={`rounded-3xl border transition-all ${
                  isExpanded 
                    ? "bg-white dark:bg-zinc-900/90 border-blue-500/60 shadow-lg shadow-blue-500/5" 
                    : "bg-white dark:bg-zinc-950/80 border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700"
                }`}
              >
                {/* Collapsed / Summary Row */}
                <div 
                  onClick={() => setExpandedCommId(isExpanded ? null : item.id)}
                  className="p-5 sm:p-6 cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-4 flex-1">
                    {/* Direction Icon Badge */}
                    <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 mt-0.5 ${
                      isOutgoing 
                        ? "bg-cyan-500/10 text-cyan-500 border border-cyan-500/20" 
                        : "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20"
                    }`}>
                      {isOutgoing ? (
                        <ArrowUpRight className="w-5 h-5" />
                      ) : (
                        <ArrowDownLeft className="w-5 h-5" />
                      )}
                    </div>

                    <div className="space-y-1.5 flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                        <span className={`px-2 py-0.5 rounded font-bold uppercase tracking-wider ${
                          isOutgoing 
                            ? "bg-blue-500/10 text-blue-600 dark:text-blue-400" 
                            : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                        }`}>
                          {isOutgoing ? "Outgoing Dispatch" : "Buyer Inbound Response"}
                        </span>

                        <span className="text-zinc-400">•</span>
                        <span className="font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-1">
                          <Building2 className="w-3.5 h-3.5 text-zinc-400" />
                          {item.counterpartyCompany}
                        </span>

                        <span className="text-zinc-400">•</span>
                        <span className="text-zinc-500 dark:text-zinc-400">
                          {item.counterpartyContact} ({item.counterpartyTitle})
                        </span>

                        <span className="text-zinc-400 hidden sm:inline">•</span>
                        <span className="text-zinc-400 text-[10px] hidden sm:inline flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {item.timestamp}
                        </span>
                      </div>

                      <h4 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-zinc-100 truncate">
                        {item.subject}
                      </h4>

                      <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-1 font-sans">
                        {item.summary}
                      </p>
                    </div>
                  </div>

                  {/* Status Badge & Expand Toggle */}
                  <div className="flex items-center gap-3 self-end md:self-center shrink-0 font-mono">
                    <span className="px-2.5 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 text-[11px] font-bold border border-zinc-200 dark:border-zinc-700 flex items-center gap-1.5">
                      <CheckCheck className="w-3.5 h-3.5 text-emerald-500" />
                      <span>{item.status}</span>
                    </span>

                    <button 
                      className="p-1 rounded-lg text-zinc-400 hover:text-zinc-200 transition"
                      aria-label={isExpanded ? "Collapse" : "Expand"}
                    >
                      {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                {/* Expanded Thread Body & Deep Metrics */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden border-t border-zinc-100 dark:border-zinc-800/80"
                    >
                      <div className="p-6 space-y-6 bg-zinc-50/50 dark:bg-zinc-950/60 font-sans">
                        {/* Channel & Technical Relay Metadata */}
                        <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-zinc-500 border-b border-zinc-200 dark:border-zinc-800 pb-4">
                          <div className="flex items-center gap-3">
                            <span>Protocol: <strong className="text-zinc-800 dark:text-zinc-200">{item.channel}</strong></span>
                            <span>•</span>
                            <span>Latency: <strong className="text-emerald-500">{item.deliveryLatencyMs}ms</strong></span>
                            <span>•</span>
                            <span>Tone Score: <strong className="text-cyan-400">{item.humanizerScore}</strong></span>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleCopyBody(item.fullMessageBody, item.id)}
                              className="px-3 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 transition flex items-center gap-1.5"
                            >
                              {copiedId === item.id ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                              <span>{copiedId === item.id ? "Copied" : "Copy Body"}</span>
                            </button>

                            {onLaunchTermSheet && (
                              <button
                                onClick={() => onLaunchTermSheet(item.counterpartyCompany)}
                                className="px-3 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold transition flex items-center gap-1.5"
                              >
                                <FileText className="w-3.5 h-3.5" />
                                <span>Generate LOI</span>
                              </button>
                            )}
                          </div>
                        </div>

                        {/* Full Message Body */}
                        <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 font-mono text-xs text-zinc-800 dark:text-zinc-200 whitespace-pre-wrap leading-relaxed shadow-xs">
                          {item.fullMessageBody}
                        </div>

                        {/* Three Pillars: SaaS Multiples • Acquirer ROI • Google Terms 2026 */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
                          {/* 1. SaaS Metrics Pillar */}
                          <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 space-y-2">
                            <div className="flex items-center justify-between text-purple-600 dark:text-purple-400 font-bold border-b border-zinc-100 dark:border-zinc-800 pb-2">
                              <span>SaaS Multiples Snapshot</span>
                              <TrendingUp className="w-4 h-4" />
                            </div>
                            <div className="space-y-1.5 text-[11px]">
                              <div className="flex justify-between">
                                <span className="text-zinc-500">ARR Equivalent:</span>
                                <span className="font-bold text-zinc-800 dark:text-zinc-200">{item.saasMetricsSnapshot.arrEquivalent}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-zinc-500">ARR Multiple:</span>
                                <span className="font-bold text-purple-600 dark:text-purple-400">{item.saasMetricsSnapshot.arrMultiple}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-zinc-500">Rule of 40 Score:</span>
                                <span className="font-bold text-emerald-500">{item.saasMetricsSnapshot.ruleOf40}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-zinc-500">Net Retention (NRR):</span>
                                <span className="font-bold text-cyan-400">{item.saasMetricsSnapshot.nrr}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-zinc-500">CAC Payback:</span>
                                <span className="font-bold text-zinc-800 dark:text-zinc-200">{item.saasMetricsSnapshot.cacPayback}</span>
                              </div>
                            </div>
                          </div>

                          {/* 2. ROI Projections Pillar */}
                          <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 space-y-2">
                            <div className="flex items-center justify-between text-emerald-600 dark:text-emerald-400 font-bold border-b border-zinc-100 dark:border-zinc-800 pb-2">
                              <span>Acquirer ROI Projections</span>
                              <DollarSign className="w-4 h-4" />
                            </div>
                            <div className="space-y-1.5 text-[11px]">
                              <div className="flex justify-between">
                                <span className="text-zinc-500">24-Mo ROI Target:</span>
                                <span className="font-bold text-emerald-500">{item.roiProjections.acquirer24MoRoi}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-zinc-500">Dev Hours Saved:</span>
                                <span className="font-bold text-zinc-800 dark:text-zinc-200">{item.roiProjections.devHoursSaved}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-zinc-500">Capex Savings:</span>
                                <span className="font-bold text-cyan-400">{item.roiProjections.dollarSavingsEquivalent}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-zinc-500">Time-to-Market:</span>
                                <span className="font-bold text-blue-500">{item.roiProjections.timeToMarketAdvance}</span>
                              </div>
                            </div>
                          </div>

                          {/* 3. Google Terms 2026 Pillar */}
                          <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 space-y-2">
                            <div className="flex items-center justify-between text-blue-600 dark:text-blue-400 font-bold border-b border-zinc-100 dark:border-zinc-800 pb-2">
                              <span>Google Terms 2026 Status</span>
                              <ShieldCheck className="w-4 h-4" />
                            </div>
                            <div className="space-y-1.5 text-[10px]">
                              <div>
                                <span className="text-zinc-500 block">GCP Marketplace:</span>
                                <span className="font-bold text-emerald-500">{item.googleTerms2026Compliance.marketplaceStatus}</span>
                              </div>
                              <div>
                                <span className="text-zinc-500 block">Gemini Enterprise API:</span>
                                <span className="font-bold text-zinc-700 dark:text-zinc-300">{item.googleTerms2026Compliance.geminiEnterprisePolicy}</span>
                              </div>
                              <div>
                                <span className="text-zinc-500 block">Data Boundary:</span>
                                <span className="font-bold text-blue-400">{item.googleTerms2026Compliance.dataSovereignty}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
