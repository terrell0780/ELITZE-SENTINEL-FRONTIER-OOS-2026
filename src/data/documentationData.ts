export interface DocumentationArticle {
  id: string;
  title: string;
  category: "Architecture" | "Agent Skills" | "Security & Safeguards" | "Integrations" | "Lead Gen";
  tags: string[];
  snippet: string;
  content: string;
  readTime: string;
}

export const DOCUMENTATION_ARTICLES: DocumentationArticle[] = [
  {
    id: "doc-orch-judge",
    title: "Orchestrator-Judge Multi-Agent Consensus Architecture",
    category: "Architecture",
    tags: ["orchestrator", "judge", "multi-agent", "consensus", "dag", "critique", "evaluator"],
    snippet: "Technical blueprint on decoupling task decomposition from validation using independent evaluation modules with strict double-blind isolation.",
    readTime: "4 min read",
    content: `### Orchestrator-Judge Architecture Overview

In monolithic LLM systems, a single model prompts itself and checks its own output, leading to severe confirmation bias and hallucination reinforcement.

The **Orchestrator-Judge pattern** decouples this into two non-colluding entities:

1. **The Central Orchestrator**:
   - Parses the macro goal from the user.
   - Decomposes the mission into an acyclic directed graph (DAG) of parallel work units.
   - Dispatches subtasks to specialized domain workers (Scraping, Synthesis, Security).
   - Aggregates worker responses into a consolidated candidate artifact.

2. **The Independent Judge Module**:
   - Operates in complete sandbox isolation without access to the orchestrator's scratchpad or reasoning steps.
   - Evaluates the candidate against 5 quantitative rubrics: Factuality, Safeguards/DLP, Completeness, Hallucination Resistance, and Architectural Rigor.
   - **Decision Gate**:
     - Score >= 88%: Output approved, stamped with cryptographic signature, delivered to user.
     - Score < 88%: Judge generates structured critique notes; Orchestrator re-dispatches targeted corrections in a self-healing loop.`
  },
  {
    id: "doc-egolite",
    title: "Ego-Lite Headless Browser Architecture & Space Isolation",
    category: "Agent Skills",
    tags: ["ego-lite", "browser", "stealth", "anti-bot", "spaces", "cookies", "linkedin"],
    snippet: "How Ego-Lite executes stealth web automation inside sandboxed Spaces while inheriting existing session cookies without triggering bot challenges.",
    readTime: "3 min read",
    content: `### Ego-Lite Sandboxed Space Isolation

Traditional headless Puppeteer or Playwright instances are easily fingerprinted by Cloudflare, PerimeterX, and Akamai due to missing navigator attributes and inconsistent canvas hashes.

**Ego-Lite** resolves this through three core principles:
- **Ephemeral Spaces**: Each web research or scraping workflow executes in an isolated memory space.
- **Session Cookie Inheritance**: Safely borrows logged-in cookies for authorized human workflows (e.g. LinkedIn, GitHub) without exposing raw credentials.
- **Humanized Behavioral Curves**: Cursor movements, scroll velocities, and keypress intervals follow natural Bezier curves.`
  },
  {
    id: "doc-rea",
    title: "REA Protocol Reverse-Engineering & AST Inspection Guide",
    category: "Agent Skills",
    tags: ["rea", "decompiler", "ast", "wasm", "api-harvesting", "graphql"],
    snippet: "Using the REA decompiler agent to parse compiled WebAssembly, inspect client-side bundles, and synthesize structured OpenAPI specifications.",
    readTime: "5 min read",
    content: `### REA Client Decompilation Engine

The **REA Agent** is engineered to decompile production single-page applications and reconstruct undocumented backend endpoints.

Key capabilities:
- **Abstract Syntax Tree (AST) Extraction**: Parses minified JavaScript and extracts route constants, Axios/Fetch interceptor headers, and token injection schemes.
- **GraphQL Introspection Tracing**: Rebuilds complete GraphQL query and mutation schemas even when introspection is disabled on the public gateway.
- **Output Artifact**: Emits fully normalized OpenAPI 3.1 JSON/YAML ready for instant client code generation.`
  },
  {
    id: "doc-safeguards",
    title: "Zero-Trust Egress Safeguards & Real-Time DLP Redaction",
    category: "Security & Safeguards",
    tags: ["safeguards", "dlp", "zero-trust", "firewall", "egress", "secret-scrubbing"],
    snippet: "Detailed specification of the kernel-level egress proxy that scrubs API keys, bearer tokens, and private user identifiers before network departure.",
    readTime: "3 min read",
    content: `### Sovereign Safeguards & Autonomous Egress Control

Agent systems with unrestricted internet access pose significant risks of accidental secret leakage or SSRF.

**Sentinel Safeguards enforce:**
1. **Entropy Secret Redaction**: Identifies high-entropy strings matching AWS keys, Stripe tokens, private SSH keys, and AI Studio credentials, masking them with \`[REDACTED_SECRET]\`.
2. **Strict Domain Whitelisting**: All agent HTTP/WebSocket connections must match verified partner domains or pre-approved customer endpoints.
3. **Emergency Circuit Breaker**: If error rates or anomalous outbound request volumes exceed 10 req/sec, the agent task is instantly blocked and quarantined.`
  },
  {
    id: "doc-apollo-leads",
    title: "Waterfall Lead Discovery & Deliverability Best Practices",
    category: "Lead Gen",
    tags: ["apollo", "leadgen", "zoominfo", "waterfall", "mx-verify", "b2b", "sales"],
    snippet: "Step-by-step guide on multi-provider contact enrichment, MX handshake verification, and automated domain warmup pools.",
    readTime: "4 min read",
    content: `### Waterfall Contact Enrichment Engine

Single-source B2B databases frequently suffer from 20-35% stale records.

**The Sentinel 5-Tier Waterfall System:**
1. **Primary Signal Extraction**: Google Search and Google Maps extract localized company attributes and headcount changes.
2. **Multi-Source Aggregation**: Enriches firmographic data from Apollo, ZoomInfo, Clay, and public registries.
3. **SMTP Handshake Verification**: Connects directly to the recipient mail exchanger (MX) to confirm mailbox existence without sending email.
4. **Deliverability Warmup Guarantee**: Distributes cold sequences across 12 rotating dedicated IPs with valid SPF, DKIM, and DMARC alignments.`
  },
  {
    id: "doc-godseye",
    title: "Planetary HUD: God's Eye Geospatial Telemetry Protocol",
    category: "Architecture",
    tags: ["godseye", "geospatial", "radar", "orbital", "telemetry", "map"],
    snippet: "Architecture of the global geospatial command center monitoring agent clusters across Virginia, Frankfurt, Tokyo, Singapore, and São Paulo.",
    readTime: "3 min read",
    content: `### God's Eye Planetary Command Protocol

The **God's Eye View** provides a 360-degree orbital radar of all active agent deployments worldwide.

Features:
- **Sub-50ms Telemetry Sync**: Real-time heartbeat pulses from 8 sovereign cloud data centers.
- **Dynamic Intercept Beams**: Visual arcs showing active data flows between deployment nodes and enterprise target servers.
- **Autonomous Risk Triage**: Color-coded sector nodes indicating operational health (Green), active scraping (Cyan), or safeguard intervention (Amber/Red).`
  },
  {
    id: "doc-sdk-embed",
    title: "Universal SDK, REST API, & Web Component Embed Guide",
    category: "Integrations",
    tags: ["sdk", "embed", "iframe", "rest", "openapi", "react", "nextjs"],
    snippet: "How to integrate Sentinel's agent fleet into any external web application, Python backend, or Next.js dashboard with 3 lines of code.",
    readTime: "2 min read",
    content: `### Embedding Sentinel into Third-Party Applications

Sentinel provides pre-built client libraries for seamless embedding:

\`\`\`tsx
import { SentinelAgentWidget } from "@elitze/sentinel-sdk";

export function EnterpriseApp() {
  return (
    <SentinelAgentWidget 
      apiKey={process.env.SENTINEL_API_KEY}
      defaultMode="orchestrator-judge"
      theme="dark"
      onVerdictApproved={(cert) => console.log("Validated:", cert)}
    />
  );
}
\`\`\`

Alternatively, embed via isolated iframe with secure postMessage communication or trigger missions via the standard REST API (\`POST /api/v1/missions\`).`
  },
  {
    id: "doc-zero-trust-legal",
    title: "Zero Trust Architecture, Governance & Statutory Copyright 2026",
    category: "Security & Safeguards",
    tags: ["zero-trust", "legal", "copyright", "terrell-hall", "trueelitze", "governance", "attestation", "contact"],
    snippet: "Official TrueElitze Digital Zero Trust compliance charter, TPM 2.0 enclave attestations, statutory copyright Terrell Hall 2026, and contact channel.",
    readTime: "3 min read",
    content: `### Zero Trust Architecture & Legal Attestation (2026)

**ELITZE SENTINEL FRONTIER OOS** is engineered on a rigorous Zero Trust foundation: 'Never Trust, Always Verify'.

Key Pillars:
1. **Hardware-Anchored Attestations**: All agent tasks, worker threads, and judge arbiters execute inside micro-segmented enclaves measured via TPM 2.0 root hashes.
2. **Mutual TLS 1.3 Encryption**: Strict peer certificate validation prevents man-in-the-middle interception across internal message brokers.
3. **Statutory Copyright & Ownership**:
   - **Copyright © 2026 Terrell Hall TrueElitze Digital. All Rights Reserved.**
   - All architecture, Orchestrator-Judge consensus engines, Ego-Lite integrations, and UI systems are proprietary intellectual property of Terrell Hall.
4. **Authorized Contact Channel**:
   - Sole official email: **tsh_cook@hotmail.com** (strictly no other contact emails are recognized or authorized).`
  },
  {
    id: "doc-audit-trail-ledger",
    title: "Continuous Audit Trail & Tamper-Evident Cryptographic Ledger",
    category: "Security & Safeguards",
    tags: ["audit-trail", "zero-trust", "merkle-hash", "nist-800-207", "soc2", "compliance", "immutable-ledger"],
    snippet: "Automated capture of all sensitive user authentication, privilege elevations, agent dispatches, and system state transitions with SHA-256 block chaining.",
    readTime: "4 min read",
    content: `### Continuous Audit Trail & Zero-Trust State Ledger
    
**ELITZE SENTINEL FRONTIER OOS** automatically captures, attests, and seals all sensitive actions and system transitions in an immutable, cryptographically chained audit ledger.

#### Cryptographic Architecture:
- **Block Chaining**: Every audit entry is cryptographically linked to the previous block's SHA-256 hash (\`prevHash\`), preventing retroactive tampering, injection, or deletion.
- **Quantum Attestation**: Sealed using simulated Post-Kyber Dilithium Level 5 sovereign signatures.
- **Automated Capture Vectors**:
  1. **Authentication & Session**: Logins, biometric passkey validations, terminal lockouts, and token rotations.
  2. **System State Transitions**: Workspace navigation, privilege level changes, and enclave state reconfigurations.
  3. **High-Privilege Agent Operations**: Autonomous agent dispatching, God's Eye orbital sweeps, SAR radar executions, and SIGINT packet sniffing.
  4. **Data Exports**: Intelligence dossiers and CSV/JSON downloads.
  5. **Policy Enforcement**: Outbound firewall blocks and safeguard rule overrides.

#### Compliance Alignment:
- **NIST SP 800-207**: Zero Trust Architecture continuous verification & policy enforcement.
- **SOC 2 Type II**: CC6.1, CC6.8 access control & auditing.
- **ISO 27001**: A.12.4 cryptographic event logging and integrity protection.

Operated under statutory copyright **Copyright © 2026 Terrell Hall TrueElitze Digital**. Official contact: **tsh_cook@hotmail.com**.`
  }
];
