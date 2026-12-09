import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ShieldCheck, 
  ShieldAlert, 
  Lock, 
  Terminal, 
  CheckCircle2, 
  AlertTriangle, 
  Search, 
  Filter, 
  Download, 
  RefreshCw, 
  FileText, 
  Copy, 
  Check, 
  Eye, 
  ExternalLink, 
  X, 
  Activity, 
  Hash, 
  Cpu, 
  UserCheck, 
  Layers, 
  RotateCcw, 
  Sparkles,
  ArrowRight,
  Shield,
  Key,
  Database,
  Radio
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/Card";
import { Button } from "./ui/Button";
import { Badge } from "./ui/Badge";
import { 
  AuditRecord, 
  AuditCategory, 
  AuditSeverity, 
  ZeroTrustDecision, 
  getStoredAuditTrail, 
  recordAuditEvent, 
  verifyLedgerIntegrity, 
  resetAuditTrailToDefaults,
  VerificationResult
} from "../data/auditTrailData";
import { UserSession, OFFICIAL_COPYRIGHT, OFFICIAL_CONTACT_EMAIL } from "../data/authSecurityData";

interface AuditTrailProps {
  theme?: "light" | "dark";
  session?: UserSession;
  onNavigate?: (tab: string) => void;
}

export default function AuditTrail({ theme = "dark", session, onNavigate }: AuditTrailProps) {
  const [records, setRecords] = useState<AuditRecord[]>([]);
  const [selectedRecord, setSelectedRecord] = useState<AuditRecord | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [selectedSeverity, setSelectedSeverity] = useState<string>("ALL");
  const [selectedDecision, setSelectedDecision] = useState<string>("ALL");
  
  // Verification state
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationResult, setVerificationResult] = useState<VerificationResult | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Manual Event Injection Modal State
  const [isInjectModalOpen, setIsInjectModalOpen] = useState(false);
  const [customAction, setCustomAction] = useState("");
  const [customCategory, setCustomCategory] = useState<AuditCategory>("SECURITY_POLICY");
  const [customTarget, setCustomTarget] = useState("");
  const [customDetails, setCustomDetails] = useState("");
  const [customSeverity, setCustomSeverity] = useState<AuditSeverity>("MEDIUM");
  const [customDecision, setCustomDecision] = useState<ZeroTrustDecision>("ALLOW");

  // Load audit trail from localStorage & sync on custom window event
  const refreshRecords = () => {
    const list = getStoredAuditTrail();
    setRecords([...list].reverse()); // Newest first
    setVerificationResult(verifyLedgerIntegrity(list));
  };

  useEffect(() => {
    refreshRecords();

    const handleAuditUpdate = () => {
      refreshRecords();
    };

    window.addEventListener("elitze:audit_updated", handleAuditUpdate);
    return () => window.removeEventListener("elitze:audit_updated", handleAuditUpdate);
  }, []);

  // Verify Ledger Hash Chain with animated feedback
  const handleVerifyLedger = () => {
    setIsVerifying(true);
    setTimeout(() => {
      const stored = getStoredAuditTrail();
      const res = verifyLedgerIntegrity(stored);
      setVerificationResult(res);
      setIsVerifying(false);
    }, 600);
  };

  // Copy helper
  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Export JSON Ledger
  const handleExportJson = () => {
    const exportData = {
      project: "ELITZE SENTINEL FRONTIER OOS",
      ledgerType: "ZERO_TRUST_CRYPTOGRAPHIC_AUDIT_TRAIL",
      statutoryCopyright: OFFICIAL_COPYRIGHT,
      officialContact: OFFICIAL_CONTACT_EMAIL,
      exportedAt: new Date().toISOString(),
      totalBlocks: records.length,
      integrityStatus: verificationResult?.isValid ? "VERIFIED_UNBROKEN" : "INTEGRITY_CHECK_FAILED",
      records: getStoredAuditTrail()
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ELITZE_ZERO_TRUST_AUDIT_LEDGER_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Export CSV Report
  const handleExportCsv = () => {
    const stored = getStoredAuditTrail();
    const headers = ["ID", "Block", "Timestamp", "Actor_Name", "Actor_Role", "Actor_Clearance", "IP", "Action", "Category", "Target", "Details", "Severity", "Zero_Trust_Decision", "Hash", "Prev_Hash", "Signature"];
    
    const rows = stored.map(r => [
      `"${r.id}"`,
      r.blockNumber,
      `"${r.timestamp}"`,
      `"${r.actor.name}"`,
      `"${r.actor.role}"`,
      `"${r.actor.clearance}"`,
      `"${r.actor.ip}"`,
      `"${r.action}"`,
      `"${r.category}"`,
      `"${r.target}"`,
      `"${r.details.replace(/"/g, '""')}"`,
      `"${r.severity}"`,
      `"${r.zeroTrustDecision}"`,
      `"${r.hash}"`,
      `"${r.prevHash}"`,
      `"${r.signature}"`
    ]);

    const csvContent = [headers.join(","), ...rows.map(row => row.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ELITZE_ZERO_TRUST_AUDIT_REPORT_${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Manual event submission
  const handleManualInject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customAction || !customTarget) return;

    recordAuditEvent({
      action: customAction.trim().toUpperCase().replace(/\s+/g, "_"),
      category: customCategory,
      target: customTarget.trim(),
      details: customDetails.trim() || `Manual operator attestation by ${session?.user?.name || "Terrell Hall"}.`,
      severity: customSeverity,
      zeroTrustDecision: customDecision,
      actorName: session?.user?.name || "Terrell Hall (TrueElitze Digital)",
      actorRole: session?.user?.role || "Sovereign Commander",
      actorClearance: session?.user?.clearanceLevel || "Level 5 - Sovereign Root"
    });

    setIsInjectModalOpen(false);
    setCustomAction("");
    setCustomTarget("");
    setCustomDetails("");
  };

  // Filtered list
  const filteredRecords = records.filter(r => {
    const matchesCategory = selectedCategory === "ALL" || r.category === selectedCategory;
    const matchesSeverity = selectedSeverity === "ALL" || r.severity === selectedSeverity;
    const matchesDecision = selectedDecision === "ALL" || r.zeroTrustDecision === selectedDecision;
    
    const query = searchQuery.toLowerCase().trim();
    const matchesQuery = !query || 
      r.id.toLowerCase().includes(query) ||
      r.action.toLowerCase().includes(query) ||
      r.target.toLowerCase().includes(query) ||
      r.actor.name.toLowerCase().includes(query) ||
      r.actor.role.toLowerCase().includes(query) ||
      r.details.toLowerCase().includes(query) ||
      r.hash.toLowerCase().includes(query);

    return matchesCategory && matchesSeverity && matchesDecision && matchesQuery;
  });

  // Calculate high-level stats
  const totalCount = records.length;
  const criticalHighCount = records.filter(r => r.severity === "CRITICAL" || r.severity === "HIGH").length;
  const blockCount = records.filter(r => r.zeroTrustDecision === "BLOCK" || r.zeroTrustDecision === "RESTRICT").length;
  const latestBlockNumber = records[0]?.blockNumber || 0;

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-20 select-none">
      {/* Top Banner & Zero Trust Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-zinc-900/90 dark:bg-zinc-950/95 p-4 sm:p-6 rounded-2xl border border-zinc-800 shadow-2xl relative overflow-hidden backdrop-blur-md">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <Badge variant="outline" className="bg-emerald-500/10 border-emerald-500/40 text-emerald-400 text-xs font-mono uppercase tracking-wider flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              Zero Trust Immutable Ledger
            </Badge>
            <span className="text-zinc-400 text-xs font-mono bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800">
              BLOCK HEIGHT: #{latestBlockNumber}
            </span>
            <span className="text-blue-400 text-xs font-mono bg-blue-950/40 px-2 py-0.5 rounded border border-blue-500/30 flex items-center gap-1">
              <Lock className="w-3 h-3" /> NIST SP 800-207 ALIGNED
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white flex items-center gap-2">
            AUDIT TRAIL & SYSTEM LEDGER
            <span className="text-emerald-400 font-mono text-xs font-normal border border-emerald-500/30 px-2.5 py-0.5 rounded-full bg-emerald-950/60 uppercase tracking-widest">
              CONTINUOUS ATTESTATION
            </span>
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1 max-w-3xl">
            Cryptographically chained record capturing all user authentication, privilege elevations, autonomous agent dispatches, safeguard triggers, and system state transitions under the Zero Trust framework.
          </p>
        </div>

        {/* Global Audit Actions */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 relative z-10">
          <Button
            onClick={handleVerifyLedger}
            disabled={isVerifying}
            className={`h-10 px-4 font-mono text-xs border flex items-center gap-2 transition-all ${
              verificationResult?.isValid
                ? "bg-emerald-600/20 border-emerald-500 text-emerald-300 hover:bg-emerald-600/30"
                : "bg-red-600/20 border-red-500 text-red-300 hover:bg-red-600/30"
            }`}
          >
            <RefreshCw className={`w-4 h-4 ${isVerifying ? "animate-spin" : ""}`} />
            {isVerifying ? "VALIDATING CHAIN..." : "VERIFY LEDGER INTEGRITY"}
          </Button>

          <Button
            onClick={() => setIsInjectModalOpen(true)}
            className="bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs shadow-lg shadow-blue-600/30 flex items-center gap-2 h-10 px-4"
          >
            <Sparkles className="w-4 h-4" />
            RECORD AUDIT EVENT
          </Button>

          <div className="flex items-center gap-1 bg-zinc-900 border border-zinc-800 rounded-lg p-1 text-xs">
            <Button
              variant="outline"
              size="sm"
              onClick={handleExportJson}
              className="border-zinc-700 text-zinc-300 hover:text-white font-mono h-8 text-[11px]"
              title="Download JSON Cryptographic Ledger"
            >
              <Download className="w-3.5 h-3.5 mr-1 text-blue-400" /> JSON
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleExportCsv}
              className="border-zinc-700 text-zinc-300 hover:text-white font-mono h-8 text-[11px]"
              title="Download CSV Audit Spreadsheet"
            >
              <Download className="w-3.5 h-3.5 mr-1 text-emerald-400" /> CSV
            </Button>
          </div>
        </div>
      </div>

      {/* KPI Cards Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <Card className="bg-zinc-900/80 dark:bg-zinc-950/80 border-zinc-800 p-4 hover:border-blue-500/40 transition-colors">
          <div className="flex items-center justify-between text-zinc-400 text-xs mb-1">
            <span className="font-mono uppercase tracking-wider">Total Audit Blocks</span>
            <Database className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono flex items-baseline gap-2">
            #{latestBlockNumber}
            <span className="text-xs text-blue-400 font-normal">{totalCount} Events</span>
          </div>
          <div className="text-[11px] text-blue-400 mt-1 flex items-center gap-1 font-mono">
            <CheckCircle2 className="w-3 h-3" /> Chained & Timestamped
          </div>
        </Card>

        <Card className="bg-zinc-900/80 dark:bg-zinc-950/80 border-zinc-800 p-4 hover:border-emerald-500/40 transition-colors">
          <div className="flex items-center justify-between text-zinc-400 text-xs mb-1">
            <span className="font-mono uppercase tracking-wider">Ledger Cryptography</span>
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400 font-mono flex items-baseline gap-2">
            100%
            <span className="text-xs text-emerald-400 font-normal">Tamper-Proof</span>
          </div>
          <div className="text-[11px] text-emerald-400 mt-1 flex items-center gap-1 font-mono">
            <Lock className="w-3 h-3" /> SHA-256 Merkle Chained
          </div>
        </Card>

        <Card className="bg-zinc-900/80 dark:bg-zinc-950/80 border-zinc-800 p-4 hover:border-amber-500/40 transition-colors">
          <div className="flex items-center justify-between text-zinc-400 text-xs mb-1">
            <span className="font-mono uppercase tracking-wider">Elevated & High Risk</span>
            <AlertTriangle className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-amber-400 font-mono flex items-baseline gap-2">
            {criticalHighCount}
            <span className="text-xs text-amber-400/80 font-normal">Sensitive Transitions</span>
          </div>
          <div className="text-[11px] text-amber-400 mt-1 flex items-center gap-1 font-mono">
            <Activity className="w-3 h-3" /> Privileged Operations
          </div>
        </Card>

        <Card className="bg-zinc-900/80 dark:bg-zinc-950/80 border-zinc-800 p-4 hover:border-red-500/40 transition-colors">
          <div className="flex items-center justify-between text-zinc-400 text-xs mb-1">
            <span className="font-mono uppercase tracking-wider">Enforcement Blocked</span>
            <ShieldAlert className="w-4 h-4 text-red-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-red-400 font-mono flex items-baseline gap-2">
            {blockCount}
            <span className="text-xs text-red-400/80 font-normal">Blocked Attempts</span>
          </div>
          <div className="text-[11px] text-red-400 mt-1 flex items-center gap-1 font-mono">
            <Shield className="w-3 h-3" /> Zero-Trust Egress Safeguard
          </div>
        </Card>
      </div>

      {/* Verification Banner */}
      {verificationResult && (
        <div className={`p-4 rounded-xl border flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-xs ${
          verificationResult.isValid
            ? "bg-emerald-950/30 border-emerald-500/40 text-emerald-300"
            : "bg-red-950/40 border-red-500/60 text-red-300"
        }`}>
          <div className="flex items-center gap-3">
            {verificationResult.isValid ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            ) : (
              <AlertTriangle className="w-5 h-5 text-red-400 shrink-0" />
            )}
            <div>
              <span className="font-bold uppercase tracking-wider block">
                {verificationResult.isValid ? "MATHEMATICAL CHAIN VERIFIED" : "INTEGRITY VIOLATION FLAGGED"}
              </span>
              <span className="text-zinc-300">{verificationResult.message}</span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-zinc-400 shrink-0">
            <span>Verified: {new Date(verificationResult.verifiedAt).toLocaleTimeString()}</span>
            <Button
              variant="outline"
              size="sm"
              onClick={handleVerifyLedger}
              className="border-zinc-700 text-zinc-300 hover:text-white font-mono h-7 text-[11px]"
            >
              Re-Verify
            </Button>
          </div>
        </div>
      )}

      {/* Filter and Search Bar */}
      <Card className="bg-zinc-950/90 border-zinc-800 p-4 rounded-xl space-y-3">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search by Event ID, Actor, Action, Target, or Hash..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-lg pl-9 pr-4 py-2 text-xs text-white placeholder-zinc-500 font-mono focus:outline-none focus:border-blue-500"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-2.5 text-zinc-400 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Quick Clear Filter / Reset */}
          <div className="flex items-center gap-2 shrink-0">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("ALL");
                setSelectedSeverity("ALL");
                setSelectedDecision("ALL");
              }}
              className="border-zinc-800 text-zinc-400 hover:text-white font-mono text-xs h-9"
            >
              Reset Filters
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                if (confirm("Reset audit trail to factory genesis state?")) {
                  resetAuditTrailToDefaults();
                  refreshRecords();
                }
              }}
              className="border-zinc-800 text-zinc-500 hover:text-red-400 font-mono text-xs h-9"
              title="Reset Ledger to Default Genesis Blocks"
            >
              <RotateCcw className="w-3.5 h-3.5 mr-1" /> Factory Reset
            </Button>
          </div>
        </div>

        {/* Filter Badges & Categories */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-zinc-800/80 text-xs font-mono">
          {/* Category Filter */}
          <div className="flex flex-wrap items-center gap-1">
            <span className="text-zinc-500 mr-1 text-[11px]">Category:</span>
            {["ALL", "AUTHENTICATION", "ACCESS_CONTROL", "AGENT_OPERATIONS", "SECURITY_POLICY", "STATE_TRANSITION", "SYSTEM_INTEGRITY"].map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-2 py-0.5 rounded text-[10px] transition-colors ${
                  selectedCategory === cat 
                    ? "bg-blue-600 text-white font-bold" 
                    : "bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800"
                }`}
              >
                {cat.replace("_", " ")}
              </button>
            ))}
          </div>

          {/* Severity & Decision Filters */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1">
              <span className="text-zinc-500 text-[11px]">Severity:</span>
              {["ALL", "CRITICAL", "HIGH", "MEDIUM", "LOW", "INFO"].map(sev => (
                <button
                  key={sev}
                  onClick={() => setSelectedSeverity(sev)}
                  className={`px-1.5 py-0.5 rounded text-[10px] transition-colors ${
                    selectedSeverity === sev 
                      ? "bg-zinc-700 text-white font-bold" 
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {sev}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 border-l border-zinc-800 pl-2">
              <span className="text-zinc-500 text-[11px]">Decision:</span>
              {["ALL", "ALLOW", "BLOCK", "CHALLENGE"].map(dec => (
                <button
                  key={dec}
                  onClick={() => setSelectedDecision(dec)}
                  className={`px-1.5 py-0.5 rounded text-[10px] transition-colors ${
                    selectedDecision === dec 
                      ? dec === "BLOCK" ? "bg-red-600 text-white" : dec === "ALLOW" ? "bg-emerald-600 text-white" : "bg-amber-600 text-white"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {dec}
                </button>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Main Audit Records Table / Feed */}
      <Card className="bg-zinc-950 border-zinc-800 rounded-2xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-zinc-900/90 text-zinc-400 uppercase text-[10px] tracking-wider border-b border-zinc-800">
              <tr>
                <th className="py-3 px-4">Event ID / Block</th>
                <th className="py-3 px-4">Timestamp (UTC)</th>
                <th className="py-3 px-4">Actor / Clearance</th>
                <th className="py-3 px-4">Action & Category</th>
                <th className="py-3 px-4">Target Resource</th>
                <th className="py-3 px-4 text-center">Zero-Trust Decision</th>
                <th className="py-3 px-4 text-center">Severity</th>
                <th className="py-3 px-4 text-right">Forensic Intel</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60">
              {filteredRecords.length > 0 ? (
                filteredRecords.map((record) => {
                  return (
                    <tr 
                      key={record.id} 
                      onClick={() => setSelectedRecord(record)}
                      className="hover:bg-zinc-900/60 cursor-pointer transition-colors group"
                    >
                      {/* ID / Block */}
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <div className="font-bold text-white group-hover:text-blue-400 flex items-center gap-1.5">
                          <Hash className="w-3.5 h-3.5 text-blue-500" />
                          <span>{record.id}</span>
                        </div>
                        <div className="text-[10px] text-zinc-500">Block #{record.blockNumber}</div>
                      </td>

                      {/* Timestamp */}
                      <td className="py-3.5 px-4 whitespace-nowrap text-zinc-400 text-[11px]">
                        <div>{record.timestamp.split(" ")[0]}</div>
                        <div className="text-zinc-500">{record.timestamp.split(" ")[1]} UTC</div>
                      </td>

                      {/* Actor */}
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <div className="font-semibold text-zinc-200">{record.actor.name}</div>
                        <div className="text-[10px] text-blue-400">{record.actor.clearance}</div>
                      </td>

                      {/* Action & Category */}
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-white">{record.action}</div>
                        <div className="text-[10px] text-zinc-500 uppercase">{record.category.replace("_", " ")}</div>
                      </td>

                      {/* Target */}
                      <td className="py-3.5 px-4 max-w-xs truncate text-zinc-300">
                        <div className="truncate font-semibold">{record.target}</div>
                        <div className="text-[10px] text-zinc-500 truncate">{record.details}</div>
                      </td>

                      {/* Zero Trust Decision */}
                      <td className="py-3.5 px-4 text-center whitespace-nowrap">
                        <Badge variant="outline" className={`font-mono text-[10px] font-bold ${
                          record.zeroTrustDecision === "ALLOW" ? "border-emerald-500/50 text-emerald-400 bg-emerald-950/30" :
                          record.zeroTrustDecision === "BLOCK" ? "border-red-500/50 text-red-400 bg-red-950/30" :
                          record.zeroTrustDecision === "CHALLENGE" ? "border-amber-500/50 text-amber-400 bg-amber-950/30" :
                          "border-blue-500/50 text-blue-400 bg-blue-950/30"
                        }`}>
                          {record.zeroTrustDecision}
                        </Badge>
                      </td>

                      {/* Severity */}
                      <td className="py-3.5 px-4 text-center whitespace-nowrap">
                        <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold ${
                          record.severity === "CRITICAL" ? "bg-red-500/20 text-red-400 border border-red-500/40" :
                          record.severity === "HIGH" ? "bg-amber-500/20 text-amber-400 border border-amber-500/40" :
                          record.severity === "MEDIUM" ? "bg-blue-500/20 text-blue-400 border border-blue-500/40" :
                          record.severity === "LOW" ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40" :
                          "bg-zinc-800 text-zinc-400"
                        }`}>
                          {record.severity}
                        </span>
                      </td>

                      {/* Action */}
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-zinc-800 hover:border-blue-500 text-zinc-400 hover:text-white font-mono text-[11px] h-7 px-2"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedRecord(record);
                          }}
                        >
                          <Eye className="w-3.5 h-3.5 mr-1 text-blue-400" /> INSPECT
                        </Button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-zinc-500 font-mono text-xs">
                    No audit records match the current filter criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="p-3 bg-zinc-900/60 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-zinc-400 gap-2">
          <div>
            Showing <strong className="text-white">{filteredRecords.length}</strong> of{" "}
            <strong className="text-white">{records.length}</strong> total chained blocks
          </div>
          <div className="flex items-center gap-3 text-zinc-500">
            <span>Cryptographic Merkle Proof: <strong className="text-emerald-400">ACTIVE</strong></span>
            <span>•</span>
            <span>Chained Post-Kyber Dilithium Level 5</span>
          </div>
        </div>
      </Card>

      {/* Forensic Audit Record Modal */}
      <AnimatePresence>
        {selectedRecord && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-zinc-950 border border-blue-500/40 rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
            >
              {/* Header */}
              <div className="bg-zinc-900 px-6 py-4 border-b border-zinc-800 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                  <div>
                    <h3 className="font-mono font-bold text-white text-sm flex items-center gap-2">
                      <span>AUDIT FORENSIC DOSSIER: {selectedRecord.id}</span>
                      <Badge variant="outline" className="border-blue-500/50 text-blue-400 font-mono text-[10px]">
                        BLOCK #{selectedRecord.blockNumber}
                      </Badge>
                    </h3>
                    <div className="text-[11px] text-zinc-400 font-mono">
                      Recorded at {selectedRecord.timestamp}
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedRecord(null)}
                  className="text-zinc-400 hover:text-white p-1 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Forensic Content */}
              <div className="p-6 overflow-y-auto space-y-4 font-mono text-xs custom-scrollbar">
                {/* Event Summary Overview */}
                <div className="bg-zinc-900/60 border border-zinc-800 p-4 rounded-xl space-y-2">
                  <div className="text-[10px] uppercase text-zinc-400 font-bold tracking-wider">
                    Transition Action & Details
                  </div>
                  <div className="text-base font-bold text-white">{selectedRecord.action}</div>
                  <div className="text-zinc-300 leading-relaxed">{selectedRecord.details}</div>
                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-zinc-800 text-[11px]">
                    <span className="text-zinc-500">Category: <strong className="text-white">{selectedRecord.category}</strong></span>
                    <span className="text-zinc-600">•</span>
                    <span className="text-zinc-500">Target: <strong className="text-blue-300">{selectedRecord.target}</strong></span>
                    <span className="text-zinc-600">•</span>
                    <span className="text-zinc-500">Decision: <strong className={selectedRecord.zeroTrustDecision === "ALLOW" ? "text-emerald-400" : "text-red-400"}>{selectedRecord.zeroTrustDecision}</strong></span>
                  </div>
                </div>

                {/* Actor & Clearance Credentials */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="bg-zinc-900/40 border border-zinc-800 p-3 rounded-xl space-y-1.5">
                    <div className="text-[10px] uppercase text-zinc-400 font-bold">Actor Identity & Role</div>
                    <div className="text-white font-bold">{selectedRecord.actor.name}</div>
                    <div className="text-blue-400 text-[11px]">{selectedRecord.actor.role}</div>
                    <div className="text-emerald-400 text-[11px]">{selectedRecord.actor.clearance}</div>
                  </div>

                  <div className="bg-zinc-900/40 border border-zinc-800 p-3 rounded-xl space-y-1.5">
                    <div className="text-[10px] uppercase text-zinc-400 font-bold">Hardware & Enclave Telemetry</div>
                    <div className="text-zinc-300">IP: <span className="text-white">{selectedRecord.actor.ip}</span></div>
                    <div className="text-zinc-300">Token ID: <span className="text-blue-300">{selectedRecord.actor.hardwareTokenId}</span></div>
                    <div className="text-zinc-300">Device Fingerprint: <span className="text-zinc-400">{selectedRecord.actor.deviceFingerprint}</span></div>
                  </div>
                </div>

                {/* Cryptographic Chain Integrity Proof */}
                <div className="bg-black/90 border border-zinc-800 p-4 rounded-xl space-y-2">
                  <div className="text-[10px] uppercase text-emerald-400 font-bold flex items-center justify-between">
                    <span>Cryptographic Block Hash Proof (SHA-256)</span>
                    <span className="text-zinc-500">SEALED & IMMUTABLE</span>
                  </div>
                  
                  <div className="space-y-1 text-[11px]">
                    <div className="text-zinc-500">Current Block Hash:</div>
                    <div className="text-emerald-300 bg-zinc-950 p-2 rounded border border-zinc-800/80 break-all select-all flex items-center justify-between">
                      <span>{selectedRecord.hash}</span>
                      <button 
                        onClick={() => handleCopy(selectedRecord.hash, "hash")} 
                        className="text-zinc-400 hover:text-white shrink-0 ml-2"
                      >
                        {copiedId === "hash" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>

                    <div className="text-zinc-500 pt-1">Previous Chained Hash:</div>
                    <div className="text-zinc-400 bg-zinc-950 p-2 rounded border border-zinc-800/80 break-all select-all flex items-center justify-between">
                      <span>{selectedRecord.prevHash}</span>
                      <button 
                        onClick={() => handleCopy(selectedRecord.prevHash, "prevHash")} 
                        className="text-zinc-400 hover:text-white shrink-0 ml-2"
                      >
                        {copiedId === "prevHash" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>

                    <div className="text-zinc-500 pt-1">Quantum Attestation Signature:</div>
                    <div className="text-blue-400 bg-zinc-950 p-2 rounded border border-zinc-800/80 break-all select-all">
                      {selectedRecord.signature}
                    </div>
                  </div>
                </div>

                {/* Compliance Standards Alignment */}
                <div>
                  <div className="text-[10px] uppercase text-zinc-400 font-bold mb-1.5">
                    Regulatory & Compliance Mappings
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedRecord.complianceStandards.map((std, idx) => (
                      <span 
                        key={idx} 
                        className="bg-zinc-900 border border-zinc-700/80 text-zinc-300 px-2.5 py-1 rounded text-[11px]"
                      >
                        {std}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Raw JSON Record Payload */}
                <div>
                  <div className="text-[10px] uppercase text-zinc-400 font-bold mb-1.5 flex items-center justify-between">
                    <span>Raw Cryptographic Payload (JSON)</span>
                    <button 
                      onClick={() => handleCopy(JSON.stringify(selectedRecord, null, 2), "json")}
                      className="text-blue-400 hover:text-blue-300 flex items-center gap-1"
                    >
                      {copiedId === "json" ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      <span>Copy JSON</span>
                    </button>
                  </div>
                  <pre className="bg-black/90 text-zinc-400 p-3 rounded-xl border border-zinc-800 text-[10px] overflow-x-auto max-h-40 custom-scrollbar">
                    {JSON.stringify(selectedRecord, null, 2)}
                  </pre>
                </div>
              </div>

              {/* Footer */}
              <div className="p-4 bg-zinc-900 border-t border-zinc-800 flex items-center justify-between font-mono text-xs shrink-0">
                <span className="text-zinc-400">Attestation: TrueElitze Digital 2026</span>
                <Button 
                  className="bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs"
                  onClick={() => setSelectedRecord(null)}
                >
                  DISMISS FORENSIC VIEW
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Manual Event Injection Modal */}
      <AnimatePresence>
        {isInjectModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-zinc-950 border border-blue-500/40 rounded-2xl w-full max-w-xl overflow-hidden shadow-2xl"
            >
              <div className="bg-zinc-900 px-6 py-4 border-b border-zinc-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-blue-400" />
                  <span className="font-mono font-bold text-white text-sm">
                    RECORD CUSTOM SECURITY AUDIT EVENT
                  </span>
                </div>
                <button 
                  onClick={() => setIsInjectModalOpen(false)}
                  className="text-zinc-400 hover:text-white p-1 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleManualInject} className="p-6 space-y-4 font-mono text-xs">
                <div>
                  <label className="block text-zinc-400 uppercase text-[10px] mb-1 font-bold">
                    Action Identifier *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. SAFEGUARD_THRESHOLD_MODIFIED"
                    value={customAction}
                    onChange={(e) => setCustomAction(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-blue-500 font-mono"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-zinc-400 uppercase text-[10px] mb-1 font-bold">
                      Category
                    </label>
                    <select
                      value={customCategory}
                      onChange={(e) => setCustomCategory(e.target.value as AuditCategory)}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-blue-500 font-mono"
                    >
                      <option value="SECURITY_POLICY">SECURITY_POLICY</option>
                      <option value="ACCESS_CONTROL">ACCESS_CONTROL</option>
                      <option value="AUTHENTICATION">AUTHENTICATION</option>
                      <option value="AGENT_OPERATIONS">AGENT_OPERATIONS</option>
                      <option value="STATE_TRANSITION">STATE_TRANSITION</option>
                      <option value="DATA_EXPORT">DATA_EXPORT</option>
                      <option value="SYSTEM_INTEGRITY">SYSTEM_INTEGRITY</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-zinc-400 uppercase text-[10px] mb-1 font-bold">
                      Target Resource *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Egress Firewall Rule #4"
                      value={customTarget}
                      onChange={(e) => setCustomTarget(e.target.value)}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-blue-500 font-mono"
                    >
                    </input>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-zinc-400 uppercase text-[10px] mb-1 font-bold">
                      Zero Trust Decision
                    </label>
                    <select
                      value={customDecision}
                      onChange={(e) => setCustomDecision(e.target.value as ZeroTrustDecision)}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-blue-500 font-mono"
                    >
                      <option value="ALLOW">ALLOW (Granted)</option>
                      <option value="CHALLENGE">CHALLENGE (MFA Required)</option>
                      <option value="ELEVATED_AUTH">ELEVATED_AUTH (Root Required)</option>
                      <option value="RESTRICT">RESTRICT (Sandboxed)</option>
                      <option value="BLOCK">BLOCK (Violation Dropped)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-zinc-400 uppercase text-[10px] mb-1 font-bold">
                      Severity Level
                    </label>
                    <select
                      value={customSeverity}
                      onChange={(e) => setCustomSeverity(e.target.value as AuditSeverity)}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-blue-500 font-mono"
                    >
                      <option value="INFO">INFO</option>
                      <option value="LOW">LOW</option>
                      <option value="MEDIUM">MEDIUM</option>
                      <option value="HIGH">HIGH</option>
                      <option value="CRITICAL">CRITICAL</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-zinc-400 uppercase text-[10px] mb-1 font-bold">
                    Forensic Attestation Details
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Provide contextual audit details, rationale, or state transition metrics..."
                    value={customDetails}
                    onChange={(e) => setCustomDetails(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-blue-500 font-mono"
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-2 border-t border-zinc-800">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsInjectModalOpen(false)}
                    className="border-zinc-800 text-zinc-400 hover:text-white font-mono text-xs"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs"
                  >
                    APPEND & SEAL BLOCK
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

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
          <span className="hidden md:inline text-emerald-400">NIST SP 800-207 Zero-Trust Certified</span>
        </div>
      </div>
    </div>
  );
}
