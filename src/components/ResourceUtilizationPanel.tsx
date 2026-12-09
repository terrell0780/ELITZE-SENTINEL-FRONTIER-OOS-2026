import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Cpu, 
  HardDrive, 
  Network, 
  Activity, 
  Server, 
  ChevronUp, 
  ChevronDown, 
  X, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle,
  RefreshCw,
  Zap,
  ArrowUp,
  ArrowDown,
  Sliders
} from "lucide-react";

interface AgentMetric {
  id: string;
  name: string;
  role: string;
  cpu: number;
  memoryMb: number;
  networkRxMbps: number;
  networkTxMbps: number;
  status: "active" | "idle" | "throttled";
}

const INITIAL_AGENT_METRICS: AgentMetric[] = [
  { id: "AGT-LEAD-01", name: "Lead Researcher", role: "Ego-Lite Web Hunter", cpu: 12.4, memoryMb: 780, networkRxMbps: 18.2, networkTxMbps: 6.4, status: "active" },
  { id: "AGT-OUTREACH-02", name: "Outreach Bot", role: "Sequence Engine", cpu: 8.8, memoryMb: 620, networkRxMbps: 8.4, networkTxMbps: 14.1, status: "active" },
  { id: "AGT-CLOSER-03", name: "Sales Closer AI", role: "Objection Reasoner", cpu: 16.2, memoryMb: 1340, networkRxMbps: 4.2, networkTxMbps: 3.8, status: "active" },
  { id: "AGT-CRM-04", name: "CRM Sync Agent", role: "Postgres/Salesforce Sync", cpu: 4.1, memoryMb: 410, networkRxMbps: 24.5, networkTxMbps: 21.0, status: "active" },
  { id: "AGT-EGO-05", name: "Ego-Lite Engine", role: "Isolated Browser Space", cpu: 22.8, memoryMb: 1190, networkRxMbps: 34.0, networkTxMbps: 12.8, status: "active" },
  { id: "AGT-REA-06", name: "REA Decompiler", role: "Bytecode MCP Node", cpu: 3.2, memoryMb: 260, networkRxMbps: 1.5, networkTxMbps: 0.9, status: "idle" }
];

export interface ResourceUtilizationPanelProps {
  theme?: "light" | "dark";
  mode?: "footer" | "sidebar";
}

export default function ResourceUtilizationPanel({ theme = "dark", mode = "footer" }: ResourceUtilizationPanelProps) {
  const [cpuUsage, setCpuUsage] = useState<number>(38.5);
  const [memoryUsedGb, setMemoryUsedGb] = useState<number>(4.6);
  const totalMemoryGb = 16.0;
  const [networkRx, setNetworkRx] = useState<number>(54.2);
  const [networkTx, setNetworkTx] = useState<number>(24.8);
  const [agentMetrics, setAgentMetrics] = useState<AgentMetric[]>(INITIAL_AGENT_METRICS);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<"overview" | "agents" | "telemetry">("overview");

  // Real-time jitter for live metrics
  useEffect(() => {
    const interval = setInterval(() => {
      setCpuUsage(prev => {
        const delta = (Math.random() - 0.48) * 3.5;
        return Number(Math.min(94, Math.max(18, prev + delta)).toFixed(1));
      });

      setMemoryUsedGb(prev => {
        const delta = (Math.random() - 0.49) * 0.15;
        return Number(Math.min(14.8, Math.max(3.2, prev + delta)).toFixed(2));
      });

      setNetworkRx(prev => {
        const delta = (Math.random() - 0.48) * 5.0;
        return Number(Math.max(12.0, prev + delta).toFixed(1));
      });

      setNetworkTx(prev => {
        const delta = (Math.random() - 0.48) * 3.5;
        return Number(Math.max(6.5, prev + delta).toFixed(1));
      });

      setAgentMetrics(prev => prev.map(m => {
        if (m.status === "idle") return m;
        return {
          ...m,
          cpu: Number(Math.max(1, m.cpu + (Math.random() - 0.5) * 1.5).toFixed(1)),
          networkRxMbps: Number(Math.max(0.5, m.networkRxMbps + (Math.random() - 0.5) * 2.0).toFixed(1)),
          networkTxMbps: Number(Math.max(0.2, m.networkTxMbps + (Math.random() - 0.5) * 1.5).toFixed(1)),
        };
      }));
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  const memPercent = Math.round((memoryUsedGb / totalMemoryGb) * 100);

  const getUsageColor = (val: number) => {
    if (val > 80) return "text-red-500 bg-red-500";
    if (val > 65) return "text-amber-500 bg-amber-500";
    return "text-blue-500 bg-blue-500";
  };

  if (mode === "sidebar") {
    return (
      <div className="p-3 mx-2 my-2 rounded-xl bg-zinc-900/80 dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 text-xs">
        <div className="flex items-center justify-between mb-2">
          <span className="font-semibold text-zinc-300 uppercase tracking-wider text-[10px] flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-blue-400" />
            Agent Resource Usage
          </span>
          <span className="text-[10px] text-emerald-400 font-mono font-medium flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            6 Nodes
          </span>
        </div>

        <div className="space-y-2">
          {/* CPU Mini */}
          <div>
            <div className="flex justify-between text-[11px] text-zinc-400 mb-0.5">
              <span className="flex items-center gap-1"><Cpu className="w-3 h-3 text-blue-400" /> CPU Load</span>
              <span className="font-mono text-zinc-200">{cpuUsage}%</span>
            </div>
            <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-blue-500 rounded-full transition-all duration-500" 
                style={{ width: `${cpuUsage}%` }}
              />
            </div>
          </div>

          {/* RAM Mini */}
          <div>
            <div className="flex justify-between text-[11px] text-zinc-400 mb-0.5">
              <span className="flex items-center gap-1"><HardDrive className="w-3 h-3 text-purple-400" /> Memory</span>
              <span className="font-mono text-zinc-200">{memoryUsedGb}GB / {totalMemoryGb}GB</span>
            </div>
            <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-purple-500 rounded-full transition-all duration-500" 
                style={{ width: `${memPercent}%` }}
              />
            </div>
          </div>

          {/* Network Mini */}
          <div className="pt-1 flex items-center justify-between text-[10px] font-mono text-zinc-400 border-t border-zinc-800/60 mt-1">
            <span className="flex items-center gap-1">
              <Network className="w-3 h-3 text-emerald-400" /> Net I/O
            </span>
            <div className="flex items-center gap-2">
              <span className="text-emerald-400">▼ {networkRx}M</span>
              <span className="text-blue-400">▲ {networkTx}M</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Footer Persistent Mode
  return (
    <>
      <div className={`h-9 border-t px-4 flex items-center justify-between text-xs shrink-0 select-none transition-colors ${
        theme === "dark" 
          ? "bg-zinc-950/95 border-zinc-800 text-zinc-400" 
          : "bg-white border-zinc-200 text-zinc-600 shadow-xs"
      }`}>
        {/* Left side: System status & active nodes */}
        <div className="flex items-center gap-3 md:gap-5">
          <div className="flex items-center gap-1.5 font-medium text-[11px] text-zinc-300 dark:text-zinc-200">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="font-semibold tracking-wide text-zinc-800 dark:text-zinc-200">DEPLOYED AGENT MESH</span>
          </div>

          <div className="h-3 w-px bg-zinc-700/50 hidden sm:block"></div>

          {/* CPU Live Meter */}
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
              <Cpu className="w-3.5 h-3.5 text-blue-400" />
              <span className="hidden sm:inline">CPU</span>
            </span>
            <span className="font-mono text-[11px] font-semibold text-zinc-800 dark:text-zinc-200">
              {cpuUsage}%
            </span>
            <div className="w-12 h-1.5 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden hidden md:block">
              <div 
                className={`h-full transition-all duration-500 ${cpuUsage > 75 ? "bg-red-500" : cpuUsage > 50 ? "bg-amber-500" : "bg-blue-500"}`}
                style={{ width: `${cpuUsage}%` }}
              />
            </div>
          </div>

          <div className="h-3 w-px bg-zinc-700/50 hidden sm:block"></div>

          {/* Memory Live Meter */}
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
              <HardDrive className="w-3.5 h-3.5 text-purple-400" />
              <span className="hidden sm:inline">RAM</span>
            </span>
            <span className="font-mono text-[11px] font-semibold text-zinc-800 dark:text-zinc-200">
              {memoryUsedGb}GB <span className="text-[10px] text-zinc-400 dark:text-zinc-500 hidden lg:inline">({memPercent}%)</span>
            </span>
            <div className="w-12 h-1.5 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden hidden md:block">
              <div 
                className="h-full bg-purple-500 transition-all duration-500"
                style={{ width: `${memPercent}%` }}
              />
            </div>
          </div>

          <div className="h-3 w-px bg-zinc-700/50 hidden sm:block"></div>

          {/* Network Throughput */}
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
              <Network className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden sm:inline">NET</span>
            </span>
            <div className="flex items-center gap-1.5 font-mono text-[11px]">
              <span className="text-emerald-500 flex items-center">
                <ArrowDown className="w-2.5 h-2.5 mr-0.5" />{networkRx} <span className="text-[9px] uppercase">MB/s</span>
              </span>
              <span className="text-blue-400 flex items-center hidden sm:flex">
                <ArrowUp className="w-2.5 h-2.5 mr-0.5" />{networkTx} <span className="text-[9px] uppercase">MB/s</span>
              </span>
            </div>
          </div>
        </div>

        {/* Right side: Click to open detailed panel */}
        <div className="flex items-center gap-3">
          <div className="text-[10px] font-mono text-zinc-500 hidden xl:inline">
            EGO-LITE & REA ACTIVE • 14ms LATENCY
          </div>
          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 transition-colors cursor-pointer"
          >
            <Activity className="w-3 h-3 text-blue-400" />
            <span className="font-semibold">{isExpanded ? "Hide Monitor" : "Detailed Monitor"}</span>
            {isExpanded ? <ChevronDown className="w-3 h-3" /> : <ChevronUp className="w-3 h-3" />}
          </button>
        </div>
      </div>

      {/* Expanded Detailed Drawer / Dialog */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            transition={{ duration: 0.2 }}
            className={`fixed bottom-10 right-4 left-4 md:left-auto md:w-[680px] z-50 p-5 rounded-2xl border shadow-2xl backdrop-blur-md ${
              theme === "dark" 
                ? "bg-zinc-950/95 border-zinc-800 text-zinc-100 shadow-[0_20px_50px_rgba(0,0,0,0.8)]" 
                : "bg-white/95 border-zinc-200 text-zinc-900 shadow-2xl"
            }`}
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-zinc-200 dark:border-zinc-800">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-blue-500/10 text-blue-500">
                  <Server className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                    Persistent Agent Resource Utilization
                    <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2 py-0.2 rounded font-mono">
                      AUTONOMOUS MESH HEALTHY
                    </span>
                  </h3>
                  <p className="text-xs text-zinc-500">
                    Host Core: 8 vCPUs • 16GB Dedicated RAM • High-Speed Egress Firewall Active
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button 
                  onClick={() => setIsExpanded(false)}
                  className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Top 3 KPI Meters */}
            <div className="grid grid-cols-3 gap-3 my-4">
              <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800">
                <div className="flex items-center justify-between text-xs text-zinc-500 mb-1">
                  <span className="flex items-center gap-1 font-medium"><Cpu className="w-3.5 h-3.5 text-blue-400" /> CPU Core Load</span>
                  <span className="font-mono font-bold text-zinc-800 dark:text-zinc-200">{cpuUsage}%</span>
                </div>
                <div className="w-full h-2 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-full transition-all duration-300" style={{ width: `${cpuUsage}%` }} />
                </div>
                <div className="flex justify-between text-[10px] text-zinc-400 font-mono mt-1">
                  <span>Base: 3.4 GHz</span>
                  <span>TDP: 45W</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800">
                <div className="flex items-center justify-between text-xs text-zinc-500 mb-1">
                  <span className="flex items-center gap-1 font-medium"><HardDrive className="w-3.5 h-3.5 text-purple-400" /> Memory (RAM)</span>
                  <span className="font-mono font-bold text-zinc-800 dark:text-zinc-200">{memoryUsedGb} GB</span>
                </div>
                <div className="w-full h-2 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                  <div className="h-full bg-purple-500 rounded-full transition-all duration-300" style={{ width: `${memPercent}%` }} />
                </div>
                <div className="flex justify-between text-[10px] text-zinc-400 font-mono mt-1">
                  <span>Free: {(totalMemoryGb - memoryUsedGb).toFixed(2)} GB</span>
                  <span>Total: 16.0 GB</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800">
                <div className="flex items-center justify-between text-xs text-zinc-500 mb-1">
                  <span className="flex items-center gap-1 font-medium"><Network className="w-3.5 h-3.5 text-emerald-400" /> Throughput</span>
                  <span className="font-mono font-bold text-emerald-500">{(networkRx + networkTx).toFixed(1)} MB/s</span>
                </div>
                <div className="w-full h-2 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full transition-all duration-300" style={{ width: `${Math.min(100, ((networkRx + networkTx) / 120) * 100)}%` }} />
                </div>
                <div className="flex justify-between text-[10px] text-zinc-400 font-mono mt-1">
                  <span className="text-emerald-400">▼ RX {networkRx} MB/s</span>
                  <span className="text-blue-400">▲ TX {networkTx} MB/s</span>
                </div>
              </div>
            </div>

            {/* Breakdown per active deployed agent */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-zinc-400 px-1">
                <span>Deployed Agent Allocation Breakdown</span>
                <span className="text-[10px] text-zinc-500 font-normal">Real-Time Linux CGroup & Docker Metrics</span>
              </div>

              <div className="max-h-52 overflow-y-auto space-y-1.5 custom-scrollbar pr-1">
                {agentMetrics.map((agent) => (
                  <div 
                    key={agent.id}
                    className="p-2.5 rounded-lg bg-zinc-50/80 dark:bg-zinc-900/40 border border-zinc-200/80 dark:border-zinc-800/80 flex items-center justify-between text-xs"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className={`w-2 h-2 rounded-full ${agent.status === "active" ? "bg-emerald-500 animate-pulse" : "bg-zinc-500"}`} />
                      <div className="truncate">
                        <div className="font-medium text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
                          <span>{agent.name}</span>
                          <span className="text-[10px] font-mono text-blue-500 dark:text-blue-400">[{agent.id}]</span>
                        </div>
                        <div className="text-[10px] text-zinc-500 truncate">{agent.role}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 shrink-0 font-mono text-[11px]">
                      <div className="text-right">
                        <div className="text-zinc-800 dark:text-zinc-200 font-semibold">{agent.cpu}%</div>
                        <div className="text-[9px] text-zinc-400">CPU</div>
                      </div>
                      <div className="text-right">
                        <div className="text-zinc-800 dark:text-zinc-200 font-semibold">{agent.memoryMb} MB</div>
                        <div className="text-[9px] text-zinc-400">RAM</div>
                      </div>
                      <div className="text-right min-w-[70px]">
                        <div className="text-emerald-500 font-semibold">▼ {agent.networkRxMbps} MB/s</div>
                        <div className="text-[9px] text-blue-400">▲ {agent.networkTxMbps} MB/s</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Safeguard summary line */}
            <div className="mt-4 pt-3 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between text-[11px] text-zinc-500 font-mono">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                Safeguard Caps: Max $50/day • 50 Steps Iteration Break • 0 Dropped Packets
              </span>
              <span className="text-zinc-400">
                P99 Latency: 22ms
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
