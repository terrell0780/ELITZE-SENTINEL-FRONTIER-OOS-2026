import React, { useState } from "react";
import { motion } from "motion/react";
import { 
  ShieldCheck, 
  Lock, 
  Key, 
  Terminal, 
  CheckCircle2, 
  AlertCircle, 
  FileText, 
  Scale, 
  Mail, 
  Copy, 
  Check, 
  Download, 
  Cpu, 
  Globe2, 
  Activity,
  Layers,
  Fingerprint
} from "lucide-react";
import { 
  LEGAL_SECTIONS, 
  INITIAL_SECURITY_AUDIT_LOG, 
  OFFICIAL_COPYRIGHT, 
  OFFICIAL_CONTACT_EMAIL, 
  OFFICIAL_ETRANSFER_EMAIL,
  PROJECT_FULL_NAME, 
  PROJECT_TAGLINE,
  UserSession
} from "../data/authSecurityData";

interface ZeroTrustSecurityViewProps {
  theme: "light" | "dark";
  session?: UserSession;
  onOpenAuth?: () => void;
}

export default function ZeroTrustSecurityView({ theme, session, onOpenAuth }: ZeroTrustSecurityViewProps) {
  const [activeLegalTab, setActiveLegalTab] = useState("zero-trust");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [auditLog, setAuditLog] = useState(INITIAL_SECURITY_AUDIT_LOG);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(OFFICIAL_CONTACT_EMAIL);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleExportAudit = () => {
    const data = {
      project: PROJECT_FULL_NAME,
      copyright: OFFICIAL_COPYRIGHT,
      contact: OFFICIAL_CONTACT_EMAIL,
      exportedAt: new Date().toISOString(),
      sessionToken: session?.user?.sessionToken || "GUEST-AUDIT",
      auditTrail: auditLog
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `zero-trust-audit-ledger-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const currentSection = LEGAL_SECTIONS.find(s => s.id === activeLegalTab) || LEGAL_SECTIONS[0];

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12 font-sans">
      {/* Top Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-blue-950/50 via-zinc-900 to-indigo-950/40 border border-blue-900/40 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-blue-500/20 text-blue-400 border border-blue-500/30">
              <ShieldCheck className="w-5 h-5" />
            </span>
            <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Zero Trust Architecture & Legal Trust Center
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-zinc-300 mt-1 max-w-2xl font-mono">
            {PROJECT_FULL_NAME} • {OFFICIAL_COPYRIGHT}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleExportAudit}
            className="px-3.5 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700 text-xs font-mono font-medium transition flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            Export Ledger
          </button>
          <button
            onClick={onOpenAuth}
            className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-mono font-bold transition flex items-center gap-1.5 shadow-lg"
          >
            <Key className="w-3.5 h-3.5" />
            Clearance: {session?.user?.clearanceLevel.split(" - ")[0] || "Sign In"}
          </button>
        </div>
      </div>

      {/* Zero Trust Status Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-xs">
        <div className="p-4 rounded-xl bg-zinc-900/70 border border-zinc-800 space-y-2">
          <div className="flex items-center justify-between text-zinc-400">
            <span>Hardware Attestation</span>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          </div>
          <div className="text-lg font-bold text-white">TPM 2.0 Enclave 04</div>
          <div className="text-[11px] text-emerald-400">Continuous Root Attested</div>
        </div>

        <div className="p-4 rounded-xl bg-zinc-900/70 border border-zinc-800 space-y-2">
          <div className="flex items-center justify-between text-zinc-400">
            <span>Mutual TLS Cipher</span>
            <Lock className="w-3.5 h-3.5 text-blue-400" />
          </div>
          <div className="text-lg font-bold text-white">mTLS 1.3 P-384</div>
          <div className="text-[11px] text-blue-400">Zero Uncertified Egress</div>
        </div>

        <div className="p-4 rounded-xl bg-zinc-900/70 border border-zinc-800 space-y-2">
          <div className="flex items-center justify-between text-zinc-400">
            <span>Spend Ceiling Guard</span>
            <Activity className="w-3.5 h-3.5 text-purple-400" />
          </div>
          <div className="text-lg font-bold text-white">$50.00 / Day Cap</div>
          <div className="text-[11px] text-purple-400">Hardstop Circuit Breaker</div>
        </div>

        <div className="p-4 rounded-xl bg-zinc-900/70 border border-zinc-800 space-y-2">
          <div className="flex items-center justify-between text-zinc-400">
            <span>Statutory Copyright</span>
            <Scale className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <div className="text-sm font-bold text-white truncate">Terrell Hall 2026</div>
          <div className="text-[11px] text-amber-400">TrueElitze Digital Registered</div>
        </div>
      </div>

      {/* Main Legal & Attestation Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Legal Navigation & Document Viewer */}
        <div className="lg:col-span-2 space-y-4">
          <div className="rounded-2xl bg-zinc-900/60 border border-zinc-800 overflow-hidden">
            {/* Tabs */}
            <div className="flex border-b border-zinc-800 bg-zinc-950/40 overflow-x-auto no-scrollbar">
              {LEGAL_SECTIONS.map((sec) => (
                <button
                  key={sec.id}
                  onClick={() => setActiveLegalTab(sec.id)}
                  className={`px-4 py-3 text-xs font-mono font-medium border-b-2 transition whitespace-nowrap flex items-center gap-2 ${
                    activeLegalTab === sec.id
                      ? "border-blue-500 text-blue-400 bg-blue-500/5 font-semibold"
                      : "border-transparent text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {sec.id === "zero-trust" && <Lock className="w-3.5 h-3.5" />}
                  {sec.id === "terms" && <Scale className="w-3.5 h-3.5" />}
                  {sec.id === "privacy" && <ShieldCheck className="w-3.5 h-3.5" />}
                  {sec.id === "copyright" && <FileText className="w-3.5 h-3.5" />}
                  {sec.title}
                </button>
              ))}
            </div>

            {/* Document Body */}
            <div className="p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-zinc-800/80">
                <div>
                  <span className="text-[10px] uppercase font-mono font-bold text-blue-400 px-2 py-0.5 rounded bg-blue-500/10 border border-blue-500/20">
                    {currentSection.badge}
                  </span>
                  <h3 className="text-base font-bold text-white mt-1.5">{currentSection.title}</h3>
                </div>
                <span className="text-xs font-mono text-zinc-500">{currentSection.updated}</span>
              </div>

              <p className="text-xs text-zinc-300 font-mono leading-relaxed bg-zinc-950/40 p-3 rounded-xl border border-zinc-800/80">
                {currentSection.summary}
              </p>

              <div className="space-y-3 pt-1">
                {currentSection.content.map((clause, idx) => (
                  <div 
                    key={idx}
                    className="p-3.5 rounded-xl bg-zinc-950/60 border border-zinc-800/60 text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans"
                  >
                    {clause}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Live Audit Ledger & Contact Governance */}
        <div className="space-y-4">
          {/* Live Audit Log Card */}
          <div className="rounded-2xl bg-zinc-900/60 border border-zinc-800 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-emerald-400" />
                <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                  Live Cryptographic Ledger
                </h3>
              </div>
              <span className="text-[10px] text-emerald-400 font-mono">VERIFIED</span>
            </div>

            <div className="space-y-2.5 max-h-[380px] overflow-y-auto custom-scrollbar">
              {auditLog.map((ev) => (
                <div 
                  key={ev.id}
                  className="p-3 rounded-xl bg-zinc-950 border border-zinc-800/80 text-xs font-mono space-y-1"
                >
                  <div className="flex items-center justify-between text-zinc-400 text-[10px]">
                    <span className="text-blue-400 font-bold">{ev.id}</span>
                    <span>{ev.timestamp}</span>
                  </div>
                  <div className="text-zinc-200 text-[11px] font-sans font-medium">{ev.description}</div>
                  <div className="text-[9px] text-zinc-500 truncate">
                    Actor: {ev.actor} | Sig: {ev.signature}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Official Registered Contact & Copyright Card */}
          <div className="rounded-2xl bg-zinc-950 border border-zinc-800 p-5 space-y-4">
            <div className="text-xs font-mono text-zinc-400 uppercase tracking-wider font-semibold">
              Official Registered Contact
            </div>
            
            <div className="space-y-2 text-xs">
              <div className="text-sm font-bold text-white">
                Terrell Hall • TrueElitze Digital 2026
              </div>
              <p className="text-zinc-400 text-[11px] leading-relaxed">
                Direct official correspondence regarding Zero Trust compliance, legal licensing, 
                or code attestation is accepted strictly through the primary mailbox below:
              </p>
            </div>

            <div className="space-y-2">
              <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 truncate">
                  <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                  <span className="text-xs font-mono font-bold text-blue-400 truncate">
                    {OFFICIAL_CONTACT_EMAIL}
                  </span>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition shrink-0"
                  title="Copy contact email"
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 truncate">
                  <span className="text-emerald-400 font-bold font-mono text-xs shrink-0">$</span>
                  <span className="text-xs font-mono font-bold text-emerald-400 truncate">
                    e-Transfer: {OFFICIAL_ETRANSFER_EMAIL}
                  </span>
                </div>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(OFFICIAL_ETRANSFER_EMAIL);
                    setCopiedEmail(true);
                    setTimeout(() => setCopiedEmail(false), 2000);
                  }}
                  className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition shrink-0"
                  title="Copy e-Transfer email"
                >
                  <Copy className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="text-[10px] font-mono text-zinc-500 pt-1 border-t border-zinc-900">
              {OFFICIAL_COPYRIGHT}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
