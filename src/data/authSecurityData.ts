export interface UserSession {
  isAuthenticated: boolean;
  isLocked: boolean;
  user: {
    name: string;
    email: string;
    role: "Sovereign Commander" | "Tactical Operator" | "Security Auditor" | "Guest Observer";
    clearanceLevel: "Level 5 - Sovereign Root" | "Level 4 - Command" | "Level 3 - Operator" | "Level 1 - Public Guest";
    avatarUrl: string;
    organization: string;
    sessionToken: string;
    loginTimestamp: string;
    ipAddress: string;
    hardwareTokenId: string;
  } | null;
}

export const OFFICIAL_COPYRIGHT = "Copyright © 2026 Terrell Hall TrueElitze Digital. All Rights Reserved.";
export const OFFICIAL_CONTACT_EMAIL = "tsh_cook@hotmail.com";
export const OFFICIAL_ETRANSFER_EMAIL = "terrell0780@gmail.com";
export const PROJECT_FULL_NAME = "ELITZE SENTINEL FRONTIER OOS";
export const PROJECT_TAGLINE = "Sovereign AI Operating System — Multi-Model Orchestration & Enterprise Agent Mesh";

export interface SecurityEvent {
  id: string;
  timestamp: string;
  type: "AUTH_SUCCESS" | "ZERO_TRUST_VERIFY" | "ENCLAVE_HANDSHAKE" | "FIREWALL_RULE" | "ANOMALY_CLEARED";
  actor: string;
  description: string;
  severity: "info" | "warning" | "verified";
  signature: string;
}

export const INITIAL_SECURITY_AUDIT_LOG: SecurityEvent[] = [
  {
    id: "SEC-9021",
    timestamp: "2026-10-18 06:40:12",
    type: "ZERO_TRUST_VERIFY",
    actor: "enclave-04.frontier-mesh",
    description: "Hardware TPM 2.0 cryptographic attestation confirmed with root hash e3b0c44298fc1c149afbf4c8996fb924",
    severity: "verified",
    signature: "0x8fa2...901e"
  },
  {
    id: "SEC-9020",
    timestamp: "2026-10-18 06:35:48",
    type: "AUTH_SUCCESS",
    actor: "Terrell Hall (TrueElitze Digital)",
    description: "Sovereign Root clearance granted via dual-factor biometric passkey",
    severity: "verified",
    signature: "0x3bc1...ee82"
  },
  {
    id: "SEC-9019",
    timestamp: "2026-10-18 06:20:00",
    type: "ENCLAVE_HANDSHAKE",
    actor: "orchestrator-judge-daemon",
    description: "Mutual TLS 1.3 handshake verified between Central Controller and Arbiter Enclave",
    severity: "verified",
    signature: "0x55aa...3341"
  },
  {
    id: "SEC-9018",
    timestamp: "2026-10-18 06:05:22",
    type: "FIREWALL_RULE",
    actor: "egress-safeguard-engine",
    description: "Strict outbound sandbox isolation enforced: 0 unapproved exfiltrations permitted",
    severity: "info",
    signature: "0x77dd...bb19"
  }
];

export interface LegalSection {
  id: string;
  title: string;
  badge: string;
  updated: string;
  summary: string;
  content: string[];
}

export const LEGAL_SECTIONS: LegalSection[] = [
  {
    id: "zero-trust",
    title: "Zero Trust Architecture & Security Posture",
    badge: "SOC2 / ISO 27001 Aligned",
    updated: "2026 Edition",
    summary: "Complete continuous attestation policy enforcing 'Never Trust, Always Verify' across all autonomous agents, LLM worker threads, and API boundaries.",
    content: [
      "1. CONTINUOUS AUTHENTICATION & ATTESTATION: Every agent execution, orchestrator task delegation, and external tool call must cryptographically attest its identity via mTLS 1.3 and hardware-anchored device tokens.",
      "2. LEAST-PRIVILEGE ACCESS: Worker agents and lead generation crawlers operate within ephemeral micro-segmented memory enclaves. Agents have zero persistence outside their authorized task envelope.",
      "3. HUMAN-IN-THE-LOOP SAFEGUARDS: Critical actions exceeding autonomous thresholds (budget caps, outbound payload verification, API credit allocation) require explicit operator authorization.",
      "4. DATA SOVEREIGNTY: ELITZE SENTINEL FRONTIER OOS is fully sovereign. Customer corporate telemetry, CRM leads, and proprietary task workflows remain completely under tenant control."
    ]
  },
  {
    id: "terms",
    title: "Master Terms of Service & Enterprise License",
    badge: "Commercial & Enterprise",
    updated: "2026 Edition",
    summary: "Governing deployment, commercial licensing, multi-agent mesh orchestration, and compliance with TrueElitze Digital legal standards.",
    content: [
      "1. GRANT OF LICENSE: Subject to compliance with these terms, Terrell Hall TrueElitze Digital grants you a secure, non-transferable license to operate ELITZE SENTINEL FRONTIER OOS within your authorized enterprise scope.",
      "2. RESPONSIBLE AI USAGE: The software shall not be utilized for malicious surveillance, unauthorized intrusive scanning, or deceptive autonomous impersonation. All search web and lead generation features adhere strictly to applicable digital outreach regulations.",
      "3. LIMITATION OF LIABILITY: In no event shall Terrell Hall or TrueElitze Digital be liable for downstream autonomous actions executed by self-directed agents where circuit breakers or judge evaluations have been intentionally bypassed.",
      "4. INTELLECTUAL PROPERTY: All underlying software architecture, Orchestrator-Judge logic, Ego-Lite integrations, UI design, and algorithms are proprietary property of Terrell Hall TrueElitze Digital 2026."
    ]
  },
  {
    id: "privacy",
    title: "Privacy Policy & Data Sovereignty Charter",
    badge: "Zero-Knowledge Storage",
    updated: "2026 Edition",
    summary: "Strict zero-telemetry and local-first data isolation policy. No data harvesting, no third-party reselling.",
    content: [
      "1. ZERO TRACKING TELEMETRY: We do not log, harvest, or sell user interactions, lead discovery queries, or prompt engineering templates.",
      "2. ENCRYPTED AT REST & IN TRANSIT: All local state storage is secured with AES-256-GCM encryption with client-side keys.",
      "3. CONTACT INQUIRIES: For any privacy inquiries, data deletion requests, or compliance attestations, contact solely tsh_cook@hotmail.com. No secondary contact channels are authorized.",
      "4. AUDIT COMPLIANCE: Organizations may download their full cryptographic zero-trust audit ledger directly from the console at any time."
    ]
  },
  {
    id: "copyright",
    title: "Copyright & Intellectual Ownership Notice",
    badge: "Official Legal Notice",
    updated: "2026 Edition",
    summary: "Exclusive statutory copyright ownership statement by Terrell Hall TrueElitze Digital 2026.",
    content: [
      "Copyright © 2026 Terrell Hall TrueElitze Digital. All Rights Reserved.",
      "Project: ELITZE SENTINEL FRONTIER OOS (Sovereign AI Operating System & Enterprise Agent Mesh).",
      "Author & Founder: Terrell Hall.",
      "Official Organization: TrueElitze Digital.",
      "Exclusive Contact Email: tsh_cook@hotmail.com (no other email addresses are recognized or authorized).",
      "Official Interac e-Transfer Settlement Email: terrell0780@gmail.com.",
      "All trademarks, service marks, trade names, and trade dress are proprietary to Terrell Hall TrueElitze Digital."
    ]
  }
];
