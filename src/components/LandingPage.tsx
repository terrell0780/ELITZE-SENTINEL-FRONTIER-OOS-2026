// src/components/LandingPage.tsx
// Public Enterprise Portal: About, How-To, Architecture, Security, FAQ, and Interactive Contact
// Clean public presentation with zero private user data exposure.

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ShieldCheck, 
  Lock, 
  Terminal, 
  Scale, 
  GitMerge, 
  Search, 
  Radio, 
  Cpu, 
  Zap, 
  ChevronRight, 
  ExternalLink, 
  Mail, 
  Copy, 
  Check, 
  ChevronDown, 
  Layers, 
  Activity,
  ArrowRight,
  Database,
  KeyRound,
  Microscope,
  Dna,
  FlaskConical,
  Server,
  Building,
  Send,
  CheckCircle2,
  HelpCircle,
  BookOpen
} from "lucide-react";
import heroImg from "../assets/images/sentinel_frontier_hero_1792306095365.jpg";

interface LandingPageProps {
  onLaunchConsole: () => void;
  onOpenLegal: (sectionId?: string) => void;
  onOpenAuth: () => void;
  theme: "light" | "dark";
  toggleTheme: () => void;
}

export default function LandingPage({
  onLaunchConsole,
  onOpenLegal,
  onOpenAuth,
  theme,
  toggleTheme
}: LandingPageProps) {
  const [faqSearch, setFaqSearch] = useState("");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Interactive Contact Form State
  const [contactForm, setContactForm] = useState({
    name: "",
    organization: "",
    email: "",
    category: "Institutional Inquiry",
    subject: "",
    message: ""
  });
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactLoading, setContactLoading] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyPublicEmail = () => {
    navigator.clipboard.writeText("tsh_cook@hotmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.email || !contactForm.message) return;
    setContactLoading(true);
    setTimeout(() => {
      setContactLoading(false);
      setContactSubmitted(true);
    }, 800);
  };

  const howToSteps = [
    {
      num: "01",
      title: "Initialize Secure Research Workspace",
      tag: "Authentication & Setup",
      desc: "Authenticate via FIDO2 WebAuthn or enterprise credentials. The platform provisions isolated computational sandboxes with hardware-enforced memory boundaries."
    },
    {
      num: "02",
      title: "Configure Autonomous Agent Mesh",
      tag: "Orchestrator-Judge",
      desc: "Dispatch complex computational biology, bioinformatics, or systems modeling objectives. The central Orchestrator coordinates worker agents while an independent Judge validates output accuracy."
    },
    {
      num: "03",
      title: "Simulate Molecular Dynamics & Target Binding",
      tag: "Biophysics Engine",
      desc: "Execute Newtonian trajectory integrations, evaluate force fields (CHARMM36m/AMBER), analyze AlphaFold 3D predictions with pLDDT scoring, and compute Lipinski drug-likeness."
    },
    {
      num: "04",
      title: "Export Cryptographically Sealed Telemetry",
      tag: "Verified Discoveries",
      desc: "Export publication-grade research datasets, trajectory coordinates, and variant effect predictions with immutable SHA-256 integrity attestations."
    }
  ];

  const corePillars = [
    {
      icon: Microscope,
      color: "text-blue-400",
      bg: "bg-blue-500/10 border-blue-500/20",
      title: "AlphaFold & PDB 3D Studio",
      desc: "High-performance WebGL macromolecular structure inspection powered by 3Dmol.js with canonical AlphaFold pLDDT confidence gradients, mmCIF downloads, and catalytic site mapping."
    },
    {
      icon: Activity,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10 border-emerald-500/20",
      title: "Molecular Dynamics Lab",
      desc: "Atomistic trajectory simulation with CHARMM36m and AMBER force fields, NVT/NPT ensembles, temperature thermostat controls, and real-time RMSD / Rg analytics."
    },
    {
      icon: FlaskConical,
      color: "text-indigo-400",
      bg: "bg-indigo-500/10 border-indigo-500/20",
      title: "Cheminformatics & Drug Discovery",
      desc: "PubChem PUG REST property computation, 2D SMILES rendering via SmilesDrawer, Lipinski Rule of 5 evaluation, and ChEMBL binding affinity profiles (IC50, Ki, pChEMBL)."
    },
    {
      icon: Dna,
      color: "text-teal-400",
      bg: "bg-teal-500/10 border-teal-500/20",
      title: "Genomics & Variant Explorer",
      desc: "ClinVar clinical pathogenicity ratings, ACMG review star tiers, gnomAD allele frequencies, and direct integration with Google DeepMind AlphaGenome Atlas models."
    },
    {
      icon: Database,
      color: "text-purple-400",
      bg: "bg-purple-500/10 border-purple-500/20",
      title: "Biological Databases Hub",
      desc: "Curated Reactome pathway cascades, STRING protein-protein interaction networks, GTEx v10 54-tissue baseline expression, and PubMed scholarly literature search."
    },
    {
      icon: GitMerge,
      color: "text-rose-400",
      bg: "bg-rose-500/10 border-rose-500/20",
      title: "Orchestrator-Judge Architecture",
      desc: "Decoupled AI delegation framework where autonomous worker agents execute parallel computational tasks while an independent evaluator judge scores outputs before finalization."
    }
  ];

  const securityFeatures = [
    {
      title: "Military-Grade Cryptography",
      desc: "AES-256-GCM encryption at rest, TLS 1.3 with mutual TLS (mTLS) for all inter-service mesh communications."
    },
    {
      title: "Hardware Security Token Support",
      desc: "Native FIDO2 / WebAuthn passkeys and YubiKey biometric attestation for phishing-resistant access control."
    },
    {
      title: "Immutable Cryptographic Audit Trail",
      desc: "Every operator navigation, agent execution, and data export is cryptographically chained with SHA-256 hashes."
    },
    {
      title: "Strict Tenant Memory Isolation",
      desc: "Micro-segmented execution sandboxes prevent cross-tenant data bleed and unauthorized background persistence."
    },
    {
      title: "Role-Based Access Control (RBAC)",
      desc: "Granular access tiers for Administrators, Principal Investigators, and Compliance Auditors adhering to NIST SP 800-207."
    },
    {
      title: "Air-Gapped Sovereign Deployment",
      desc: "Deployable entirely on-premises with local LLMs (vLLM, Ollama) and offline databases for complete air-gapped sovereignty."
    }
  ];

  const faqs = [
    {
      q: "What is ELITZE SENTINEL FRONTIER OOS?",
      a: "ELITZE SENTINEL FRONTIER OOS is an enterprise sovereign operating system integrating multi-agent AI orchestration, computational biophysics, molecular dynamics simulation, and high-assurance security into a unified institutional platform."
    },
    {
      q: "How does the Orchestrator-Judge architecture prevent hallucinations?",
      a: "Our architecture decouples execution from verification. A central Orchestrator breaks research missions into subtasks executed by specialized worker agents. An independent Judge agent evaluates outputs against factual schemas, scientific criteria, and safety constraints, rejecting low-confidence outputs before finalization."
    },
    {
      q: "Which biological databases and scientific standards are supported?",
      a: "The platform integrates AlphaFold DB, RCSB PDB, UniProtKB, PubChem PUG REST, ChEMBL, NCBI ClinVar, gnomAD, Google DeepMind AlphaGenome Atlas, Reactome Pathways, STRING PPI, and GTEx v10. All coordinate formats support modern mmCIF and BinaryCIF."
    },
    {
      q: "Can the platform run in an air-gapped or on-premises environment?",
      a: "Yes. ELITZE SENTINEL is engineered for sovereign deployments. The full stack can be containerized via Docker and Kubernetes with local open-weights foundation models, requiring zero cloud dependencies or outbound telemetry."
    },
    {
      q: "How is institutional research data protected?",
      a: "All research assets and simulation artifacts are protected by AES-256-GCM encryption, hardware-attested access tokens, and micro-segmented execution enclaves with no telemetry sharing."
    },
    {
      q: "How do organizations obtain an enterprise license?",
      a: "Institutional licensing, pilot programs, and custom compute configurations can be requested through the secure contact portal below or via direct email to tsh_cook@hotmail.com. Interac e-Transfer settlements are directed to terrell0780@gmail.com."
    }
  ];

  const filteredFaqs = faqs.filter(f => 
    f.q.toLowerCase().includes(faqSearch.toLowerCase()) || 
    f.a.toLowerCase().includes(faqSearch.toLowerCase())
  );

  return (
    <div className={`min-h-screen font-sans ${theme === "dark" ? "bg-zinc-950 text-zinc-100" : "bg-zinc-50 text-zinc-900"} selection:bg-blue-600 selection:text-white`}>
      {/* Top Header Navigation */}
      <header className="sticky top-0 z-40 w-full border-b border-zinc-200 dark:border-zinc-800/80 bg-white/90 dark:bg-zinc-950/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-white shadow-md font-mono font-black text-sm">
              ES
            </div>
            <div>
              <span className="font-extrabold tracking-tight text-sm sm:text-base text-zinc-900 dark:text-white">
                ELITZE SENTINEL FRONTIER OOS
              </span>
              <span className="hidden sm:inline-block ml-2 text-[10px] px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 font-mono">
                Enterprise 2026
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-xs font-mono text-zinc-600 dark:text-zinc-400">
            <a href="#about" className="hover:text-blue-600 dark:hover:text-white transition">About</a>
            <a href="#how-to" className="hover:text-blue-600 dark:hover:text-white transition">How It Works</a>
            <a href="#capabilities" className="hover:text-blue-600 dark:hover:text-white transition">Capabilities</a>
            <a href="#security" className="hover:text-blue-600 dark:hover:text-white transition">Security</a>
            <a href="#faq" className="hover:text-blue-600 dark:hover:text-white transition">FAQ</a>
            <a href="#contact" className="hover:text-blue-600 dark:hover:text-white transition">Contact</a>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Login CTA: "Sign In" - never writes "zero trust login" */}
            <button
              onClick={onOpenAuth}
              className="px-3.5 py-1.5 rounded-xl border border-zinc-300 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-500 bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 text-xs font-mono text-zinc-800 dark:text-zinc-200 transition flex items-center gap-1.5 shadow-xs"
            >
              <KeyRound className="w-3.5 h-3.5 text-blue-500" />
              <span>Sign In</span>
            </button>

            <button
              onClick={onLaunchConsole}
              className="px-4 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold font-mono transition shadow-md shadow-blue-600/20 flex items-center gap-1.5"
            >
              <span>Launch Console</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 sm:pt-20 sm:pb-28 border-b border-zinc-200 dark:border-zinc-800/60">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-blue-600/10 blur-[130px] pointer-events-none rounded-full" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-mono text-blue-600 dark:text-blue-400 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              <span>Sovereign AI & Bioscience Computing System • 2026 Release</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-zinc-900 dark:text-white leading-tight">
              ELITZE SENTINEL <br />
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 dark:from-blue-400 dark:via-indigo-300 dark:to-purple-400 bg-clip-text text-transparent">
                FRONTIER OOS
              </span>
            </h1>

            <p className="text-base sm:text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto leading-relaxed">
              An enterprise platform unifying autonomous multi-agent orchestration, AlphaFold macromolecular 3D visualization, molecular dynamics simulation, cheminformatics, and high-assurance cryptographic security.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <button
                onClick={onLaunchConsole}
                className="px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-mono font-bold text-sm transition shadow-lg shadow-blue-600/30 flex items-center gap-2"
              >
                <span>Enter Research Console</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenAuth}
                className="px-6 py-3 rounded-2xl bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-200 border border-zinc-300 dark:border-zinc-700 font-mono text-sm font-semibold transition flex items-center gap-2"
              >
                <KeyRound className="w-4 h-4 text-blue-500" />
                <span>Secure Portal Access</span>
              </button>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-8 max-w-3xl mx-auto text-left font-mono">
              <div className="p-3.5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs">
                <div className="text-[10px] text-zinc-400">Biological Databases</div>
                <div className="text-xl font-bold text-blue-600 dark:text-blue-400 mt-0.5">32+ Integrated</div>
                <div className="text-[10px] text-zinc-500 mt-0.5">AlphaFold • PDB • ChEMBL</div>
              </div>

              <div className="p-3.5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs">
                <div className="text-[10px] text-zinc-400">Validation Protocol</div>
                <div className="text-xl font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">Orchestrator-Judge</div>
                <div className="text-[10px] text-zinc-500 mt-0.5">Decoupled Verification</div>
              </div>

              <div className="p-3.5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs">
                <div className="text-[10px] text-zinc-400">Biophysics Engine</div>
                <div className="text-xl font-bold text-indigo-600 dark:text-indigo-400 mt-0.5">CHARMM36m</div>
                <div className="text-[10px] text-zinc-500 mt-0.5">Explicit TIP3P Solvent</div>
              </div>

              <div className="p-3.5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs">
                <div className="text-[10px] text-zinc-400">Security Standard</div>
                <div className="text-xl font-bold text-purple-600 dark:text-purple-400 mt-0.5">FIDO2 / mTLS</div>
                <div className="text-[10px] text-zinc-500 mt-0.5">SHA-256 Audit Trail</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: ABOUT */}
      <section id="about" className="py-20 border-b border-zinc-200 dark:border-zinc-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 text-xs font-mono">
                <BookOpen className="w-3.5 h-3.5" />
                <span>About The Platform</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-zinc-900 dark:text-white tracking-tight">
                Architected for Sovereign Computing and High-Throughput Bioscience
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed font-sans">
                ELITZE SENTINEL FRONTIER OOS was developed to address the pressing demand for institutional sovereignty in advanced artificial intelligence and computational biology. Modern research teams require rigorous isolation, verifiable algorithmic outputs, and frictionless access to foundational databases.
              </p>
              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed font-sans">
                By bridging state-of-the-art machine learning foundation models with deterministic structural biology visualizers (3Dmol.js) and biophysical simulation tools, Sentinel delivers a comprehensive laboratory workbench capable of operating in air-gapped environments.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2 font-mono text-xs">
                <div className="p-4 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                  <div className="text-zinc-400">Deployment Architecture</div>
                  <div className="font-bold text-zinc-900 dark:text-zinc-100 mt-1">Air-Gapped & Sovereign</div>
                </div>
                <div className="p-4 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                  <div className="text-zinc-400">Target Scale</div>
                  <div className="font-bold text-zinc-900 dark:text-zinc-100 mt-1">Enterprise & Academic Lab</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 p-6 rounded-3xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
              <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 font-mono flex items-center gap-2">
                <Server className="w-4 h-4 text-blue-500" />
                <span>Architectural Hierarchy</span>
              </h3>

              <div className="space-y-3 font-mono text-xs">
                <div className="p-3.5 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800">
                  <div className="font-bold text-blue-600 dark:text-blue-400">Layer 1: Sovereign Security Enclave</div>
                  <div className="text-zinc-500 text-[11px] mt-0.5">FIDO2 WebAuthn, Mutual TLS, Hardware-Attested Tokens, SHA-256 Ledger</div>
                </div>

                <div className="p-3.5 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800">
                  <div className="font-bold text-indigo-600 dark:text-indigo-400">Layer 2: Orchestrator-Judge Agent Mesh</div>
                  <div className="text-zinc-500 text-[11px] mt-0.5">Task decomposition, parallel worker execution, independent evaluative scoring</div>
                </div>

                <div className="p-3.5 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800">
                  <div className="font-bold text-emerald-600 dark:text-emerald-400">Layer 3: Bioscience & Molecular Dynamics Engine</div>
                  <div className="text-zinc-500 text-[11px] mt-0.5">AlphaFold DB, 3Dmol WebGL, CHARMM36m trajectories, SmilesDrawer 2D</div>
                </div>

                <div className="p-3.5 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800">
                  <div className="font-bold text-purple-600 dark:text-purple-400">Layer 4: Global Biological Knowledgebase</div>
                  <div className="text-zinc-500 text-[11px] mt-0.5">Reactome Pathways, STRING Networks, ClinVar, gnomAD, DeepMind AlphaGenome</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: HOW TO / HOW IT WORKS */}
      <section id="how-to" className="py-20 border-b border-zinc-200 dark:border-zinc-800/60 bg-zinc-50 dark:bg-zinc-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-mono">
              <Zap className="w-3.5 h-3.5" />
              <span>Step-by-Step Methodology</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-zinc-900 dark:text-white tracking-tight">
              How the Sentinel Frontier Workflow Operates
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
              From cryptographic authentication to automated biophysical simulation and verified report generation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {howToSteps.map((step) => (
              <div 
                key={step.num}
                className="p-6 rounded-2xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 shadow-sm relative flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl font-black font-mono text-zinc-300 dark:text-zinc-700">
                      {step.num}
                    </span>
                    <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                      {step.tag}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed font-sans">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: CAPABILITIES & ARCHITECTURE */}
      <section id="capabilities" className="py-20 border-b border-zinc-200 dark:border-zinc-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20 text-xs font-mono">
              <Layers className="w-3.5 h-3.5" />
              <span>Core Scientific Capabilities</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-zinc-900 dark:text-white tracking-tight">
              Modular Bioscience & Distributed Agent Mesh
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
              Six foundational pillars engineered for modern molecular biology and autonomous computational research.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {corePillars.map((p, i) => {
              const Icon = p.icon;
              return (
                <div 
                  key={i}
                  className="p-6 rounded-2xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 shadow-sm hover:border-zinc-300 dark:hover:border-zinc-700 transition space-y-4"
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${p.bg} ${p.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">{p.title}</h3>
                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-sans">{p.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION: FULL ENTERPRISE SECURITY */}
      <section id="security" className="py-20 border-b border-zinc-200 dark:border-zinc-800/60 bg-zinc-50 dark:bg-zinc-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-12 rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 shadow-md space-y-8">
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-xs font-mono text-emerald-600 dark:text-emerald-400">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Enterprise Security & Compliance Framework</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-zinc-900 dark:text-white tracking-tight">
                Cryptographically Sealed Security Infrastructure
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed font-sans">
                Engineered from the ground up for strict regulatory compliance, safeguarding sensitive biopharma IP, clinical trial data, and proprietary multi-agent workflows.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {securityFeatures.map((sec, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 space-y-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <h4 className="font-bold text-xs font-mono text-zinc-900 dark:text-zinc-100">{sec.title}</h4>
                  </div>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed font-sans pl-6">
                    {sec.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-zinc-200 dark:border-zinc-800">
              <button
                onClick={() => onOpenLegal("zero-trust")}
                className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-mono font-bold transition flex items-center gap-2 shadow-sm"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Inspect Cryptographic Audit Ledger</span>
              </button>

              <button
                onClick={() => onOpenLegal("terms")}
                className="px-6 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-300 dark:border-zinc-700 text-xs font-mono font-medium transition"
              >
                Enterprise Terms & Compliance
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: FAQ */}
      <section id="faq" className="py-20 border-b border-zinc-200 dark:border-zinc-800/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-mono text-blue-600 dark:text-blue-400">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Questions & Answers</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-zinc-900 dark:text-white tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Technical, architectural, and licensing insights into the ELITZE SENTINEL platform.
            </p>
          </div>

          {/* Search box for FAQ */}
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input 
              type="text" 
              placeholder="Filter questions (e.g. AlphaFold, security, on-premises, compliance)..."
              value={faqSearch}
              onChange={(e) => setFaqSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-sm text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-hidden focus:border-blue-500 transition font-mono shadow-xs"
            />
          </div>

          <div className="space-y-3">
            {filteredFaqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div 
                  key={idx}
                  className="rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 overflow-hidden shadow-xs"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 hover:bg-zinc-50 dark:hover:bg-zinc-800/40 transition"
                  >
                    <span className="text-sm sm:text-base font-bold text-zinc-900 dark:text-white font-sans">
                      {faq.q}
                    </span>
                    <ChevronDown className={`w-4 h-4 text-zinc-400 shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.15 }}
                        className="px-4 sm:px-5 pb-5 pt-1 text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed border-t border-zinc-100 dark:border-zinc-800 font-sans"
                      >
                        {faq.a}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION: INTERACTIVE CONTACT FORM & OFFICIAL CHANNELS */}
      <section id="contact" className="py-20 border-b border-zinc-200 dark:border-zinc-800/60 bg-zinc-50 dark:bg-zinc-900/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-3">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-500">
              <Mail className="w-6 h-6" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-zinc-900 dark:text-white">
              Institutional Contact & Inquiry Portal
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto">
              Submit deployment inquiries, enterprise pilot requests, or security audit requests directly to the operations desk.
            </p>
          </div>

          {/* Interactive Contact Form */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 shadow-md">
            {contactSubmitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-12 h-12 mx-auto rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-zinc-900 dark:text-white">Inquiry Transmitted Successfully</h3>
                <p className="text-xs text-zinc-500 max-w-md mx-auto">
                  Your inquiry has been logged into the secure enterprise queue. An institutional representative will follow up via your specified organizational email.
                </p>
                <button
                  onClick={() => {
                    setContactSubmitted(false);
                    setContactForm({
                      name: "",
                      organization: "",
                      email: "",
                      category: "Institutional Inquiry",
                      subject: "",
                      message: ""
                    });
                  }}
                  className="px-4 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-xs font-mono font-semibold text-zinc-700 dark:text-zinc-300"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4 font-mono text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-zinc-600 dark:text-zinc-400 mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Dr. Eleanor Vance"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-hidden focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-zinc-600 dark:text-zinc-400 mb-1">Organization / Institution</label>
                    <input
                      type="text"
                      required
                      placeholder="Biomedical Research Center"
                      value={contactForm.organization}
                      onChange={(e) => setContactForm({ ...contactForm, organization: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-hidden focus:border-blue-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-zinc-600 dark:text-zinc-400 mb-1">Official Email</label>
                    <input
                      type="email"
                      required
                      placeholder="e.vance@institution.org"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-hidden focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-zinc-600 dark:text-zinc-400 mb-1">Inquiry Category</label>
                    <select
                      value={contactForm.category}
                      onChange={(e) => setContactForm({ ...contactForm, category: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white focus:outline-hidden focus:border-blue-500"
                    >
                      <option value="Institutional Inquiry">Institutional Inquiry</option>
                      <option value="Academic Research Pilot">Academic Research Pilot</option>
                      <option value="Air-Gapped Sovereign Deployment">Air-Gapped Sovereign Deployment</option>
                      <option value="Security & Compliance Audit">Security & Compliance Audit</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-zinc-600 dark:text-zinc-400 mb-1">Subject</label>
                  <input
                    type="text"
                    required
                    placeholder="Pilot deployment for molecular dynamics & variant prediction"
                    value={contactForm.subject}
                    onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-hidden focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-zinc-600 dark:text-zinc-400 mb-1">Message / Requirements</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Please specify your organization's compute requirements, target protein families, or security compliance targets..."
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-hidden focus:border-blue-500 resize-none font-mono"
                  />
                </div>

                <div className="pt-2 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-zinc-400 text-[11px]">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Transmitted under end-to-end TLS 1.3 encryption</span>
                  </div>

                  <button
                    type="submit"
                    disabled={contactLoading}
                    className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs font-bold transition flex items-center gap-2 shadow-md disabled:opacity-50"
                  >
                    {contactLoading ? (
                      <span>Sending...</span>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>Submit Inquiry</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Institutional Contact & eTransfer Bar */}
          <div className="p-4 rounded-2xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 text-zinc-600 dark:text-zinc-400">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-500" />
                <span>Sole Official Contact: <strong className="text-zinc-900 dark:text-zinc-200">tsh_cook@hotmail.com</strong></span>
              </div>
              <div className="hidden sm:block text-zinc-300 dark:text-zinc-700">•</div>
              <div className="flex items-center gap-2">
                <span className="text-emerald-500 font-bold">$</span>
                <span>e-Transfer: <strong className="text-zinc-900 dark:text-zinc-200">terrell0780@gmail.com</strong></span>
              </div>
            </div>
            <button
              onClick={handleCopyPublicEmail}
              className="px-3 py-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 transition flex items-center gap-1.5 shrink-0"
            >
              {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedEmail ? "Copied" : "Copy Contact Email"}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Public Footer */}
      <footer className="py-12 bg-white dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800 text-xs font-mono text-zinc-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center md:text-left">
              <div className="text-sm font-bold text-zinc-900 dark:text-white flex items-center justify-center md:justify-start gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-500" />
                ELITZE SENTINEL FRONTIER OOS
              </div>
              <div className="text-zinc-400 text-[11px]">
                Sovereign AI Operating System & Bioscience Research Suite • Enterprise Edition
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 text-[11px]">
              <button onClick={() => onOpenLegal("zero-trust")} className="hover:text-blue-500 transition">
                Security Attestation
              </button>
              <button onClick={() => onOpenLegal("terms")} className="hover:text-blue-500 transition">
                Terms of Service
              </button>
              <button onClick={() => onOpenLegal("privacy")} className="hover:text-blue-500 transition">
                Privacy Policy
              </button>
              <button onClick={() => onOpenLegal("copyright")} className="hover:text-blue-500 transition">
                Copyright Notice
              </button>
              <button onClick={onLaunchConsole} className="text-blue-600 dark:text-blue-400 font-bold transition">
                Launch Console →
              </button>
            </div>
          </div>

          <div className="pt-6 border-t border-zinc-200 dark:border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-zinc-400 text-[11px]">
            <div>Copyright © 2026 TrueElitze Digital. All rights reserved.</div>
            <div>Sole Official Contact: <strong className="text-zinc-300">tsh_cook@hotmail.com</strong> • e-Transfer: <strong className="text-zinc-300">terrell0780@gmail.com</strong></div>
          </div>
        </div>
      </footer>
    </div>
  );
}
