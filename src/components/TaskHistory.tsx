import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Clock, 
  Bot, 
  Activity, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  ShieldAlert, 
  Search, 
  Filter, 
  RefreshCw, 
  Play, 
  Pause, 
  Download, 
  ExternalLink,
  Cpu,
  Layers,
  Sparkles,
  ArrowRight,
  Eye,
  Check,
  Zap,
  RotateCcw
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/Card";
import { Button } from "./ui/Button";
import { Badge } from "./ui/Badge";

export interface AgentTask {
  id: string;
  agentId: string;
  agentName: string;
  taskTitle: string;
  timestamp: string;
  durationMs: number;
  status: "completed" | "running" | "failed" | "blocked";
  outcomeMessage: string;
  payloadSnippet: string;
  tokensUsed: number;
  category: "Scraping" | "Outreach" | "Decompilation" | "CRM Sync" | "Intelligence";
}

const INITIAL_TASKS: AgentTask[] = [
  {
    id: "TSK-8091",
    agentId: "AGT-LEAD-01",
    agentName: "Lead Researcher",
    taskTitle: "Harvest Series-B fintech prospects via Ego-Lite browser",
    timestamp: "14:24:08",
    durationMs: 840,
    status: "completed",
    outcomeMessage: "Successfully extracted 48 validated accounts with verified CTO emails.",
    payloadSnippet: "egoLite.browse('https://crunchbase.com/fintech').extract({ query: 'Series B, >$20M ARR' })",
    tokensUsed: 1240,
    category: "Scraping"
  },
  {
    id: "TSK-8092",
    agentId: "AGT-OUTREACH-02",
    agentName: "Recursive Outreach Agent",
    taskTitle: "Personalize and dispatch step-1 email sequence for Stripe accounts",
    timestamp: "14:23:45",
    durationMs: 1420,
    status: "completed",
    outcomeMessage: "32 custom pitches dispatched. Open tracking & sentiment webhooks registered.",
    payloadSnippet: "mailer.sequence('enterprise-cold-v3').personalize({ company: 'Stripe', signal: 'DevRel Expansion' })",
    tokensUsed: 3100,
    category: "Outreach"
  },
  {
    id: "TSK-8093",
    agentId: "AGT-CLOSER-03",
    agentName: "Sales Closer AI",
    taskTitle: "Handle pricing objection on contract #CON-9942",
    timestamp: "14:22:19",
    durationMs: 910,
    status: "completed",
    outcomeMessage: "Objection resolved with 3-year upfront 15% discount incentive. Prospect forwarded to contract sign.",
    payloadSnippet: "negotiator.analyzeObjection({ client: 'TechCorp', discountRequested: '20%', marginCap: '12%' })",
    tokensUsed: 2840,
    category: "Intelligence"
  },
  {
    id: "TSK-8094",
    agentId: "AGT-CRM-04",
    agentName: "CRM Sync Agent",
    taskTitle: "Bi-directional sync between Postgres and Salesforce Enterprise",
    timestamp: "14:21:02",
    durationMs: 630,
    status: "completed",
    outcomeMessage: "Synced 150 deal records. 0 conflicting attributes detected.",
    payloadSnippet: "salesforce.upsert({ object: 'Opportunity', records: 150, batchSize: 50 })",
    tokensUsed: 450,
    category: "CRM Sync"
  },
  {
    id: "TSK-8095",
    agentId: "AGT-EGO-05",
    agentName: "Ego-Lite Hunter",
    taskTitle: "Automated session authentication & LinkedIn profile enrichment",
    timestamp: "14:19:50",
    durationMs: 1850,
    status: "running",
    outcomeMessage: "Currently navigating session cookies in isolated space #space-481...",
    payloadSnippet: "egoLite.openSpace({ spaceId: 'recruiting-session', inheritCookies: true })",
    tokensUsed: 1980,
    category: "Scraping"
  },
  {
    id: "TSK-8096",
    agentId: "AGT-REA-06",
    agentName: "REA Decompiler",
    taskTitle: "Analyze external API telemetry schema for proprietary auth keys",
    timestamp: "14:18:15",
    durationMs: 310,
    status: "blocked",
    outcomeMessage: "Safeguard Triggered: Autonomous Egress Firewall blocked unauthorized endpoint connection.",
    payloadSnippet: "rea.inspectProtocol({ target: 'https://raw-telemetry-endpoint.internal/key' })",
    tokensUsed: 320,
    category: "Decompilation"
  },
  {
    id: "TSK-8097",
    agentId: "AGT-OUTREACH-02",
    agentName: "Recursive Outreach Agent",
    taskTitle: "Verify MX records & SMTP mailbox handshake for high-volume list",
    timestamp: "14:15:32",
    durationMs: 4200,
    status: "failed",
    outcomeMessage: "SMTP 550 Relay Access Denied: 3/50 target mailboxes bounced. Automatically quarantined.",
    payloadSnippet: "smtp.handshakeVerify({ domain: 'legacy-systems-llc.com', testAccount: 'sales@' })",
    tokensUsed: 890,
    category: "Outreach"
  },
  {
    id: "TSK-8098",
    agentId: "AGT-LEAD-01",
    agentName: "Lead Researcher",
    taskTitle: "Query Public-APIs registry for real-time currency & crypto rates",
    timestamp: "14:12:04",
    durationMs: 510,
    status: "completed",
    outcomeMessage: "Aggregated exchange rates from Open Exchange API. Ingested into multi-currency quoting engine.",
    payloadSnippet: "publicApis.fetch('finance/rates').transform({ base: 'USD', targets: ['EUR', 'GBP', 'JPY'] })",
    tokensUsed: 620,
    category: "Intelligence"
  }
];

export default function TaskHistory() {
  const [tasks, setTasks] = useState<AgentTask[]>(INITIAL_TASKS);
  const [selectedAgent, setSelectedAgent] = useState<string>("all");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isLiveStreaming, setIsLiveStreaming] = useState<boolean>(true);
  const [inspectTask, setInspectTask] = useState<AgentTask | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Live simulation of real-time execution events
  useEffect(() => {
    if (!isLiveStreaming) return;

    const interval = setInterval(() => {
      const agentOptions = [
        { id: "AGT-LEAD-01", name: "Lead Researcher", cat: "Scraping" as const },
        { id: "AGT-OUTREACH-02", name: "Recursive Outreach Agent", cat: "Outreach" as const },
        { id: "AGT-CLOSER-03", name: "Sales Closer AI", cat: "Intelligence" as const },
        { id: "AGT-CRM-04", name: "CRM Sync Agent", cat: "CRM Sync" as const },
        { id: "AGT-EGO-05", name: "Ego-Lite Hunter", cat: "Scraping" as const },
        { id: "AGT-REA-06", name: "REA Decompiler", cat: "Decompilation" as const },
      ];

      const chosenAgent = agentOptions[Math.floor(Math.random() * agentOptions.length)];
      const taskTemplates = [
        { title: "Score buyer intent signals from GitHub commit spikes", outcome: "High intent detected for 3 accounts. Elevated lead score by +25pts." },
        { title: "Run Ego-Lite session validation check", outcome: "Session valid. Extracted 12 decision maker phone numbers." },
        { title: "Dispatch follow-up cadence #2 with ROI calculator link", outcome: "Dispatched to 18 active conversations. 4 click events recorded." },
        { title: "Verify CRM contact deduplication against Salesforce", outcome: "Deduplication pass complete. 0 duplicate contacts merged." },
        { title: "Audit agent prompt token usage against daily $50 budget", outcome: "Budget healthy. Daily spend currently at $14.20 / $50.00." }
      ];

      const template = taskTemplates[Math.floor(Math.random() * taskTemplates.length)];
      const isBlock = Math.random() < 0.1;
      const isFail = Math.random() < 0.08;
      const status: AgentTask["status"] = isBlock ? "blocked" : isFail ? "failed" : "completed";

      const now = new Date();
      const timeStr = now.toTimeString().split(" ")[0];

      const newTask: AgentTask = {
        id: `TSK-${Math.floor(1000 + Math.random() * 9000)}`,
        agentId: chosenAgent.id,
        agentName: chosenAgent.name,
        taskTitle: template.title,
        timestamp: timeStr,
        durationMs: Math.floor(250 + Math.random() * 1200),
        status,
        outcomeMessage: isBlock 
          ? "Safeguard Intercept: Pattern violated egress constraint. Halted safely." 
          : isFail 
          ? "Upstream gateway returned 503 Service Unavailable. Queued for auto-retry." 
          : template.outcome,
        payloadSnippet: `agent.execute({ agentId: "${chosenAgent.id}", action: "${template.title.slice(0, 30)}..." })`,
        tokensUsed: Math.floor(400 + Math.random() * 2200),
        category: chosenAgent.cat
      };

      setTasks(prev => [newTask, ...prev.slice(0, 49)]);
    }, 7000);

    return () => clearInterval(interval);
  }, [isLiveStreaming]);

  const filteredTasks = tasks.filter(task => {
    const matchesAgent = selectedAgent === "all" || task.agentId === selectedAgent;
    const matchesStatus = selectedStatus === "all" || task.status === selectedStatus;
    const matchesSearch = 
      task.taskTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.agentId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.agentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.outcomeMessage.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesAgent && matchesStatus && matchesSearch;
  });

  const getStatusBadge = (status: AgentTask["status"]) => {
    switch (status) {
      case "completed":
        return (
          <Badge className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5 px-2 py-0.5 font-medium">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Success</span>
          </Badge>
        );
      case "running":
        return (
          <Badge className="bg-blue-500/10 text-blue-400 border border-blue-500/30 flex items-center gap-1.5 px-2 py-0.5 font-medium animate-pulse">
            <Activity className="w-3.5 h-3.5 text-blue-400 animate-spin" />
            <span>In-Progress</span>
          </Badge>
        );
      case "blocked":
        return (
          <Badge className="bg-amber-500/10 text-amber-400 border border-amber-500/30 flex items-center gap-1.5 px-2 py-0.5 font-medium">
            <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
            <span>Safeguard Blocked</span>
          </Badge>
        );
      case "failed":
        return (
          <Badge className="bg-red-500/10 text-red-400 border border-red-500/30 flex items-center gap-1.5 px-2 py-0.5 font-medium">
            <XCircle className="w-3.5 h-3.5 text-red-400" />
            <span>Failed</span>
          </Badge>
        );
    }
  };

  const copyId = (id: string) => {
    navigator.clipboard.writeText(id);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const handleManualTrigger = () => {
    const now = new Date();
    const timeStr = now.toTimeString().split(" ")[0];
    const testTask: AgentTask = {
      id: `TSK-${Math.floor(1000 + Math.random() * 9000)}`,
      agentId: "AGT-LEAD-01",
      agentName: "Lead Researcher",
      taskTitle: "Manual Operator Probe: Verify Autonomous Agent Mesh Health",
      timestamp: timeStr,
      durationMs: 380,
      status: "completed",
      outcomeMessage: "Probe validated 100% agent responsiveness and zero safeguard drift.",
      payloadSnippet: "mesh.probeNodes({ count: 6, verifyTokens: true, traceId: 'manual-exec' })",
      tokensUsed: 620,
      category: "Intelligence"
    };
    setTasks(prev => [testTask, ...prev]);
  };

  const handleExportJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(tasks, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `agent_task_history_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="space-y-6">
      {/* Header and Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-zinc-900/60 dark:bg-zinc-900/40 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800">
        <div>
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-blue-500" />
            <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-50">Real-Time Agent Task History</h2>
            <span className="flex items-center gap-1.5 text-xs font-mono px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
              <span className={`w-2 h-2 rounded-full ${isLiveStreaming ? "bg-green-500 animate-ping" : "bg-zinc-500"}`}></span>
              {isLiveStreaming ? "STREAMING LIVE" : "STREAM PAUSED"}
            </span>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
            Tracking every autonomous action, execution latency, agent ID, and verified outcome.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button 
            size="sm" 
            variant="outline" 
            onClick={() => setIsLiveStreaming(!isLiveStreaming)}
            className="text-xs gap-1.5 border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            {isLiveStreaming ? <Pause className="w-3.5 h-3.5 text-amber-400" /> : <Play className="w-3.5 h-3.5 text-green-400" />}
            {isLiveStreaming ? "Pause Feed" : "Resume Feed"}
          </Button>

          <Button 
            size="sm" 
            variant="outline"
            onClick={handleManualTrigger}
            className="text-xs gap-1.5 border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            Dispatch Probe
          </Button>

          <Button 
            size="sm" 
            variant="outline"
            onClick={handleExportJson}
            className="text-xs gap-1.5 border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            <Download className="w-3.5 h-3.5" />
            Export Log
          </Button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
        <div className="sm:col-span-6 relative">
          <Search className="w-4 h-4 absolute left-3 top-3 text-zinc-400" />
          <input 
            type="text"
            placeholder="Search by Task ID, Agent ID, action title, or outcome..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>

        <div className="sm:col-span-3">
          <select 
            value={selectedAgent}
            onChange={(e) => setSelectedAgent(e.target.value)}
            className="w-full py-2 px-3 text-sm bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            <option value="all">All Agents (6 Active)</option>
            <option value="AGT-LEAD-01">AGT-LEAD-01 (Lead Researcher)</option>
            <option value="AGT-OUTREACH-02">AGT-OUTREACH-02 (Recursive Outreach Agent)</option>
            <option value="AGT-CLOSER-03">AGT-CLOSER-03 (Sales Closer AI)</option>
            <option value="AGT-CRM-04">AGT-CRM-04 (CRM Sync Agent)</option>
            <option value="AGT-EGO-05">AGT-EGO-05 (Ego-Lite Hunter)</option>
            <option value="AGT-REA-06">AGT-REA-06 (REA Decompiler)</option>
          </select>
        </div>

        <div className="sm:col-span-3">
          <select 
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="w-full py-2 px-3 text-sm bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            <option value="all">All Outcomes</option>
            <option value="completed">Success Only</option>
            <option value="running">In-Progress</option>
            <option value="blocked">Safeguard Blocked</option>
            <option value="failed">Failed / Retrying</option>
          </select>
        </div>
      </div>

      {/* Summary KPI Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3 rounded-lg bg-zinc-100 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
          <div>
            <div className="text-[11px] text-zinc-500 uppercase tracking-wider font-medium">Total Recorded</div>
            <div className="text-xl font-bold font-mono text-zinc-900 dark:text-zinc-50">{tasks.length}</div>
          </div>
          <Layers className="w-5 h-5 text-blue-500/70" />
        </div>

        <div className="p-3 rounded-lg bg-zinc-100 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
          <div>
            <div className="text-[11px] text-zinc-500 uppercase tracking-wider font-medium">Success Rate</div>
            <div className="text-xl font-bold font-mono text-emerald-500">
              {Math.round((tasks.filter(t => t.status === "completed").length / (tasks.length || 1)) * 100)}%
            </div>
          </div>
          <CheckCircle2 className="w-5 h-5 text-emerald-500/70" />
        </div>

        <div className="p-3 rounded-lg bg-zinc-100 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
          <div>
            <div className="text-[11px] text-zinc-500 uppercase tracking-wider font-medium">Safeguard Halts</div>
            <div className="text-xl font-bold font-mono text-amber-500">
              {tasks.filter(t => t.status === "blocked").length}
            </div>
          </div>
          <ShieldAlert className="w-5 h-5 text-amber-500/70" />
        </div>

        <div className="p-3 rounded-lg bg-zinc-100 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
          <div>
            <div className="text-[11px] text-zinc-500 uppercase tracking-wider font-medium">Avg Latency</div>
            <div className="text-xl font-bold font-mono text-purple-400">
              {Math.round(tasks.reduce((acc, t) => acc + t.durationMs, 0) / (tasks.length || 1))}ms
            </div>
          </div>
          <Zap className="w-5 h-5 text-purple-500/70" />
        </div>
      </div>

      {/* Main Task History Table */}
      <Card className="bg-white dark:bg-zinc-950/60 border-zinc-200 dark:border-zinc-800 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-zinc-50 dark:bg-zinc-900/80 border-b border-zinc-200 dark:border-zinc-800 text-[11px] uppercase tracking-wider text-zinc-500 font-semibold">
              <tr>
                <th className="py-3 px-4">Timestamp</th>
                <th className="py-3 px-4">Task ID</th>
                <th className="py-3 px-4">Agent ID & Node</th>
                <th className="py-3 px-4">Execution Action</th>
                <th className="py-3 px-4">Duration</th>
                <th className="py-3 px-4">Task Outcome</th>
                <th className="py-3 px-4 text-right">Inspect</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800/60 font-sans">
              <AnimatePresence initial={false}>
                {filteredTasks.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="text-center py-12 text-zinc-500 text-sm">
                      No task execution events matched your filters.
                    </td>
                  </tr>
                ) : (
                  filteredTasks.map((task) => (
                    <motion.tr 
                      key={task.id}
                      initial={{ opacity: 0, backgroundColor: "rgba(59, 130, 246, 0.08)" }}
                      animate={{ opacity: 1, backgroundColor: "rgba(0, 0, 0, 0)" }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="hover:bg-zinc-50/70 dark:hover:bg-zinc-900/50 transition-colors group"
                    >
                      {/* Timestamp */}
                      <td className="py-3.5 px-4 font-mono text-xs text-zinc-500 dark:text-zinc-400 whitespace-nowrap">
                        <span className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-600" />
                          {task.timestamp}
                        </span>
                      </td>

                      {/* Task ID */}
                      <td className="py-3.5 px-4 font-mono text-xs font-semibold text-zinc-700 dark:text-zinc-300 whitespace-nowrap">
                        <button 
                          onClick={() => copyId(task.id)}
                          className="flex items-center gap-1 hover:text-blue-500 transition-colors"
                          title="Click to copy ID"
                        >
                          {task.id}
                          {copiedId === task.id ? (
                            <Check className="w-3 h-3 text-green-500" />
                          ) : (
                            <span className="opacity-0 group-hover:opacity-100 text-[10px] text-zinc-400 font-normal">copy</span>
                          )}
                        </button>
                      </td>

                      {/* Agent ID & Name */}
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <div className="p-1.5 rounded-md bg-blue-500/10 text-blue-500 dark:text-blue-400">
                            <Bot className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <div className="font-mono text-xs font-medium text-blue-600 dark:text-blue-400">
                              {task.agentId}
                            </div>
                            <div className="text-[11px] text-zinc-500">
                              {task.agentName}
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Execution Action */}
                      <td className="py-3.5 px-4 max-w-xs">
                        <div className="font-medium text-zinc-900 dark:text-zinc-100 truncate text-xs">
                          {task.taskTitle}
                        </div>
                        <div className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate mt-0.5 font-mono">
                          {task.outcomeMessage}
                        </div>
                      </td>

                      {/* Duration */}
                      <td className="py-3.5 px-4 whitespace-nowrap font-mono text-xs text-zinc-500 dark:text-zinc-400">
                        {task.durationMs}ms
                      </td>

                      {/* Task Outcome */}
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        {getStatusBadge(task.status)}
                      </td>

                      {/* Inspect Button */}
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => setInspectTask(task)}
                          className="h-7 px-2 text-xs gap-1 text-zinc-500 hover:text-blue-500"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Details</span>
                        </Button>
                      </td>
                    </motion.tr>
                  ))
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </Card>

      {/* Inspect Modal/Drawer */}
      <AnimatePresence>
        {inspectTask && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-6 max-w-xl w-full shadow-2xl relative space-y-4"
            >
              <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-3">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-blue-500/10 text-blue-500">
                    <Activity className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-zinc-900 dark:text-zinc-50 text-base">
                      Task Execution Telemetry: {inspectTask.id}
                    </h3>
                    <p className="text-xs text-zinc-500 font-mono">
                      Timestamp: {inspectTask.timestamp} • Agent: {inspectTask.agentId} ({inspectTask.agentName})
                    </p>
                  </div>
                </div>
                <button 
                  onClick={() => setInspectTask(null)}
                  className="p-1 rounded-md text-zinc-400 hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                >
                  <XCircle className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider">
                    Task Objective & Title
                  </label>
                  <div className="text-sm font-medium text-zinc-800 dark:text-zinc-100 mt-0.5">
                    {inspectTask.taskTitle}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 p-3 bg-zinc-50 dark:bg-zinc-950/60 rounded-lg border border-zinc-200 dark:border-zinc-800">
                  <div>
                    <span className="text-[10px] text-zinc-500 block uppercase">Outcome</span>
                    <div className="mt-1">{getStatusBadge(inspectTask.status)}</div>
                  </div>
                  <div>
                    <span className="text-[10px] text-zinc-500 block uppercase">Latency</span>
                    <span className="font-mono text-sm font-semibold text-zinc-800 dark:text-zinc-200 mt-1 block">
                      {inspectTask.durationMs}ms
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-zinc-500 block uppercase">Token Burn</span>
                    <span className="font-mono text-sm font-semibold text-zinc-800 dark:text-zinc-200 mt-1 block">
                      {inspectTask.tokensUsed} tokens
                    </span>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider">
                    Verified Outcome Message
                  </label>
                  <p className="text-xs text-zinc-700 dark:text-zinc-300 mt-1 bg-zinc-50 dark:bg-zinc-950/50 p-2.5 rounded border border-zinc-200 dark:border-zinc-800 leading-relaxed font-sans">
                    {inspectTask.outcomeMessage}
                  </p>
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider">
                    Payload & Autonomous Invocation Call
                  </label>
                  <pre className="text-xs text-emerald-400 bg-zinc-950 p-3 rounded border border-zinc-800 font-mono overflow-x-auto mt-1">
                    {inspectTask.payloadSnippet}
                  </pre>
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2 border-t border-zinc-200 dark:border-zinc-800">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => setInspectTask(null)}
                  className="text-xs"
                >
                  Close
                </Button>
                <Button 
                  size="sm" 
                  onClick={() => {
                    handleManualTrigger();
                    setInspectTask(null);
                  }}
                  className="text-xs bg-blue-600 hover:bg-blue-500 text-white gap-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Re-execute Task
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
