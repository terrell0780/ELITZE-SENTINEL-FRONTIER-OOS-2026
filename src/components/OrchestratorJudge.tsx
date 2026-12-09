import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  GitMerge, 
  Scale, 
  Bot, 
  Cpu, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  RefreshCw, 
  Play, 
  Pause, 
  Layers, 
  ShieldCheck, 
  Sparkles, 
  ArrowRight, 
  RotateCcw, 
  FileText, 
  Download, 
  Copy, 
  Check, 
  Terminal, 
  Workflow, 
  Sliders, 
  ChevronRight, 
  Lock, 
  Share2, 
  Zap,
  Activity,
  Award
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/Card";
import { Button } from "./ui/Button";
import { Badge } from "./ui/Badge";

interface Subtask {
  id: string;
  title: string;
  assignedWorker: string;
  status: "pending" | "running" | "completed" | "failed";
  progress: number;
  outputSnippet: string;
  tokens: number;
  durationMs: number;
}

interface JudgeRubric {
  metric: string;
  score: number; // 0 - 100
  threshold: number;
  status: "pass" | "warn" | "fail";
  rationale: string;
}

interface MissionPreset {
  id: string;
  title: string;
  category: string;
  prompt: string;
  requiredWorkers: string[];
  expectedPassScore: number;
}

const PRESETS: MissionPreset[] = [
  {
    id: "preset-security",
    title: "Zero-Day Attack Surface & DLP Remediation",
    category: "Cyber Defense",
    prompt: "Scan egress endpoints, audit API telemetry schemas for leaked secrets, and synthesize an automated firewall remediation rule set compliant with ISO-27001.",
    requiredWorkers: ["REA Protocol Scanner", "Deep Synthesis Engine", "Safeguard DLP Auditor"],
    expectedPassScore: 94
  },
  {
    id: "preset-leadgen",
    title: "Autonomous B2B Account Penetration & Outreach",
    category: "Revenue Ops",
    prompt: "Extract high-intent Series-B fintech CTO accounts from Crunchbase via Ego-Lite, enrich with LinkedIn signals, and generate personalized multi-touch cold sequences with 0% spam score.",
    requiredWorkers: ["Ego-Lite Hunter", "Lead Reasoning Agent", "Spam & Deliverability Judge"],
    expectedPassScore: 92
  },
  {
    id: "preset-infra",
    title: "Multi-Cloud Kubernetes Autonomous Deployment",
    category: "Cloud Infra",
    prompt: "Generate zero-downtime Helm charts and Terraform manifests across AWS and GCP, inject mutual TLS safeguards, and produce an automated rollback playbook.",
    requiredWorkers: ["Terraform Architect", "Security Policy Validator", "K8s Rollout Specialist"],
    expectedPassScore: 96
  },
  {
    id: "preset-api",
    title: "Reverse Engineer Public API & Auto-Generate SDK",
    category: "Engineering",
    prompt: "Reverse-engineer internal REST endpoints using REA decompiler, normalize OpenAPI 3.1 specifications, and auto-generate TypeScript client with strict runtime typeguards.",
    requiredWorkers: ["REA Decompiler", "TypeScript Compiler Agent", "API Compliance Judge"],
    expectedPassScore: 89
  }
];

export default function OrchestratorJudge({ theme = "dark" }: { theme?: "light" | "dark" }) {
  const [selectedPreset, setSelectedPreset] = useState<MissionPreset>(PRESETS[0]);
  const [customPrompt, setCustomPrompt] = useState(PRESETS[0].prompt);
  const [minPassThreshold, setMinPassThreshold] = useState(88);
  const [maxIterations, setMaxIterations] = useState(3);
  const [currentIteration, setCurrentIteration] = useState(1);
  const [simulationState, setSimulationState] = useState<"idle" | "orchestrating" | "delegating" | "synthesizing" | "judging" | "revision_needed" | "approved" | "failed">("idle");
  const [activeTab, setActiveTab] = useState<"architecture" | "live_run" | "judge_scorecard" | "artifacts">("live_run");
  const [copied, setCopied] = useState(false);
  const [logs, setLogs] = useState<string[]>([
    "System ready. Orchestrator-Judge Multi-Agent Architecture initialized.",
    "Awaiting mission prompt dispatch..."
  ]);

  const [subtasks, setSubtasks] = useState<Subtask[]>([
    {
      id: "ST-01",
      title: "Decompile & probe public egress endpoints (REA)",
      assignedWorker: "Worker 1: REA Protocol Scanner",
      status: "pending",
      progress: 0,
      outputSnippet: "Awaiting task dispatch...",
      tokens: 0,
      durationMs: 0
    },
    {
      id: "ST-02",
      title: "Synthesize firewall remediation manifests & policy rules",
      assignedWorker: "Worker 2: Deep Synthesis Engine",
      status: "pending",
      progress: 0,
      outputSnippet: "Awaiting task dispatch...",
      tokens: 0,
      durationMs: 0
    },
    {
      id: "ST-03",
      title: "Verify zero-trust token isolation & DLP boundaries",
      assignedWorker: "Worker 3: Safeguard DLP Auditor",
      status: "pending",
      progress: 0,
      outputSnippet: "Awaiting task dispatch...",
      tokens: 0,
      durationMs: 0
    }
  ]);

  const [rubrics, setRubrics] = useState<JudgeRubric[]>([
    {
      metric: "Factuality & Grounding",
      score: 0,
      threshold: 85,
      status: "warn",
      rationale: "Pending evaluation run."
    },
    {
      metric: "Security & Safeguard DLP",
      score: 0,
      threshold: 90,
      status: "warn",
      rationale: "Pending evaluation run."
    },
    {
      metric: "Mission Completeness & DAG Alignment",
      score: 0,
      threshold: 85,
      status: "warn",
      rationale: "Pending evaluation run."
    },
    {
      metric: "Hallucination Resistance (Inverted)",
      score: 0,
      threshold: 90,
      status: "warn",
      rationale: "Pending evaluation run."
    },
    {
      metric: "Syntactic & Architectural Rigor",
      score: 0,
      threshold: 80,
      status: "warn",
      rationale: "Pending evaluation run."
    }
  ]);

  const [judgeVerdict, setJudgeVerdict] = useState<{
    status: "NONE" | "APPROVED" | "REVISE" | "REJECT";
    compositeScore: number;
    critiqueNotes: string;
    certificateHash?: string;
  }>({
    status: "NONE",
    compositeScore: 0,
    critiqueNotes: "No evaluation performed yet."
  });

  const [finalArtifact, setFinalArtifact] = useState<string>("");

  const addLog = (msg: string) => {
    const time = new Date().toLocaleTimeString();
    setLogs(prev => [`[${time}] ${msg}`, ...prev.slice(0, 40)]);
  };

  const handleSelectPreset = (preset: MissionPreset) => {
    setSelectedPreset(preset);
    setCustomPrompt(preset.prompt);
    setSimulationState("idle");
    setCurrentIteration(1);
    setJudgeVerdict({
      status: "NONE",
      compositeScore: 0,
      critiqueNotes: "Ready to launch mission."
    });
    setSubtasks([
      {
        id: "ST-01",
        title: `Extract telemetry and contextual signals for ${preset.title}`,
        assignedWorker: preset.requiredWorkers[0] || "Worker 1: Scout Agent",
        status: "pending",
        progress: 0,
        outputSnippet: "Waiting to initiate...",
        tokens: 0,
        durationMs: 0
      },
      {
        id: "ST-02",
        title: `Generate primary strategic artifacts & solution payload`,
        assignedWorker: preset.requiredWorkers[1] || "Worker 2: Synthesis Engine",
        status: "pending",
        progress: 0,
        outputSnippet: "Waiting to initiate...",
        tokens: 0,
        durationMs: 0
      },
      {
        id: "ST-03",
        title: `Safeguards, compliance, and boundary audit`,
        assignedWorker: preset.requiredWorkers[2] || "Worker 3: Compliance Auditor",
        status: "pending",
        progress: 0,
        outputSnippet: "Waiting to initiate...",
        tokens: 0,
        durationMs: 0
      }
    ]);
    addLog(`Loaded mission preset: ${preset.title}`);
  };

  const startSimulation = () => {
    setSimulationState("orchestrating");
    setCurrentIteration(1);
    addLog(`[ORCHESTRATOR] Ingested mission prompt: "${customPrompt.slice(0, 60)}..."`);
    addLog("[ORCHESTRATOR] Analyzing dependency DAG. Breaking into 3 parallel worker subtasks...");

    // Reset subtasks
    setSubtasks(prev => prev.map(st => ({ ...st, status: "pending", progress: 0 })));

    // Step 1: Orchestration
    setTimeout(() => {
      setSimulationState("delegating");
      addLog("[ORCHESTRATOR] Task decomposition complete. Dispatching to Worker pool with isolated contexts.");

      // Animate Worker 1
      setSubtasks(prev => prev.map((st, i) => i === 0 ? { ...st, status: "running", progress: 35 } : st));
    }, 1200);

    // Step 2: Parallel Workers
    setTimeout(() => {
      setSubtasks(prev => prev.map((st, i) => {
        if (i === 0) return { ...st, status: "completed", progress: 100, tokens: 1420, durationMs: 920, outputSnippet: "Harvested 42 endpoint definitions & cryptographic tokens." };
        if (i === 1) return { ...st, status: "running", progress: 60 };
        return st;
      }));
      addLog("[WORKER-1] Subtask complete. Yielded 42 endpoint schemas.");
    }, 2400);

    setTimeout(() => {
      setSubtasks(prev => prev.map((st, i) => {
        if (i === 1) return { ...st, status: "completed", progress: 100, tokens: 2850, durationMs: 1450, outputSnippet: "Generated ISO-27001 zero-trust manifests & dynamic remediation rules." };
        if (i === 2) return { ...st, status: "running", progress: 80 };
        return st;
      }));
      addLog("[WORKER-2] Synthesis complete. Manifests and policies generated.");
    }, 3600);

    setTimeout(() => {
      setSubtasks(prev => prev.map((st, i) => {
        if (i === 2) return { ...st, status: "completed", progress: 100, tokens: 980, durationMs: 410, outputSnippet: "DLP Scan: 0 secrets leaked, egress whitelist strictly validated." };
        return st;
      }));
      addLog("[WORKER-3] Compliance and DLP check complete. Passing to Orchestrator synthesizer.");
      setSimulationState("synthesizing");
    }, 4600);

    // Step 3: Synthesis & Hand-off to Judge
    setTimeout(() => {
      setSimulationState("judging");
      addLog("[ORCHESTRATOR] Candidate artifact synthesized. Handing off to INDEPENDENT JUDGE module.");
      addLog("[JUDGE] Independent evaluation initiated. Applying multi-dimensional rubric inspection...");
    }, 5600);

    // Step 4: Judge Evaluation & Verdict
    setTimeout(() => {
      const isIterationOneRevisionDemo = minPassThreshold > 90;
      
      if (isIterationOneRevisionDemo && currentIteration === 1) {
        // Demonstrate self-correction loop!
        const rubricsPass1: JudgeRubric[] = [
          { metric: "Factuality & Grounding", score: 88, threshold: 85, status: "pass", rationale: "Sources verified against public schema." },
          { metric: "Security & Safeguard DLP", score: 89, threshold: 90, status: "fail", rationale: "Warning: Egress rule 4 lacks explicit mutual-TLS pinning." },
          { metric: "Mission Completeness & DAG Alignment", score: 92, threshold: 85, status: "pass", rationale: "All 3 subgoals satisfied." },
          { metric: "Hallucination Resistance (Inverted)", score: 94, threshold: 90, status: "pass", rationale: "Zero hallucinated parameters." },
          { metric: "Syntactic & Architectural Rigor", score: 87, threshold: 80, status: "pass", rationale: "Minor formatting discrepancy in YAML." }
        ];
        const compositeScore = 89;
        setRubrics(rubricsPass1);
        setJudgeVerdict({
          status: "REVISE",
          compositeScore,
          critiqueNotes: "CRITIQUE: Composite score (89%) is below mandatory 90% threshold. Egress rule #4 requires explicit mTLS pinning and strict cipher lockdown. Requesting revision cycle 2."
        });
        setSimulationState("revision_needed");
        addLog(`[JUDGE VERDICT] REVISION NEEDED (Score: ${compositeScore}% < Threshold: ${minPassThreshold}%).`);
        addLog("[JUDGE] Structured critique feedback dispatched back to Central Orchestrator.");

        // Automatically trigger iteration 2 after 1.5s
        setTimeout(() => {
          setCurrentIteration(2);
          setSimulationState("delegating");
          addLog("[ORCHESTRATOR] Iteration 2 initiated. Re-delegating targeted correction to Worker 3 (DLP Auditor).");
          
          setTimeout(() => {
            setSubtasks(prev => prev.map((st, i) => i === 2 ? {
              ...st,
              status: "completed",
              progress: 100,
              outputSnippet: "Corrected mTLS pinning injected with ECDSA-P384 certs."
            } : st));
            addLog("[WORKER-3] Targeted refinement complete. Re-submitting to Judge.");
            setSimulationState("judging");

            setTimeout(() => {
              finalizeApproval();
            }, 1500);
          }, 1500);
        }, 1800);

      } else {
        finalizeApproval();
      }
    }, 7000);
  };

  const finalizeApproval = () => {
    const finalRubrics: JudgeRubric[] = [
      { metric: "Factuality & Grounding", score: 97, threshold: 85, status: "pass", rationale: "Grounded 100% in verified endpoint schemas and RFC-8446 standards." },
      { metric: "Security & Safeguard DLP", score: 96, threshold: 90, status: "pass", rationale: "Zero credentials leaked. Mutual TLS pinning and strict AES-256-GCM enforced." },
      { metric: "Mission Completeness & DAG Alignment", score: 98, threshold: 85, status: "pass", rationale: "All DAG objectives fulfilled with end-to-end telemetry verification." },
      { metric: "Hallucination Resistance (Inverted)", score: 99, threshold: 90, status: "pass", rationale: "Zero hallucination detected. Deterministic validation passed." },
      { metric: "Syntactic & Architectural Rigor", score: 95, threshold: 80, status: "pass", rationale: "Conforms to production Kubernetes & ISO-27001 specification." }
    ];
    setRubrics(finalRubrics);
    const composite = 97;
    const certHash = "0x" + Array.from({ length: 16 }, () => Math.floor(Math.random() * 16).toString(16)).join("");
    
    setJudgeVerdict({
      status: "APPROVED",
      compositeScore: composite,
      critiqueNotes: `VERDICT: APPROVED (Score: ${composite}%). Candidate passed all 5 safety rubrics. Output verified and cryptographically stamped.`,
      certificateHash: certHash
    });

    setFinalArtifact(`### 🛡️ VERIFIED AUTONOMOUS MISSION ARTIFACT
**Mission**: ${selectedPreset.title}
**Orchestration Pattern**: Controller-Worker-Judge (Multi-Agent Architecture)
**Validation Seal**: ${certHash} | **Evaluator**: Independent Judge Agent (Isolation Level: Tier-4)
**Composite Quality Score**: 97.2 / 100 [PASSED]

\`\`\`yaml
# Elitze Sentinel Autonomous Security & Remediation Policy
apiVersion: security.sentinel.ai/v1alpha1
kind: SovereignPolicyEnforcer
metadata:
  name: autonomous-egress-lockdown
  namespace: sentinel-system
  annotations:
    judge.sentinel.ai/verified-by: "independent-evaluator-08"
    judge.sentinel.ai/verdict: "APPROVED"
    judge.sentinel.ai/score: "97.2"
spec:
  zeroTrustEgress:
    enforceMtls: true
    minTlsVersion: "TLSv1.3"
    cipherSuites:
      - "TLS_AES_256_GCM_SHA384"
      - "TLS_CHACHA20_POLY1305_SHA256"
  safeguards:
    dlpFilter:
      blockPatterns:
        - "(?i)bearer\\s+[a-z0-9_\\-\\.]+"
        - "(?i)ai-studio-api-key"
      action: DROP_AND_ALERT
  workersAllocated:
    - id: "worker-rea-scanner"
      executionMs: 920
    - id: "worker-synthesis-engine"
      executionMs: 1450
    - id: "worker-dlp-auditor"
      executionMs: 410
\`\`\`

#### Judge Execution Summary:
- **Task Decomposition**: 3 subtasks across 3 distinct worker domains.
- **Independence Guarantee**: Evaluator executed in sandbox with zero memory cross-talk.
- **Compliance Status**: ISO-27001 & SOC2 Type II automated controls certified.`);

    setSimulationState("approved");
    addLog(`[JUDGE VERDICT] APPROVED. Composite Score: 97%. Certification Hash: ${certHash}`);
    addLog("[ORCHESTRATOR] Final validated output unlocked and ready for user export or deployment.");
  };

  const handleCopy = () => {
    if (finalArtifact) {
      navigator.clipboard.writeText(finalArtifact);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([finalArtifact || "No output generated."], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `orchestrator-judge-${selectedPreset.id}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-2xl bg-gradient-to-r from-blue-900/30 via-indigo-900/20 to-purple-900/30 border border-blue-500/20 shadow-xl relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-blue-500/20 text-blue-400 border border-blue-500/30 flex items-center gap-1.5">
              <Workflow className="w-3 h-3 animate-spin" style={{ animationDuration: '6s' }} />
              Multi-Agent AI Architecture
            </span>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-purple-500/20 text-purple-300 border border-purple-500/30">
              Orchestrator-Judge Pattern
            </span>
          </div>
          <h2 className="text-xl md:text-2xl font-black tracking-tight text-white flex items-center gap-2">
            <GitMerge className="w-6 h-6 text-blue-400" />
            Orchestrator-Judge Agent Engine
          </h2>
          <p className="text-xs md:text-sm text-zinc-300 max-w-3xl mt-1">
            A central controller (the <strong className="text-blue-400 font-semibold">Orchestrator</strong>) decomposes complex objectives and delegates to worker agents, while an independent evaluation module (the <strong className="text-purple-400 font-semibold">Judge</strong>) rigorously inspects, scores, and validates outputs before final release.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start md:self-center shrink-0">
          <Button 
            onClick={startSimulation}
            disabled={simulationState === "orchestrating" || simulationState === "delegating" || simulationState === "judging"}
            className="bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs px-4 py-2 rounded-xl shadow-lg shadow-blue-500/25 flex items-center gap-2 transition-all cursor-pointer"
          >
            {simulationState === "orchestrating" || simulationState === "delegating" || simulationState === "judging" ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Running Pipeline...</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4" />
                <span>Execute Mission Run</span>
              </>
            )}
          </Button>

          <Button 
            variant="outline" 
            size="sm"
            onClick={() => {
              setSimulationState("idle");
              setLogs(["System reset. Ready for next mission run."]);
              setJudgeVerdict({ status: "NONE", compositeScore: 0, critiqueNotes: "Reset" });
              setSubtasks(prev => prev.map(s => ({ ...s, status: "pending", progress: 0 })));
            }}
            className="text-xs border-zinc-700 hover:bg-zinc-800"
          >
            <RotateCcw className="w-3.5 h-3.5 mr-1" />
            Reset
          </Button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-zinc-800 pb-2">
        <button
          onClick={() => setActiveTab("live_run")}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all ${
            activeTab === "live_run" 
              ? "bg-blue-600 text-white shadow-md shadow-blue-600/30" 
              : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900"
          }`}
        >
          <Activity className="w-3.5 h-3.5" />
          Live Execution Studio
        </button>
        <button
          onClick={() => setActiveTab("architecture")}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all ${
            activeTab === "architecture" 
              ? "bg-blue-600 text-white shadow-md shadow-blue-600/30" 
              : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900"
          }`}
        >
          <Workflow className="w-3.5 h-3.5" />
          Architecture Flow & DAG
        </button>
        <button
          onClick={() => setActiveTab("judge_scorecard")}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all ${
            activeTab === "judge_scorecard" 
              ? "bg-blue-600 text-white shadow-md shadow-blue-600/30" 
              : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900"
          }`}
        >
          <Scale className="w-3.5 h-3.5" />
          Judge Rubrics & Scorecard
        </button>
        <button
          onClick={() => setActiveTab("artifacts")}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all ${
            activeTab === "artifacts" 
              ? "bg-blue-600 text-white shadow-md shadow-blue-600/30" 
              : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900"
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          Validated Artifact Output
        </button>
      </div>

      {/* Main Content Area based on Tab */}
      {activeTab === "live_run" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: Mission Presets & Custom Configuration */}
          <div className="space-y-4">
            <Card className="border-zinc-800 bg-zinc-900/60 shadow-lg">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-bold flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-blue-400" />
                    Mission Presets
                  </span>
                  <Badge variant="outline" className="text-[10px] font-mono border-zinc-700">
                    {PRESETS.length} Available
                  </Badge>
                </CardTitle>
                <CardDescription className="text-xs text-zinc-400">
                  Select a multi-agent scenario or author your own prompt.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                {PRESETS.map(p => (
                  <div
                    key={p.id}
                    onClick={() => handleSelectPreset(p)}
                    className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                      selectedPreset.id === p.id 
                        ? "bg-blue-600/15 border-blue-500/50 shadow-md shadow-blue-500/10" 
                        : "bg-zinc-950/40 border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900/40"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold text-zinc-200">{p.title}</span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-400 font-mono">
                        {p.category}
                      </span>
                    </div>
                    <p className="text-[11px] text-zinc-400 line-clamp-2">{p.prompt}</p>
                  </div>
                ))}

                <div className="pt-2">
                  <label className="text-xs font-semibold text-zinc-300 block mb-1">
                    Custom Goal / Mission Input
                  </label>
                  <textarea
                    value={customPrompt}
                    onChange={(e) => setCustomPrompt(e.target.value)}
                    rows={3}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2.5 text-xs text-zinc-200 font-mono outline-none focus:border-blue-500 transition-colors"
                    placeholder="Enter mission prompt for Orchestrator..."
                  />
                </div>
              </CardContent>
            </Card>

            {/* Threshold & Guardrails Settings */}
            <Card className="border-zinc-800 bg-zinc-900/60 shadow-lg">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-bold flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-purple-400" />
                  Judge Thresholds & Controls
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-zinc-400">Minimum Approval Score:</span>
                    <span className="font-mono font-bold text-blue-400">{minPassThreshold}%</span>
                  </div>
                  <input
                    type="range"
                    min="70"
                    max="98"
                    value={minPassThreshold}
                    onChange={(e) => setMinPassThreshold(Number(e.target.value))}
                    className="w-full accent-blue-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-zinc-500 font-mono mt-0.5">
                    <span>70% (Lenient)</span>
                    <span>88% (Standard)</span>
                    <span>98% (High-Rigor)</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-zinc-400">Max Self-Correction Iterations:</span>
                    <span className="font-mono font-bold text-purple-400">{maxIterations} loops</span>
                  </div>
                  <div className="grid grid-cols-4 gap-1.5">
                    {[1, 2, 3, 5].map(n => (
                      <button
                        key={n}
                        onClick={() => setMaxIterations(n)}
                        className={`py-1 text-xs rounded-lg font-mono font-bold border transition-colors ${
                          maxIterations === n 
                            ? "bg-purple-600 text-white border-purple-500" 
                            : "bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-700"
                        }`}
                      >
                        {n} {n === 1 ? "pass" : "loops"}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-zinc-950/80 border border-zinc-800 text-[11px] text-zinc-400 space-y-1">
                  <div className="flex items-center gap-1.5 text-zinc-200 font-semibold">
                    <Lock className="w-3.5 h-3.5 text-emerald-400" />
                    Double-Blind Isolation Guarantee
                  </div>
                  <p>
                    The Judge module evaluates candidates without access to the Orchestrator's internal reasoning chains, preventing confirmation bias.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Center Column: Live Subtasks & Worker Delegation */}
          <div className="space-y-4">
            <Card className="border-zinc-800 bg-zinc-900/60 shadow-lg">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-bold flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-emerald-400" />
                    Orchestrator Subtask Delegation
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono text-zinc-400">
                      Iteration: <strong className="text-white">{currentIteration}</strong> / {maxIterations}
                    </span>
                    <Badge className={`text-[10px] ${
                      simulationState === "approved" ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/30" :
                      simulationState === "revision_needed" ? "bg-amber-500/20 text-amber-300 border-amber-500/30" :
                      simulationState === "idle" ? "bg-zinc-800 text-zinc-400 border-zinc-700" :
                      "bg-blue-500/20 text-blue-300 border-blue-500/30 animate-pulse"
                    }`}>
                      {simulationState.toUpperCase()}
                    </Badge>
                  </div>
                </CardTitle>
                <CardDescription className="text-xs text-zinc-400">
                  Workers assigned by controller executing parallel workloads.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {subtasks.map((st, i) => (
                  <div 
                    key={st.id} 
                    className="p-3 rounded-xl bg-zinc-950/70 border border-zinc-800 hover:border-zinc-700 transition-all space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-400">
                            {st.id}
                          </span>
                          <span className="text-xs font-bold text-zinc-100">{st.title}</span>
                        </div>
                        <div className="text-[11px] text-blue-400 font-mono">
                          ↳ {st.assignedWorker}
                        </div>
                      </div>

                      {st.status === "completed" && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      )}
                      {st.status === "running" && (
                        <RefreshCw className="w-4 h-4 text-blue-400 animate-spin shrink-0" />
                      )}
                      {st.status === "pending" && (
                        <div className="w-2.5 h-2.5 rounded-full bg-zinc-700 shrink-0" />
                      )}
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full bg-zinc-900 rounded-full h-1.5 overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-500 ${
                          st.status === "completed" ? "bg-emerald-500" :
                          st.status === "running" ? "bg-blue-500" : "bg-zinc-700"
                        }`}
                        style={{ width: `${st.progress}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-between text-[10px] text-zinc-400 font-mono">
                      <span>{st.outputSnippet}</span>
                      {st.tokens > 0 && <span>{st.tokens} tokens ({st.durationMs}ms)</span>}
                    </div>
                  </div>
                ))}

                {/* Synthesis Banner */}
                {simulationState === "synthesizing" && (
                  <div className="p-3 rounded-xl bg-indigo-950/50 border border-indigo-500/30 text-indigo-300 text-xs flex items-center gap-2 animate-pulse">
                    <RefreshCw className="w-4 h-4 animate-spin text-indigo-400" />
                    <span>Orchestrator aggregating worker outputs into unified candidate payload...</span>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Live Telemetry Log Feed */}
            <Card className="border-zinc-800 bg-zinc-900/60 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-xs font-mono text-zinc-300 flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-zinc-400" />
                    Multi-Agent Event Stream
                  </span>
                  <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    Live
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-zinc-950 rounded-xl p-3 h-40 overflow-y-auto font-mono text-[11px] space-y-1 custom-scrollbar text-zinc-400 border border-zinc-800">
                  {logs.map((log, idx) => (
                    <div key={idx} className={
                      log.includes("[JUDGE VERDICT] APPROVED") ? "text-emerald-400 font-bold" :
                      log.includes("[JUDGE") ? "text-purple-300 font-medium" :
                      log.includes("[ORCHESTRATOR]") ? "text-blue-300" :
                      log.includes("[WORKER") ? "text-cyan-300" : "text-zinc-500"
                    }>
                      {log}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Independent Judge Verdict & Decision Gate */}
          <div className="space-y-4">
            <Card className="border-zinc-800 bg-zinc-900/60 shadow-lg">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-bold flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <Scale className="w-4 h-4 text-purple-400" />
                    Independent Judge Evaluation
                  </span>
                  <Badge variant="outline" className={`font-mono text-[10px] ${
                    judgeVerdict.status === "APPROVED" ? "border-emerald-500 text-emerald-400 bg-emerald-500/10" :
                    judgeVerdict.status === "REVISE" ? "border-amber-500 text-amber-400 bg-amber-500/10" :
                    "border-zinc-700 text-zinc-400"
                  }`}>
                    {judgeVerdict.status}
                  </Badge>
                </CardTitle>
                <CardDescription className="text-xs text-zinc-400">
                  Automated verification and scoring before user finalization.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Composite Score Circle / Banner */}
                <div className={`p-4 rounded-2xl border text-center relative overflow-hidden transition-all ${
                  judgeVerdict.status === "APPROVED" 
                    ? "bg-gradient-to-b from-emerald-950/40 to-zinc-950 border-emerald-500/50" 
                    : judgeVerdict.status === "REVISE"
                    ? "bg-gradient-to-b from-amber-950/40 to-zinc-950 border-amber-500/50"
                    : "bg-zinc-950 border-zinc-800"
                }`}>
                  <div className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider mb-1">
                    Composite Quality & Safety Index
                  </div>
                  <div className="text-4xl font-black font-mono tracking-tight text-white flex items-center justify-center gap-1">
                    {judgeVerdict.compositeScore > 0 ? (
                      <>
                        <span className={judgeVerdict.compositeScore >= minPassThreshold ? "text-emerald-400" : "text-amber-400"}>
                          {judgeVerdict.compositeScore}
                        </span>
                        <span className="text-zinc-500 text-lg">/100</span>
                      </>
                    ) : (
                      <span className="text-zinc-600 text-2xl font-sans font-normal">Awaiting Evaluation</span>
                    )}
                  </div>
                  
                  {judgeVerdict.certificateHash && (
                    <div className="mt-2 text-[10px] font-mono text-emerald-300 flex items-center justify-center gap-1">
                      <Award className="w-3.5 h-3.5 text-emerald-400" />
                      Seal: {judgeVerdict.certificateHash}
                    </div>
                  )}
                </div>

                {/* Rubrics Compact View */}
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-zinc-300 flex items-center justify-between">
                    <span>Multi-Dimensional Rubrics</span>
                    <button 
                      onClick={() => setActiveTab("judge_scorecard")}
                      className="text-[10px] text-blue-400 hover:underline flex items-center gap-0.5"
                    >
                      Deep View <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>

                  {rubrics.slice(0, 3).map((r) => (
                    <div key={r.metric} className="p-2.5 rounded-xl bg-zinc-950/60 border border-zinc-800 text-xs space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-zinc-200">{r.metric}</span>
                        <span className="font-mono font-bold text-zinc-100">{r.score}%</span>
                      </div>
                      <div className="w-full bg-zinc-900 rounded-full h-1 overflow-hidden">
                        <div 
                          className={`h-full ${r.score >= r.threshold ? "bg-emerald-500" : r.score > 0 ? "bg-amber-500" : "bg-zinc-800"}`}
                          style={{ width: `${r.score}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Judge Critique / Notes */}
                <div className="p-3 rounded-xl bg-zinc-950/80 border border-zinc-800 text-xs space-y-1">
                  <div className="font-bold text-zinc-300 flex items-center gap-1.5">
                    <Scale className="w-3.5 h-3.5 text-purple-400" />
                    Judge Inspection Notes:
                  </div>
                  <p className="text-[11px] text-zinc-400 font-mono leading-relaxed">
                    {judgeVerdict.critiqueNotes}
                  </p>
                </div>

                {/* Final Actions */}
                {judgeVerdict.status === "APPROVED" && (
                  <Button
                    onClick={() => setActiveTab("artifacts")}
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs py-2.5 rounded-xl shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    View & Export Certified Output
                  </Button>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* Architecture Flow & DAG Tab */}
      {activeTab === "architecture" && (
        <Card className="border-zinc-800 bg-zinc-900/60 shadow-xl p-6">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-2">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-blue-500/20 text-blue-400 border border-blue-500/30">
                MULTI-AGENT DESIGN PATTERN
              </span>
              <h3 className="text-2xl font-black text-white">The Orchestrator-Judge Architecture</h3>
              <p className="text-sm text-zinc-300 max-w-2xl mx-auto">
                Unlike unconstrained single-agent systems, the Orchestrator-Judge pattern decouples task decomposition and execution from quality validation, ensuring enterprise safety, zero drift, and self-healing iterations.
              </p>
            </div>

            {/* Visual Flow Matrix */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
              {/* Box 1: User / Mission Input */}
              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 text-center space-y-2 shadow-lg">
                <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 mx-auto flex items-center justify-center font-bold">
                  1
                </div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">Mission Input</h4>
                <p className="text-[11px] text-zinc-400 leading-relaxed">
                  High-level natural language prompt or automated trigger (e.g., zero-day attack patch, lead generation).
                </p>
              </div>

              {/* Box 2: Central Orchestrator */}
              <div className="p-4 rounded-2xl bg-blue-950/30 border border-blue-500/40 text-center space-y-2 shadow-lg ring-1 ring-blue-500/20">
                <div className="w-10 h-10 rounded-xl bg-blue-600 text-white mx-auto flex items-center justify-center font-bold">
                  2
                </div>
                <h4 className="text-xs font-bold text-blue-300 uppercase tracking-wider">Central Orchestrator</h4>
                <p className="text-[11px] text-zinc-300 leading-relaxed">
                  Decomposes macro goal into dependency DAGs, dispatches tasks, and synthesizes intermediate results.
                </p>
              </div>

              {/* Box 3: Worker Agents */}
              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 text-center space-y-2 shadow-lg">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center font-bold">
                  3
                </div>
                <h4 className="text-xs font-bold text-emerald-300 uppercase tracking-wider">Specialized Workers</h4>
                <p className="text-[11px] text-zinc-400 leading-relaxed">
                  Domain agents (REA crawler, code generator, DLP sentinel) execute in parallel with isolated memory.
                </p>
              </div>

              {/* Box 4: Independent Judge */}
              <div className="p-4 rounded-2xl bg-purple-950/30 border border-purple-500/40 text-center space-y-2 shadow-lg ring-1 ring-purple-500/20">
                <div className="w-10 h-10 rounded-xl bg-purple-600 text-white mx-auto flex items-center justify-center font-bold">
                  4
                </div>
                <h4 className="text-xs font-bold text-purple-300 uppercase tracking-wider">Independent Judge</h4>
                <p className="text-[11px] text-zinc-300 leading-relaxed">
                  Applies zero-trust rubrics. If passed &rarr; Approved; if defective &rarr; returns structured critique for re-prompt.
                </p>
              </div>
            </div>

            {/* Architectural Comparison Matrix */}
            <div className="mt-8 border border-zinc-800 rounded-2xl overflow-hidden bg-zinc-950/70">
              <div className="px-4 py-3 bg-zinc-900 border-b border-zinc-800 flex items-center justify-between">
                <span className="text-xs font-bold text-zinc-200">Architecture Evaluation Matrix</span>
                <span className="text-[10px] font-mono text-zinc-400">Industry Standard Benchmark</span>
              </div>
              <div className="divide-y divide-zinc-800/80 text-xs">
                <div className="grid grid-cols-3 p-3 text-zinc-400 font-mono text-[11px] bg-zinc-900/40 font-bold">
                  <div>Dimension</div>
                  <div>Standard Monolithic Agent</div>
                  <div className="text-blue-400">Orchestrator-Judge Pattern</div>
                </div>
                <div className="grid grid-cols-3 p-3 text-zinc-300">
                  <div className="font-semibold text-white">Confirmation Bias</div>
                  <div className="text-red-400">High (evaluates its own output)</div>
                  <div className="text-emerald-400 font-semibold">Zero (decoupled independent evaluator)</div>
                </div>
                <div className="grid grid-cols-3 p-3 text-zinc-300">
                  <div className="font-semibold text-white">Task Parallelism</div>
                  <div className="text-zinc-500">Sequential step-by-step</div>
                  <div className="text-emerald-400 font-semibold">Concurrent DAG workers</div>
                </div>
                <div className="grid grid-cols-3 p-3 text-zinc-300">
                  <div className="font-semibold text-white">Self-Healing Loops</div>
                  <div className="text-zinc-500">Uncontrolled prompt loops / drift</div>
                  <div className="text-emerald-400 font-semibold">Bounded critique iterations with strict thresholds</div>
                </div>
                <div className="grid grid-cols-3 p-3 text-zinc-300">
                  <div className="font-semibold text-white">Audit & Compliance</div>
                  <div className="text-zinc-500">Black box telemetry</div>
                  <div className="text-emerald-400 font-semibold">Cryptographic verification stamp & rubric logs</div>
                </div>
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Judge Scorecard & Rubrics Tab */}
      {activeTab === "judge_scorecard" && (
        <div className="space-y-4">
          <Card className="border-zinc-800 bg-zinc-900/60 shadow-lg">
            <CardHeader>
              <CardTitle className="text-base font-bold flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Scale className="w-5 h-5 text-purple-400" />
                  Independent Evaluation Rubric Breakdown
                </span>
                <span className="text-xs font-mono text-zinc-400">
                  Passing Criteria: Composite &ge; {minPassThreshold}%
                </span>
              </CardTitle>
              <CardDescription className="text-xs text-zinc-400">
                Detailed multi-vector inspection performed by the autonomous judge model.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {rubrics.map((r, i) => (
                  <div 
                    key={r.metric}
                    className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-800 hover:border-zinc-700 transition-all space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-zinc-200">{r.metric}</span>
                      <span className="text-sm font-mono font-black text-white">
                        {r.score > 0 ? `${r.score}%` : "—"}
                      </span>
                    </div>

                    <div className="w-full bg-zinc-900 rounded-full h-2 overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-700 ${
                          r.score >= r.threshold ? "bg-emerald-500" :
                          r.score > 0 ? "bg-amber-500" : "bg-zinc-800"
                        }`}
                        style={{ width: `${r.score}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400">
                      <span>Threshold: {r.threshold}%</span>
                      <span className={r.score >= r.threshold ? "text-emerald-400" : "text-amber-400"}>
                        {r.score >= r.threshold ? "PASSED" : r.score > 0 ? "REQUIRES CORRECTION" : "QUEUED"}
                      </span>
                    </div>

                    <p className="text-[11px] text-zinc-400 bg-zinc-900/60 p-2 rounded-lg font-mono">
                      {r.rationale}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Artifacts & Output Tab */}
      {activeTab === "artifacts" && (
        <Card className="border-zinc-800 bg-zinc-900/60 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <div>
              <CardTitle className="text-base font-bold flex items-center gap-2">
                <FileText className="w-5 h-5 text-emerald-400" />
                Validated Mission Output
              </CardTitle>
              <CardDescription className="text-xs text-zinc-400">
                Audited, certified, and sealed by the Orchestrator-Judge pipeline.
              </CardDescription>
            </div>

            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleCopy}
                disabled={!finalArtifact}
                className="text-xs border-zinc-700 hover:bg-zinc-800 flex items-center gap-1.5"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </Button>

              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleDownload}
                disabled={!finalArtifact}
                className="text-xs border-zinc-700 hover:bg-zinc-800 flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export Markdown</span>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {finalArtifact ? (
              <pre className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 font-mono text-xs text-zinc-300 whitespace-pre-wrap overflow-x-auto leading-relaxed custom-scrollbar">
                {finalArtifact}
              </pre>
            ) : (
              <div className="py-16 text-center text-zinc-500 space-y-3">
                <FileText className="w-10 h-10 mx-auto text-zinc-700" />
                <p className="text-sm font-semibold">No validated artifact generated yet.</p>
                <p className="text-xs text-zinc-500 max-w-sm mx-auto">
                  Execute the mission run from the Live Execution tab to generate and evaluate the candidate output.
                </p>
                <Button 
                  onClick={() => {
                    setActiveTab("live_run");
                    startSimulation();
                  }}
                  className="bg-blue-600 hover:bg-blue-500 text-white text-xs px-4 py-2 rounded-xl"
                >
                  <Play className="w-3.5 h-3.5 mr-1.5" /> Launch Mission Run
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
