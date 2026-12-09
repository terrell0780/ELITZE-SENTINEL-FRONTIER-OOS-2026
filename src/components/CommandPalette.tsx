import React, { useState, useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Search, 
  Terminal, 
  Rocket, 
  LayoutDashboard, 
  Crosshair, 
  Clock, 
  Sparkles, 
  Cloud, 
  ShieldCheck, 
  Bot, 
  Radio, 
  SearchCode, 
  Activity, 
  ShoppingCart, 
  Send, 
  MessageSquare, 
  Share2, 
  Globe, 
  Settings, 
  User, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  RefreshCw, 
  Moon, 
  Sun, 
  Download, 
  Play, 
  Pause, 
  Layers, 
  ArrowRight, 
  CornerDownLeft, 
  Scale, 
  GitMerge, 
  X,
  Zap,
  Filter,
  BookOpen,
  Cpu,
  FileText,
  Copy,
  Check,
  ExternalLink,
  Keyboard,
  Home,
  Lock,
  DollarSign
} from "lucide-react";
import { INITIAL_TASKS, AgentTask } from "../data/agentTasksData";
import { CONNECTED_AGENTS, ConnectedAgent } from "../data/connectedAgentsData";
import { DOCUMENTATION_ARTICLES, DocumentationArticle } from "../data/documentationData";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (tab: string) => void;
  theme: "light" | "dark";
  toggleTheme: () => void;
  onOpenShortcuts?: () => void;
  onTaskCreated?: (task: AgentTask) => void;
}

type PaletteCategory = "all" | "agents" | "docs" | "views" | "tasks" | "deploy" | "actions";

export default function CommandPalette({
  isOpen,
  onClose,
  onNavigate,
  theme,
  toggleTheme,
  onOpenShortcuts,
  onTaskCreated
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<PaletteCategory>("all");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [actionToast, setActionToast] = useState<string | null>(null);
  
  // Inspection Modals
  const [selectedTaskDetail, setSelectedTaskDetail] = useState<AgentTask | null>(null);
  const [selectedAgentDetail, setSelectedAgentDetail] = useState<ConnectedAgent | null>(null);
  const [selectedDocDetail, setSelectedDocDetail] = useState<DocumentationArticle | null>(null);
  
  const [tasksList, setTasksList] = useState<AgentTask[]>(INITIAL_TASKS);
  const [copiedDoc, setCopiedDoc] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Auto-focus input when opened
  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setSelectedIndex(0);
      setSelectedTaskDetail(null);
      setSelectedAgentDetail(null);
      setSelectedDocDetail(null);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  const showToast = (message: string) => {
    setActionToast(message);
    setTimeout(() => setActionToast(null), 3000);
  };

  // Static Views list
  const views = useMemo(() => [
    { id: "Dashboard", name: "Dashboard", category: "Mission Control", icon: LayoutDashboard, shortcut: "G D" },
    { id: "Landing Page", name: "Landing Page (Public Portal)", category: "Web & Overview", icon: Home, shortcut: "G H" },
    { id: "Legal & Zero Trust", name: "Legal, Zero Trust & Copyright", category: "Governance", icon: Lock, shortcut: "G Z" },
    { id: "Audit Trail", name: "Audit Trail & Zero Trust Ledger", category: "Governance", icon: ShieldCheck, shortcut: "G A" },
    { id: "Valuation & Buyout", name: "Valuation, Closer Agent & M&A Buyout", category: "Commercialization", icon: DollarSign, shortcut: "G V" },
    { id: "God's Eye View", name: "God's Eye View", category: "Planetary HUD", icon: Crosshair, shortcut: "G G" },
    { id: "Orchestrator-Judge", name: "Orchestrator-Judge Engine", category: "Multi-Agent AI", icon: GitMerge, shortcut: "G O" },
    { id: "Task History", name: "Task History", category: "Telemetry", icon: Clock, shortcut: "G T" },
    { id: "Skills Hub", name: "Skills Hub", category: "Ego-Lite & REA", icon: Sparkles, shortcut: "G S" },
    { id: "Universal Deploy", name: "Universal Deploy", category: "Cloud & Sovereign", icon: Cloud, shortcut: "G U" },
    { id: "Safeguards", name: "Safeguards & DLP", category: "Zero-Trust", icon: ShieldCheck, shortcut: "G F" },
    { id: "Agent Reach", name: "Agent Reach", category: "Omnichannel Outreach", icon: Radio, shortcut: "G R" },
    { id: "Lead Generation", name: "Lead Generation", category: "Google 5 Prospecting", icon: SearchCode, shortcut: "G L" },
    { id: "Sales Intelligence", name: "Sales Intelligence", category: "Market Radar", icon: Activity, shortcut: "G I" },
    { id: "CRM / Pipeline", name: "CRM / Pipeline", category: "Deals", icon: ShoppingCart, shortcut: "G C" },
    { id: "Email Outreach", name: "Email Outreach", category: "Sequencer", icon: Send, shortcut: "G E" },
    { id: "Team Chat", name: "Team Chat", category: "War Room", icon: MessageSquare, shortcut: "G M" },
    { id: "Integrations & Embed", name: "Integrations & Embed Hub", category: "SDK & API", icon: Share2, shortcut: "G B" },
    { id: "Agent Chat", name: "Agent Chat Brain", category: "Assistant", icon: Bot, shortcut: "G X" },
    { id: "Info Hub", name: "Info Hub & Docs", category: "Knowledge", icon: Globe, shortcut: "G H" },
    { id: "Settings", name: "Settings & Config", category: "Preferences", icon: Settings, shortcut: "G ," },
    { id: "Profile", name: "User Credentials", category: "Identity", icon: User, shortcut: "G P" },
  ], []);

  // Deployments actions
  const deployments = useMemo(() => [
    {
      id: "deploy-orchestrator",
      title: "Launch Orchestrator-Judge Task",
      description: "Decompose mission into parallel worker agents and dispatch to independent Judge evaluator",
      icon: GitMerge,
      badge: "Controller",
      badgeColor: "bg-blue-500/20 text-blue-400 border-blue-500/30",
      action: () => {
        const newTask: AgentTask = {
          id: `TSK-${Math.floor(1000 + Math.random() * 9000)}`,
          agentId: "AGT-ORCH-CTRL",
          agentName: "Central Orchestrator",
          taskTitle: "Autonomous multi-agent mission decomposition and independent judge audit",
          timestamp: new Date().toLocaleTimeString(),
          durationMs: 950,
          status: "running",
          outcomeMessage: "Decomposing task into worker agents across REA, DLP, and synthesis engines.",
          payloadSnippet: "orchestrator.dispatch({ mission: 'Multi-vector security & outreach', judgeRequired: true })",
          tokensUsed: 2150,
          category: "Orchestrator"
        };
        setTasksList(prev => [newTask, ...prev]);
        onTaskCreated?.(newTask);
        showToast("🚀 Launched Orchestrator-Judge mission pipeline!");
        setTimeout(() => {
          onNavigate("Orchestrator-Judge");
          onClose();
        }, 400);
      }
    },
    {
      id: "deploy-rea",
      title: "Deploy REA Web Crawler Agent",
      description: "Initialize headless reverse-engineering agent to extract hidden APIs and auth schemas",
      icon: SearchCode,
      badge: "Decompiler",
      badgeColor: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
      action: () => {
        const newTask: AgentTask = {
          id: `TSK-${Math.floor(1000 + Math.random() * 9000)}`,
          agentId: "AGT-REA-HEADLESS",
          agentName: "REA Crawler Agent",
          taskTitle: "Active reverse-engineering probe on target perimeter endpoints",
          timestamp: new Date().toLocaleTimeString(),
          durationMs: 720,
          status: "running",
          outcomeMessage: "Decompiling client-side bundles and tracing GraphQL endpoints...",
          payloadSnippet: "rea.crawl({ depth: 3, extractEndpoints: true, bypassFingerprinting: true })",
          tokensUsed: 1650,
          category: "Decompilation"
        };
        setTasksList(prev => [newTask, ...prev]);
        onTaskCreated?.(newTask);
        showToast("🚀 Deployed REA Crawler Agent!");
        setTimeout(() => {
          onNavigate("Skills Hub");
          onClose();
        }, 400);
      }
    },
    {
      id: "deploy-apollo",
      title: "Deploy Apollo Lead Extractor Job",
      description: "Harvest verified executive emails, direct mobile numbers, and Series-B intent signals",
      icon: Crosshair,
      badge: "Revenue Ops",
      badgeColor: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
      action: () => {
        const newTask: AgentTask = {
          id: `TSK-${Math.floor(1000 + Math.random() * 9000)}`,
          agentId: "AGT-APOLLO-HARVEST",
          agentName: "Apollo Extractor",
          taskTitle: "Waterfall verification on 50 fintech decision makers",
          timestamp: new Date().toLocaleTimeString(),
          durationMs: 1100,
          status: "running",
          outcomeMessage: "Harvesting contact records with MX-valid SPF/DKIM guarantee...",
          payloadSnippet: "apollo.waterfall({ query: 'VP Engineering, FinTech', verifyDeliverability: true })",
          tokensUsed: 1890,
          category: "Scraping"
        };
        setTasksList(prev => [newTask, ...prev]);
        onTaskCreated?.(newTask);
        showToast("🎯 Deployed Apollo Lead Extractor!");
        setTimeout(() => {
          onNavigate("Lead Generation");
          onClose();
        }, 400);
      }
    },
    {
      id: "deploy-godseye",
      title: "Deploy God's Eye Planetary Relay Node",
      description: "Initialize high-throughput orbital telemetry node for real-time global agent tracking",
      icon: Radio,
      badge: "Geospatial",
      badgeColor: "bg-purple-500/20 text-purple-400 border-purple-500/30",
      action: () => {
        showToast("👁️ Activated God's Eye Geospatial Node!");
        setTimeout(() => {
          onNavigate("God's Eye View");
          onClose();
        }, 400);
      }
    },
    {
      id: "deploy-safeguard",
      title: "Run Zero-Trust DLP Safeguards Audit",
      description: "Audit all egress channels and active agents for credential leakage and policy compliance",
      icon: ShieldCheck,
      badge: "Security",
      badgeColor: "bg-amber-500/20 text-amber-400 border-amber-500/30",
      action: () => {
        showToast("🛡️ Executing Zero-Trust Safeguard Audit...");
        setTimeout(() => {
          onNavigate("Safeguards");
          onClose();
        }, 400);
      }
    },
    {
      id: "deploy-merger-close",
      title: "Activate AGT-MERGER-CLOSE Broker Agent",
      description: "Automate corporate development outreach, M&A negotiation, and counter-proposals based on system metrics",
      icon: Bot,
      badge: "M&A Broker",
      badgeColor: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
      action: () => {
        showToast("🤖 AGT-MERGER-CLOSE daemon active!");
        setTimeout(() => {
          onNavigate("Valuation & Buyout");
          onClose();
        }, 400);
      }
    },
    {
      id: "deploy-term-sheet",
      title: "Draft Formal Term Sheet & LOI Document",
      description: "Generate editable Letter of Intent with cash-at-close wire escrow and clean IP assignment",
      icon: FileText,
      badge: "Legal LOI",
      badgeColor: "bg-purple-500/20 text-purple-400 border-purple-500/30",
      action: () => {
        showToast("📄 Opening Formal Term Sheet & LOI Generator...");
        setTimeout(() => {
          onNavigate("Valuation & Buyout");
          onClose();
        }, 400);
      }
    }
  ], [onNavigate, onClose, onTaskCreated]);

  // System quick actions
  const quickActions = useMemo(() => [
    {
      id: "action-shortcuts",
      title: "Open Keyboard Shortcuts Cheat Sheet (?)",
      description: "View all hotkeys, navigation codes, and agent control shortcuts",
      icon: Keyboard,
      action: () => {
        onClose();
        setTimeout(() => onOpenShortcuts?.(), 100);
      }
    },
    {
      id: "action-theme",
      title: theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode",
      description: "Toggle app appearance between light and dark themes",
      icon: theme === "dark" ? Sun : Moon,
      action: () => {
        toggleTheme();
        showToast(`Switched to ${theme === "dark" ? "Light" : "Dark"} Mode`);
      }
    },
    {
      id: "action-export",
      title: "Export Agent Execution Telemetry (JSON)",
      description: "Download entire task history, token usage metrics, and audit logs as JSON",
      icon: Download,
      action: () => {
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(tasksList, null, 2));
        const a = document.createElement("a");
        a.href = dataStr;
        a.download = `agent-telemetry-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        showToast("Telemetry JSON exported successfully!");
      }
    },
    {
      id: "action-kill-switch",
      title: "Emergency Halt: Pause All Active Agents",
      description: "Instantly trip autonomous kill switch and freeze all running background tasks",
      icon: AlertTriangle,
      action: () => {
        setTasksList(prev => prev.map(t => t.status === "running" ? { ...t, status: "blocked", outcomeMessage: "Emergency operator kill switch activated." } : t));
        showToast("⚠️ All active agents halted via Emergency Kill Switch.");
      }
    },
    {
      id: "action-docs",
      title: "Download OpenAPI & Integration SDK",
      description: "Obtain client SDK and swagger schema to embed agent into third-party codebases",
      icon: Share2,
      action: () => {
        onNavigate("Integrations & Embed");
        onClose();
      }
    }
  ], [theme, toggleTheme, tasksList, onNavigate, onClose, onOpenShortcuts]);

  // Real-time Global Search Crawling connected agents, documentation, tasks, views, and actions
  const filteredItems = useMemo(() => {
    const q = query.toLowerCase().trim();
    const result: Array<{
      type: "agent" | "doc" | "view" | "task" | "deploy" | "action";
      id: string;
      title: string;
      subtitle: string;
      icon: any;
      badge?: string;
      badgeColor?: string;
      shortcut?: string;
      onSelect: () => void;
      rawAgent?: ConnectedAgent;
      rawDoc?: DocumentationArticle;
      rawTask?: AgentTask;
    }> = [];

    // 1. Crawl Connected Agents
    if (category === "all" || category === "agents") {
      CONNECTED_AGENTS.forEach(ag => {
        const match = !q || 
          ag.name.toLowerCase().includes(q) || 
          ag.role.toLowerCase().includes(q) || 
          ag.id.toLowerCase().includes(q) || 
          ag.skills.some(s => s.toLowerCase().includes(q)) || 
          ag.capabilities.toLowerCase().includes(q) || 
          ag.description.toLowerCase().includes(q);

        if (match) {
          result.push({
            type: "agent",
            id: ag.id,
            title: `${ag.name} (${ag.id})`,
            subtitle: `${ag.role} • Status: ${ag.status.toUpperCase()} • Mem: ${ag.memoryBufferUsage}`,
            icon: Bot,
            badge: ag.status.toUpperCase(),
            badgeColor: ag.status === "active" ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30" :
                        ag.status === "executing" ? "bg-blue-500/20 text-blue-400 border-blue-500/30 animate-pulse" :
                        "bg-zinc-800 text-zinc-400 border-zinc-700",
            rawAgent: ag,
            onSelect: () => setSelectedAgentDetail(ag)
          });
        }
      });
    }

    // 2. Crawl Documentation Articles
    if (category === "all" || category === "docs") {
      DOCUMENTATION_ARTICLES.forEach(doc => {
        const match = !q || 
          doc.title.toLowerCase().includes(q) || 
          doc.category.toLowerCase().includes(q) || 
          doc.tags.some(t => t.toLowerCase().includes(q)) || 
          doc.snippet.toLowerCase().includes(q) || 
          doc.content.toLowerCase().includes(q);

        if (match) {
          result.push({
            type: "doc",
            id: doc.id,
            title: doc.title,
            subtitle: `${doc.category} • ${doc.snippet}`,
            icon: BookOpen,
            badge: doc.readTime,
            badgeColor: "bg-purple-500/20 text-purple-300 border-purple-500/30",
            rawDoc: doc,
            onSelect: () => setSelectedDocDetail(doc)
          });
        }
      });
    }

    // 3. Views
    if (category === "all" || category === "views") {
      views.forEach(v => {
        if (!q || v.name.toLowerCase().includes(q) || v.category.toLowerCase().includes(q)) {
          result.push({
            type: "view",
            id: v.id,
            title: v.name,
            subtitle: `Navigate to ${v.category}`,
            icon: v.icon,
            shortcut: v.shortcut,
            onSelect: () => {
              onNavigate(v.id);
              onClose();
            }
          });
        }
      });
    }

    // 4. Deployments
    if (category === "all" || category === "deploy") {
      deployments.forEach(d => {
        if (!q || d.title.toLowerCase().includes(q) || d.description.toLowerCase().includes(q)) {
          result.push({
            type: "deploy",
            id: d.id,
            title: d.title,
            subtitle: d.description,
            icon: d.icon,
            badge: d.badge,
            badgeColor: d.badgeColor,
            onSelect: d.action
          });
        }
      });
    }

    // 5. Tasks Search
    if (category === "all" || category === "tasks") {
      tasksList.forEach(t => {
        const match = !q || 
          t.taskTitle.toLowerCase().includes(q) || 
          t.agentName.toLowerCase().includes(q) || 
          t.id.toLowerCase().includes(q) || 
          t.category.toLowerCase().includes(q) || 
          t.outcomeMessage.toLowerCase().includes(q);

        if (match) {
          result.push({
            type: "task",
            id: t.id,
            title: `${t.id}: ${t.taskTitle}`,
            subtitle: `Agent: ${t.agentName} | ${t.status.toUpperCase()} (${t.timestamp})`,
            icon: t.status === "completed" ? CheckCircle2 : t.status === "running" ? RefreshCw : AlertTriangle,
            badge: t.status.toUpperCase(),
            badgeColor: t.status === "completed" ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30" :
                        t.status === "running" ? "bg-blue-500/20 text-blue-400 border-blue-500/30 animate-pulse" :
                        "bg-red-500/20 text-red-400 border-red-500/30",
            rawTask: t,
            onSelect: () => setSelectedTaskDetail(t)
          });
        }
      });
    }

    // 6. Quick Actions
    if (category === "all" || category === "actions") {
      quickActions.forEach(a => {
        if (!q || a.title.toLowerCase().includes(q) || a.description.toLowerCase().includes(q)) {
          result.push({
            type: "action",
            id: a.id,
            title: a.title,
            subtitle: a.description,
            icon: a.icon,
            onSelect: a.action
          });
        }
      });
    }

    return result;
  }, [query, category, views, deployments, tasksList, quickActions, onNavigate, onClose]);

  // Key navigation handler inside modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === "Escape") {
        if (selectedTaskDetail || selectedAgentDetail || selectedDocDetail) {
          setSelectedTaskDetail(null);
          setSelectedAgentDetail(null);
          setSelectedDocDetail(null);
        } else {
          onClose();
        }
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex(prev => (prev + 1) % (filteredItems.length || 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex(prev => (prev - 1 + filteredItems.length) % (filteredItems.length || 1));
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (filteredItems[selectedIndex]) {
          filteredItems[selectedIndex].onSelect();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, selectedIndex, filteredItems, onClose, selectedTaskDetail, selectedAgentDetail, selectedDocDetail]);

  // Scroll active item into view
  useEffect(() => {
    const activeEl = listRef.current?.children[selectedIndex] as HTMLElement;
    if (activeEl) {
      activeEl.scrollIntoView({ block: "nearest" });
    }
  }, [selectedIndex]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-10 md:pt-16 px-3 sm:px-4">
        {/* Backdrop */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md cursor-pointer"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -10 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          className="relative w-full max-w-3xl bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col z-50 text-zinc-100 ring-1 ring-white/10 max-h-[85vh]"
        >
          {/* Action Toast Feedback */}
          {actionToast && (
            <div className="absolute top-2 right-2 z-50 px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold shadow-lg animate-bounce flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              {actionToast}
            </div>
          )}

          {/* Search Header Bar with Live Real-Time Crawler Badge */}
          <div className="p-3 sm:p-4 border-b border-zinc-800 space-y-2">
            <div className="flex items-center gap-3">
              <Search className="w-5 h-5 text-blue-400 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                placeholder="Crawl connected agents, documentation, tasks, and views..."
                className="flex-1 bg-transparent text-sm md:text-base outline-none text-zinc-100 placeholder:text-zinc-500 font-medium"
              />
              {query && (
                <button 
                  onClick={() => setQuery("")}
                  className="text-zinc-500 hover:text-zinc-300 p-1 rounded-md"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <kbd className="hidden sm:flex items-center gap-1 px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-[10px] font-mono text-zinc-400">
                ESC
              </kbd>
            </div>

            {/* Live Crawler Status Indicator */}
            <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 pt-1 border-t border-zinc-900">
              <div className="flex items-center gap-1.5 text-blue-400">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-ping" />
                <span>Real-Time Global Crawler: 8 Agents & 7 Docs Indexed</span>
              </div>
              <div className="flex items-center gap-3 text-zinc-500">
                <span>{filteredItems.length} matches found</span>
                <button
                  onClick={() => {
                    onClose();
                    onOpenShortcuts?.();
                  }}
                  className="text-zinc-400 hover:text-blue-400 transition-colors flex items-center gap-1"
                >
                  <Keyboard className="w-3 h-3" /> Shortcuts (?)
                </button>
              </div>
            </div>
          </div>

          {/* Category Filter Chips */}
          <div className="flex items-center gap-1.5 px-4 py-2 border-b border-zinc-800/80 bg-zinc-900/40 text-xs overflow-x-auto">
            {(["all", "agents", "docs", "views", "tasks", "deploy", "actions"] as PaletteCategory[]).map(cat => (
              <button
                key={cat}
                onClick={() => {
                  setCategory(cat);
                  setSelectedIndex(0);
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap ${
                  category === cat 
                    ? "bg-blue-600 text-white shadow-sm" 
                    : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60"
                }`}
              >
                {cat === "all" ? "All Results" :
                 cat === "agents" ? "Agents (8)" :
                 cat === "docs" ? "Docs & Guides" :
                 cat === "views" ? "Views" :
                 cat === "tasks" ? "Agent Tasks" :
                 cat === "deploy" ? "Deployments" : "Actions"}
              </button>
            ))}
          </div>

          {/* Body: Connected Agent Inspector Modal */}
          {selectedAgentDetail ? (
            <div className="p-5 space-y-4 overflow-y-auto custom-scrollbar flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 font-bold border border-blue-500/30">
                      {selectedAgentDetail.id}
                    </span>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded border uppercase ${
                      selectedAgentDetail.status === "active" ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/30" :
                      selectedAgentDetail.status === "executing" ? "bg-blue-500/20 text-blue-300 border-blue-500/30 animate-pulse" :
                      "bg-zinc-800 text-zinc-400 border-zinc-700"
                    }`}>
                      {selectedAgentDetail.status}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white mt-1">
                    {selectedAgentDetail.name}
                  </h3>
                  <p className="text-xs text-zinc-400">{selectedAgentDetail.role}</p>
                </div>
                <button
                  onClick={() => setSelectedAgentDetail(null)}
                  className="p-1 rounded-lg hover:bg-zinc-800 text-zinc-400"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                <div className="p-2.5 rounded-xl bg-zinc-900/80 border border-zinc-800">
                  <div className="text-[10px] text-zinc-500 font-mono">MEMORY BUFFER</div>
                  <div className="font-bold text-zinc-200 font-mono">{selectedAgentDetail.memoryBufferUsage}</div>
                </div>
                <div className="p-2.5 rounded-xl bg-zinc-900/80 border border-zinc-800">
                  <div className="text-[10px] text-zinc-500 font-mono">HEARTBEAT</div>
                  <div className="font-bold text-zinc-200 font-mono">{selectedAgentDetail.lastHeartbeat}</div>
                </div>
                <div className="p-2.5 rounded-xl bg-zinc-900/80 border border-zinc-800 col-span-2 sm:col-span-1">
                  <div className="text-[10px] text-zinc-500 font-mono">ACTIVE ENDPOINT</div>
                  <div className="font-bold text-zinc-200 font-mono truncate">{selectedAgentDetail.activeEndpoint}</div>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="text-[11px] font-bold text-zinc-400 uppercase font-mono">Agent Capabilities</div>
                <p className="text-xs text-zinc-300 leading-relaxed bg-zinc-900/60 p-3 rounded-xl border border-zinc-800">
                  {selectedAgentDetail.capabilities}
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="text-[11px] font-bold text-zinc-400 uppercase font-mono">Attached Skills & Protocols</div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedAgentDetail.skills.map(skill => (
                    <span key={skill} className="px-2 py-0.5 rounded-md bg-zinc-800 text-zinc-200 text-xs font-mono border border-zinc-700">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-zinc-800">
                <button
                  onClick={() => {
                    onNavigate("Skills Hub");
                    onClose();
                  }}
                  className="px-3 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-bold text-zinc-200 flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  Inspect in Skills Hub
                </button>
                <button
                  onClick={() => {
                    onNavigate("Orchestrator-Judge");
                    onClose();
                  }}
                  className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white flex items-center gap-1.5"
                >
                  <Play className="w-3.5 h-3.5" />
                  Dispatch Task to Agent
                </button>
              </div>
            </div>
          ) : selectedDocDetail ? (
            /* Body: Documentation Article Reader Modal */
            <div className="p-5 space-y-4 overflow-y-auto custom-scrollbar flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 font-bold border border-purple-500/30">
                      {selectedDocDetail.category}
                    </span>
                    <span className="text-[10px] text-zinc-400 font-mono">
                      {selectedDocDetail.readTime}
                    </span>
                  </div>
                  <h3 className="text-base md:text-lg font-black text-white mt-1">
                    {selectedDocDetail.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedDocDetail(null)}
                  className="p-1 rounded-lg hover:bg-zinc-800 text-zinc-400"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex flex-wrap gap-1">
                {selectedDocDetail.tags.map(tag => (
                  <span key={tag} className="text-[10px] px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-400 font-mono">
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Doc Markdown Content */}
              <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-zinc-300 font-mono whitespace-pre-wrap leading-relaxed overflow-x-auto max-h-[40vh] custom-scrollbar">
                {selectedDocDetail.content}
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-zinc-800">
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(selectedDocDetail.content);
                    setCopiedDoc(true);
                    setTimeout(() => setCopiedDoc(false), 2000);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-bold text-zinc-200 flex items-center gap-1.5"
                >
                  {copiedDoc ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedDoc ? "Copied Article" : "Copy Content"}</span>
                </button>

                <button
                  onClick={() => {
                    onNavigate("Info Hub");
                    onClose();
                  }}
                  className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white flex items-center gap-1.5"
                >
                  <Globe className="w-3.5 h-3.5" />
                  Open in Info Hub
                </button>
              </div>
            </div>
          ) : selectedTaskDetail ? (
            /* Body: Task Inspector Detail */
            <div className="p-5 space-y-4 overflow-y-auto custom-scrollbar flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs px-2 py-0.5 rounded bg-zinc-800 text-zinc-300 font-bold">
                      {selectedTaskDetail.id}
                    </span>
                    <span className="text-xs font-mono text-blue-400">
                      {selectedTaskDetail.agentName} ({selectedTaskDetail.agentId})
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white mt-1">
                    {selectedTaskDetail.taskTitle}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedTaskDetail(null)}
                  className="p-1 rounded-lg hover:bg-zinc-800 text-zinc-400"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                <div className="p-2.5 rounded-xl bg-zinc-900/80 border border-zinc-800">
                  <div className="text-[10px] text-zinc-500 font-mono">STATUS</div>
                  <div className="font-bold text-zinc-200 uppercase">{selectedTaskDetail.status}</div>
                </div>
                <div className="p-2.5 rounded-xl bg-zinc-900/80 border border-zinc-800">
                  <div className="text-[10px] text-zinc-500 font-mono">TIMESTAMP</div>
                  <div className="font-bold text-zinc-200 font-mono">{selectedTaskDetail.timestamp}</div>
                </div>
                <div className="p-2.5 rounded-xl bg-zinc-900/80 border border-zinc-800">
                  <div className="text-[10px] text-zinc-500 font-mono">TOKENS USED</div>
                  <div className="font-bold text-zinc-200 font-mono">{selectedTaskDetail.tokensUsed}</div>
                </div>
                <div className="p-2.5 rounded-xl bg-zinc-900/80 border border-zinc-800">
                  <div className="text-[10px] text-zinc-500 font-mono">LATENCY</div>
                  <div className="font-bold text-zinc-200 font-mono">{selectedTaskDetail.durationMs}ms</div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-1">
                <div className="text-[11px] font-bold text-zinc-400 uppercase font-mono">Outcome Telemetry</div>
                <p className="text-xs text-zinc-200">{selectedTaskDetail.outcomeMessage}</p>
              </div>

              <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1">
                <div className="text-[11px] font-bold text-zinc-400 uppercase font-mono">Payload Snippet</div>
                <pre className="text-xs font-mono text-emerald-400 overflow-x-auto whitespace-pre-wrap">
                  {selectedTaskDetail.payloadSnippet}
                </pre>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-zinc-800">
                <button
                  onClick={() => {
                    onNavigate("Task History");
                    onClose();
                  }}
                  className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white flex items-center gap-1.5"
                >
                  <Clock className="w-3.5 h-3.5" />
                  View in Full Task History
                </button>
              </div>
            </div>
          ) : (
            /* Results List */
            <div 
              ref={listRef}
              className="overflow-y-auto py-2 custom-scrollbar divide-y divide-zinc-900 flex-1"
            >
              {filteredItems.length === 0 ? (
                <div className="py-14 text-center text-zinc-500 space-y-2">
                  <Terminal className="w-8 h-8 mx-auto text-zinc-700" />
                  <p className="text-sm font-semibold">No results match "{query}"</p>
                  <p className="text-xs text-zinc-600">Try searching "orchestrator", "safeguard", "ego-lite", or "apollo"</p>
                </div>
              ) : (
                filteredItems.map((item, index) => {
                  const Icon = item.icon;
                  const isSelected = index === selectedIndex;

                  return (
                    <div
                      key={`${item.type}-${item.id}`}
                      onClick={() => item.onSelect()}
                      onMouseEnter={() => setSelectedIndex(index)}
                      className={`px-4 py-2.5 flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                        isSelected 
                          ? "bg-blue-600/20 text-white" 
                          : "hover:bg-zinc-900/60 text-zinc-300"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                          isSelected ? "bg-blue-600 text-white" : 
                          item.type === "agent" ? "bg-emerald-500/20 text-emerald-400" :
                          item.type === "doc" ? "bg-purple-500/20 text-purple-400" :
                          "bg-zinc-900 text-zinc-400"
                        }`}>
                          <Icon className="w-4 h-4" />
                        </div>

                        <div className="min-w-0">
                          <div className="text-xs md:text-sm font-bold truncate flex items-center gap-2">
                            <span>{item.title}</span>
                            {item.badge && (
                              <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded border ${item.badgeColor || "bg-zinc-800 text-zinc-400"}`}>
                                {item.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-zinc-400 truncate">
                            {item.subtitle}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {item.shortcut && (
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-400">
                            {item.shortcut}
                          </span>
                        )}
                        {isSelected && (
                          <CornerDownLeft className="w-3.5 h-3.5 text-blue-400" />
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {/* Footer Keyboard Hints */}
          <div className="px-4 py-2.5 bg-zinc-900/80 border-t border-zinc-800 flex items-center justify-between text-[11px] text-zinc-400 font-mono">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 rounded bg-zinc-800 border border-zinc-700 text-zinc-300">↑↓</kbd> navigate
              </span>
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 rounded bg-zinc-800 border border-zinc-700 text-zinc-300">↵</kbd> select
              </span>
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 rounded bg-zinc-800 border border-zinc-700 text-zinc-300">esc</kbd> close
              </span>
            </div>

            <div className="flex items-center gap-2 text-zinc-500">
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              <span>Real-Time Global Agent Crawler Active</span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
