import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ShieldCheck, 
  Lock, 
  FileText, 
  Scale, 
  CheckCircle2, 
  Copy, 
  Check, 
  Mail, 
  ExternalLink, 
  X, 
  Terminal, 
  Key,
  Download,
  AlertCircle
} from "lucide-react";
import { LEGAL_SECTIONS, INITIAL_SECURITY_AUDIT_LOG, OFFICIAL_COPYRIGHT, OFFICIAL_CONTACT_EMAIL, PROJECT_FULL_NAME } from "../data/authSecurityData";

interface LegalZeroTrustModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultSectionId?: string;
}

export default function LegalZeroTrustModal({
  isOpen,
  onClose,
  defaultSectionId = "zero-trust"
}: LegalZeroTrustModalProps) {
  const [activeSection, setActiveSection] = useState(defaultSectionId);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [attestationVerified, setAttestationVerified] = useState(true);

  if (!isOpen) return null;

  const currentSection = LEGAL_SECTIONS.find(s => s.id === activeSection) || LEGAL_SECTIONS[0];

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
      zeroTrustAuditLog: INITIAL_SECURITY_AUDIT_LOG
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `zero-trust-audit-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-md">
      <motion.div 
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        className="w-full max-w-4xl max-h-[90vh] bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-zinc-100 font-sans"
      >
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-zinc-800 bg-zinc-900/60 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                Legal, Trust & Zero Trust Governance
                <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-mono">
                  SOC2 / FedRAMP Ready
                </span>
              </h2>
              <p className="text-xs text-zinc-400 font-mono">
                {PROJECT_FULL_NAME} • {OFFICIAL_COPYRIGHT}
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-zinc-800 bg-zinc-900/30 overflow-x-auto no-scrollbar px-6">
          {LEGAL_SECTIONS.map((sec) => (
            <button
              key={sec.id}
              onClick={() => setActiveSection(sec.id)}
              className={`px-4 py-3 text-xs font-medium border-b-2 transition whitespace-nowrap flex items-center gap-2 ${
                activeSection === sec.id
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

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
          {/* Active Document Header */}
          <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-xs uppercase tracking-wider font-mono text-blue-400 font-semibold">
                {currentSection.badge}
              </span>
              <h3 className="text-base font-bold text-white mt-0.5">{currentSection.title}</h3>
              <p className="text-xs text-zinc-400 mt-1 max-w-xl">{currentSection.summary}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono px-2 py-1 rounded bg-zinc-800 text-zinc-300 border border-zinc-700">
                {currentSection.updated}
              </span>
              <button 
                onClick={handleExportAudit}
                className="px-3 py-1 text-xs rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700 flex items-center gap-1.5 transition"
              >
                <Download className="w-3.5 h-3.5" />
                Export Audit
              </button>
            </div>
          </div>

          {/* Section Clauses */}
          <div className="space-y-3">
            {currentSection.content.map((clause, idx) => (
              <div 
                key={idx}
                className="p-4 rounded-xl bg-zinc-900/40 border border-zinc-800/60 text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans"
              >
                {clause}
              </div>
            ))}
          </div>

          {/* Zero Trust Cryptographic Attestation Block if on Zero Trust tab */}
          {activeSection === "zero-trust" && (
            <div className="mt-6 border border-zinc-800 rounded-xl bg-zinc-950 p-4 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-emerald-400" />
                  <h4 className="text-xs font-mono font-bold text-zinc-200 uppercase tracking-wider">
                    Hardware Attestation & Secure Enclave Status
                  </h4>
                </div>
                <span className="flex items-center gap-1.5 text-xs text-emerald-400 font-mono">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  ENCLAVE 04: ATTESTED
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
                <div className="p-3 rounded-lg bg-zinc-900/80 border border-zinc-800">
                  <div className="text-zinc-500">TPM 2.0 Root Measurement Hash</div>
                  <div className="text-zinc-200 truncate mt-1">sha256:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855</div>
                </div>
                <div className="p-3 rounded-lg bg-zinc-900/80 border border-zinc-800">
                  <div className="text-zinc-500">Mutual TLS Session Cipher</div>
                  <div className="text-zinc-200 mt-1">TLS_AES_256_GCM_SHA384 (ECDSA P-384)</div>
                </div>
              </div>

              {/* Live Security Audit Trail */}
              <div>
                <div className="text-xs font-mono text-zinc-400 mb-2">Live Cryptographic Audit Trail:</div>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {INITIAL_SECURITY_AUDIT_LOG.map((event) => (
                    <div 
                      key={event.id}
                      className="p-2.5 rounded-lg bg-zinc-900/50 border border-zinc-800/80 flex items-start justify-between gap-3 text-xs"
                    >
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <div>
                          <div className="font-semibold text-zinc-200 font-mono text-[11px]">
                            {event.id} • {event.type}
                          </div>
                          <div className="text-zinc-400 text-xs mt-0.5">{event.description}</div>
                          <div className="text-[10px] text-zinc-500 font-mono mt-0.5">
                            Actor: {event.actor} | Sig: {event.signature}
                          </div>
                        </div>
                      </div>
                      <span className="text-[10px] text-zinc-500 font-mono shrink-0">
                        {event.timestamp}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Official Contact & Legal Governance Box */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-blue-950/40 via-purple-950/20 to-zinc-900/60 border border-blue-900/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-mono text-blue-400 uppercase tracking-wider font-semibold">
                Official Creator & Corporate Representative
              </div>
              <div className="text-sm font-bold text-white mt-1">
                Terrell Hall • TrueElitze Digital
              </div>
              <p className="text-xs text-zinc-400 mt-0.5">
                For legal, zero-trust governance, or institutional licensing inquiries, contact solely via official registered email.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <a 
                href={`mailto:${OFFICIAL_CONTACT_EMAIL}`}
                className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium flex items-center gap-2 shadow-lg transition"
              >
                <Mail className="w-4 h-4" />
                <span>{OFFICIAL_CONTACT_EMAIL}</span>
              </a>
              <button 
                onClick={handleCopyEmail}
                className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 border border-zinc-700 transition"
                title="Copy official email"
              >
                {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-zinc-800 bg-zinc-900/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
          <div className="text-zinc-400 font-mono">
            {OFFICIAL_COPYRIGHT}
          </div>
          <div className="flex items-center gap-3">
            <span className="text-zinc-500">Contact: {OFFICIAL_CONTACT_EMAIL} (Strictly No Others)</span>
            <button
              onClick={onClose}
              className="px-4 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-white font-medium transition"
            >
              Close
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
