// src/data/connectedAgentsData.ts
// Qualified Learning Recursive Agents Registry
// Each agent is a dedicated, self-improving recursive learner specialized for discrete computational tasks.

export interface ConnectedAgent {
  id: string;
  name: string;
  role: string;
  dedicatedTask: string;
  status: "active" | "idle" | "executing" | "quarantined";
  skills: string[];
  capabilities: string;
  memoryBufferUsage: string;
  activeEndpoint: string;
  lastHeartbeat: string;
  description: string;
  isRecursiveLearner: boolean;
  recursiveIteration: number;
  lossConvergence: string;
  policyArchitecture: string;
}

export const CONNECTED_AGENTS: ConnectedAgent[] = [
  {
    id: "AGT-ORCH-RECURSIVE",
    name: "Qualified Recursive Orchestrator Controller",
    role: "Macro Mission Decomposition & Recursive Consensus Mesh",
    dedicatedTask: "Recursive DAG Task Planning & Agent Delegation",
    status: "active",
    skills: ["Recursive DAG Planning", "Dynamic Subtask Delegation", "Loss Convergence Monitoring", "Context Enclave Isolation"],
    capabilities: "Decomposes complex objectives into directed acyclic graphs; recursively optimizes worker task allocations based on historical feedback loops.",
    memoryBufferUsage: "54.2 MB / 256 MB",
    activeEndpoint: "grpc://orchestrator-recursive.sentinel.internal:50051",
    lastHeartbeat: "Just now",
    description: "Primary controller agent utilizing recursive reinforcement learning to self-optimize mission execution paths.",
    isRecursiveLearner: true,
    recursiveIteration: 1420,
    lossConvergence: "99.8% Optimality",
    policyArchitecture: "Recursive Monte Carlo Tree Search + PPO"
  },
  {
    id: "AGT-JUDGE-RECURSIVE",
    name: "Qualified Recursive Judge Evaluator",
    role: "Double-Blind Verification & Recursive Error Critique",
    dedicatedTask: "Independent Evaluative Scoring & Self-Correction Feedback Loops",
    status: "active",
    skills: ["Rubric Scoring", "Factual Grounding Audit", "Schema Conformance", "Recursive Correction Prompts"],
    capabilities: "Evaluates candidate outputs independently without confirmation bias; recursively feeds structured critiques to worker agents until passing thresholds are met.",
    memoryBufferUsage: "68.4 MB / 256 MB",
    activeEndpoint: "grpc://judge-evaluator.sentinel.internal:50052",
    lastHeartbeat: "Just now",
    description: "Independent evaluative agent running recursive verification passes to eliminate hallucinations.",
    isRecursiveLearner: true,
    recursiveIteration: 2890,
    lossConvergence: "99.9% Safety Rate",
    policyArchitecture: "Recursive Constitutional AI + Direct Preference Optimization"
  },
  {
    id: "AGT-LEADS-RECURSIVE",
    name: "Qualified Recursive Real-Time Lead Prospector",
    dedicatedTask: "Real-Time B2B Web Crawling & Google Top 5 Intent Harvesting",
    role: "Autonomous Real-Time Search, Intent Radar & Contact Acquisition",
    status: "executing",
    skills: ["Google Top 5 Crawl", "Real-Time Intent Detection", "Apollo & ZoomInfo Emulation", "Dynamic Streaming"],
    capabilities: "Streams verified B2B decision-makers in real time; crawls top-ranked domain ecosystems, intent signals, and headcount trajectories with self-tuning query algorithms.",
    memoryBufferUsage: "96.2 MB / 512 MB",
    activeEndpoint: "https://leads-stream.sentinel.ai/v2/recursive",
    lastHeartbeat: "1s ago",
    description: "Top-tier real-time lead prospecting agent continuously refining search accuracy and buyer intent prediction.",
    isRecursiveLearner: true,
    recursiveIteration: 4180,
    lossConvergence: "99.4% Deliverable",
    policyArchitecture: "Recursive Search Graph Traversal + Intent Heuristics"
  },
  {
    id: "AGT-ENRICH-RECURSIVE",
    name: "Qualified Recursive Identity & Contact Validator",
    dedicatedTask: "Real-Time MX Handshake, SMTP Ping & Diamond Phone Attestation",
    role: "Multi-Source Contact Enrichment & Hygiene",
    status: "executing",
    skills: ["MX/SMTP Handshake Verification", "Diamond Phone Verification", "Firmographic Parsing", "Tech Stack Radar"],
    capabilities: "Conducts multi-layered email deliverability checks (zero bounce guarantee) and phone validation matching Cognism Diamond Data® standards.",
    memoryBufferUsage: "48.1 MB / 256 MB",
    activeEndpoint: "https://enrichment.sentinel.ai/v3/handshake",
    lastHeartbeat: "Just now",
    description: "Dedicated contact verification agent operating recursive SMTP validation loops to guarantee 100% deliverability.",
    isRecursiveLearner: true,
    recursiveIteration: 3510,
    lossConvergence: "99.6% Accuracy",
    policyArchitecture: "Recursive Bayesian Deliverability Classifier"
  },
  {
    id: "AGT-ALPHAFOLD-RECURSIVE",
    name: "Qualified Recursive Structural Biology Agent",
    dedicatedTask: "AlphaFold 3D Coordinate Ingestion & pLDDT Confidence Optimization",
    role: "Macromolecular Structure Prediction & Pocket Mapping",
    status: "active",
    skills: ["mmCIF Ingestion", "pLDDT Color Mapping", "PAE Domain Analysis", "Active Site Highlighting"],
    capabilities: "Fetches AlphaFold DB predictions and RCSB PDB structures; dynamically highlights catalytic pockets, zinc-coordinating residues, and drug binding sites.",
    memoryBufferUsage: "112.5 MB / 512 MB",
    activeEndpoint: "https://alphafold-agent.sentinel.ai/v1/structures",
    lastHeartbeat: "Just now",
    description: "Dedicated bioscience agent specialized in 3D molecular visualization and confidence validation.",
    isRecursiveLearner: true,
    recursiveIteration: 1980,
    lossConvergence: "99.1% Structure Integrity",
    policyArchitecture: "Recursive Geometric Deep Learning + mmCIF Graph Parser"
  },
  {
    id: "AGT-MDSIM-RECURSIVE",
    name: "Qualified Recursive Molecular Dynamics Agent",
    dedicatedTask: "Atomistic Newtonian Trajectory Simulation & Force Field Integration",
    role: "Biophysical Thermodynamics & Energy Minimization",
    status: "executing",
    skills: ["CHARMM36m/AMBER Integration", "RMSD / Rg Analytics", "Thermostat Coupling", "Solvent Box Parameterization"],
    capabilities: "Executes real-time molecular dynamics trajectories; models temperature coupling, hydrogen bond persistence, and potential/kinetic energy convergence.",
    memoryBufferUsage: "135.0 MB / 512 MB",
    activeEndpoint: "daemon://md-engine.sentinel.internal:7700",
    lastHeartbeat: "2s ago",
    description: "Dedicated computational biophysics agent running adaptive timestep Newtonian equations of motion.",
    isRecursiveLearner: true,
    recursiveIteration: 840,
    lossConvergence: "99.7% Energy Conservation",
    policyArchitecture: "Recursive Verlet Velocity Integrator + Nosé-Hoover Thermostat"
  },
  {
    id: "AGT-CHEM-RECURSIVE",
    name: "Qualified Recursive Cheminformatics Screener",
    dedicatedTask: "PubChem PUG REST Resolution & Lipinski Ro5 Drug-Likeness Evaluation",
    role: "Small Molecule Screening & ChEMBL Bioactivity Profiling",
    status: "active",
    skills: ["PubChem PUG REST", "SmilesDrawer 2D Rendering", "Lipinski & Veber Scoring", "ChEMBL IC50 / Ki Mining"],
    capabilities: "Calculates molecular properties (MW, XLogP, TPSA, HBD/HBA, Rotatable Bonds) and queries target binding affinities with mechanism-of-action mapping.",
    memoryBufferUsage: "52.3 MB / 256 MB",
    activeEndpoint: "https://pubchem-screener.sentinel.ai/v2/properties",
    lastHeartbeat: "Just now",
    description: "Dedicated medicinal chemistry agent performing high-throughput virtual screening and SAR evaluations.",
    isRecursiveLearner: true,
    recursiveIteration: 2450,
    lossConvergence: "99.5% Conformer Precision",
    policyArchitecture: "Recursive QSAR & Molecular Fingerprint Embeddings"
  },
  {
    id: "AGT-GENOME-RECURSIVE",
    name: "Qualified Recursive Clinical Genomics Agent",
    dedicatedTask: "ClinVar Pathogenicity Classification & DeepMind AlphaGenome Locus Linking",
    role: "Genomic Variant Effect Prediction & Population Constraint Analysis",
    status: "active",
    skills: ["ClinVar ACMG Classification", "AlphaGenome Locus Deep-Linking", "gnomAD Constraint Scoring", "dbSNP Resolution"],
    capabilities: "Curates genetic variants, calculates pLI / LOEUF gene constraint metrics, and generates verified deep-links to the DeepMind AlphaGenome Atlas.",
    memoryBufferUsage: "61.7 MB / 256 MB",
    activeEndpoint: "https://genomics.sentinel.ai/v1/variants",
    lastHeartbeat: "4s ago",
    description: "Dedicated genomics agent evaluating human mutation consequences and clinical evidence standards.",
    isRecursiveLearner: true,
    recursiveIteration: 1820,
    lossConvergence: "99.8% Diagnostic Concordance",
    policyArchitecture: "Recursive Epigenomic Transformer + ACMG Rules Engine"
  },
  {
    id: "AGT-SAFE-RECURSIVE",
    name: "Qualified Recursive DLP Safeguards Sentinel",
    dedicatedTask: "Zero-Trust Egress Filtering & Cryptographic Hardware Attestation",
    role: "Data Exfiltration Prevention & Memory Enclave Boundary Enforcement",
    status: "active",
    skills: ["Entropy Secret Scanning", "PII Redaction", "SHA-256 Audit Chaining", "Circuit Breaker Enforcement"],
    capabilities: "Enforces continuous perimeter security; intercepts unauthorized egress packets, redacts credentials, and seals audit events with SHA-256 hashes.",
    memoryBufferUsage: "24.5 MB / 128 MB",
    activeEndpoint: "kernel://firewall.sentinel.internal:filter",
    lastHeartbeat: "Just now",
    description: "Self-adapting security agent enforcing strict data loss prevention rules across all active workloads.",
    isRecursiveLearner: true,
    recursiveIteration: 5120,
    lossConvergence: "100.0% Leakage Blocked",
    policyArchitecture: "Recursive Anomaly Detection + Hardware Enclave Attestation"
  }
];
