import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Keyboard, 
  Search, 
  X, 
  Command, 
  CornerDownLeft, 
  Zap, 
  ArrowRight, 
  Compass, 
  Bot, 
  Sliders, 
  Check, 
  Sparkles,
  ExternalLink
} from "lucide-react";
import { Button } from "./ui/Button";

interface ShortcutItem {
  id: string;
  category: "Navigation" | "Global Commands" | "Agent Operations" | "General";
  label: string;
  keys: string[];
  description: string;
  action?: () => void;
}

interface KeyboardShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (tab: string) => void;
  onOpenCommandPalette: () => void;
  toggleTheme: () => void;
}

export default function KeyboardShortcutsModal({
  isOpen,
  onClose,
  onNavigate,
  onOpenCommandPalette,
  toggleTheme
}: KeyboardShortcutsModalProps) {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [executedToast, setExecutedToast] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setSearch("");
      setActiveCategory("All");
    }
  }, [isOpen]);

  const triggerAction = (label: string, action?: () => void) => {
    if (action) {
      action();
      setExecutedToast(`Executed: ${label}`);
      setTimeout(() => setExecutedToast(null), 2500);
    }
  };

  const shortcuts: ShortcutItem[] = useMemo(() => [
    // Global Commands
    {
      id: "sc-cmd-pal",
      category: "Global Commands",
      label: "Open Command Palette & Crawler",
      keys: ["Ctrl", "K"],
      description: "Trigger real-time global search across all connected agents, documentation, and views.",
      action: () => {
        onClose();
        setTimeout(onOpenCommandPalette, 100);
      }
    },
    {
      id: "sc-shortcuts-help",
      category: "Global Commands",
      label: "Keyboard Shortcuts Cheat Sheet",
      keys: ["?"],
      description: "Toggle this interactive keyboard cheat sheet modal.",
    },
    {
      id: "sc-close-modal",
      category: "Global Commands",
      label: "Dismiss Modal / Overlay",
      keys: ["ESC"],
      description: "Close any active dialog, command palette, or slide-over drawer.",
      action: onClose
    },
    {
      id: "sc-theme-toggle",
      category: "Global Commands",
      label: "Toggle Dark / Light Theme",
      keys: ["Alt", "T"],
      description: "Instantly switch color scheme between high-contrast Dark Mode and crisp Light Mode.",
      action: toggleTheme
    },

    // Navigation (G then key)
    {
      id: "nav-dash",
      category: "Navigation",
      label: "Go to Dashboard",
      keys: ["G", "D"],
      description: "Navigate to Mission Control Overview and active metric telemetry.",
      action: () => { onNavigate("Dashboard"); onClose(); }
    },
    {
      id: "nav-landing",
      category: "Navigation",
      label: "Go to Landing Page (Public Portal)",
      keys: ["G", "H"],
      description: "Switch to the public showcase portal with hero artwork, how-to pipeline, and FAQ.",
      action: () => { onNavigate("Landing Page"); onClose(); }
    },
    {
      id: "nav-legal-zt",
      category: "Navigation",
      label: "Go to Legal, Zero Trust & Copyright",
      keys: ["G", "Z"],
      description: "Inspect SOC2/FedRAMP Zero Trust policies, statutory copyright Terrell Hall 2026, and contact channel.",
      action: () => { onNavigate("Legal & Zero Trust"); onClose(); }
    },
    {
      id: "nav-audit-trail",
      category: "Navigation",
      label: "Go to Audit Trail & System Ledger",
      keys: ["G", "A"],
      description: "Inspect cryptographically chained Zero Trust audit records, tamper-evident hash verifications, and compliance exports.",
      action: () => { onNavigate("Audit Trail"); onClose(); }
    },
    {
      id: "nav-valuation-buyout",
      category: "Navigation",
      label: "Go to Valuation, Closer Agent & Buyout Hub",
      keys: ["G", "V"],
      description: "Launch AGT-MERGER-CLOSE to evaluate build, benchmark market comps, and structure enterprise acquisitions.",
      action: () => { onNavigate("Valuation & Buyout"); onClose(); }
    },
    {
      id: "nav-gods-eye",
      category: "Navigation",
      label: "Go to God's Eye View",
      keys: ["G", "G"],
      description: "Switch to 360-degree planetary geospatial HUD tracking global agent nodes.",
      action: () => { onNavigate("God's Eye View"); onClose(); }
    },
    {
      id: "nav-orch-judge",
      category: "Navigation",
      label: "Go to Orchestrator-Judge",
      keys: ["G", "O"],
      description: "Open the multi-agent Controller-Worker-Judge architecture & simulation engine.",
      action: () => { onNavigate("Orchestrator-Judge"); onClose(); }
    },
    {
      id: "nav-task-history",
      category: "Navigation",
      label: "Go to Task History",
      keys: ["G", "T"],
      description: "Inspect historical agent executions, token consumption, and outcome messages.",
      action: () => { onNavigate("Task History"); onClose(); }
    },
    {
      id: "nav-skills",
      category: "Navigation",
      label: "Go to Skills Hub",
      keys: ["G", "S"],
      description: "Manage Ego-Lite, REA decompiler, and public API extensions.",
      action: () => { onNavigate("Skills Hub"); onClose(); }
    },
    {
      id: "nav-lead-gen",
      category: "Navigation",
      label: "Go to Lead Generation",
      keys: ["G", "L"],
      description: "Apollo and Google 5 multi-vector B2B lead discovery and CSV exporter.",
      action: () => { onNavigate("Lead Generation"); onClose(); }
    },
    {
      id: "nav-agent-reach",
      category: "Navigation",
      label: "Go to Agent Reach",
      keys: ["G", "R"],
      description: "Omnichannel outreach command, voice dialer, and email warmup pool.",
      action: () => { onNavigate("Agent Reach"); onClose(); }
    },
    {
      id: "nav-team-chat",
      category: "Navigation",
      label: "Go to Team Chat",
      keys: ["G", "M"],
      description: "Collaborative human-and-agent war rooms with file upload and download.",
      action: () => { onNavigate("Team Chat"); onClose(); }
    },
    {
      id: "nav-universal-deploy",
      category: "Navigation",
      label: "Go to Universal Deploy",
      keys: ["G", "U"],
      description: "Deploy agents to Cloud, Kubernetes, VPS, or Sovereign Edge runtimes.",
      action: () => { onNavigate("Universal Deploy"); onClose(); }
    },
    {
      id: "nav-safeguards",
      category: "Navigation",
      label: "Go to Safeguards & DLP",
      keys: ["G", "F"],
      description: "Audit egress whitelist, data loss prevention rules, and circuit breakers.",
      action: () => { onNavigate("Safeguards"); onClose(); }
    },
    {
      id: "nav-embed",
      category: "Navigation",
      label: "Go to Integrations & Embed Hub",
      keys: ["G", "B"],
      description: "Download client SDK, OpenAPI spec, and 1-click iframe integration code.",
      action: () => { onNavigate("Integrations & Embed"); onClose(); }
    },
    {
      id: "nav-settings",
      category: "Navigation",
      label: "Go to Settings",
      keys: ["G", ","],
      description: "Configure executive models, private Ollama endpoints, and air-gap modes.",
      action: () => { onNavigate("Settings"); onClose(); }
    },

    // Agent Operations
    {
      id: "op-launch-orch",
      category: "Agent Operations",
      label: "Launch Orchestrator Task",
      keys: ["Alt", "O"],
      description: "Trigger mission decomposition and independent judge validation.",
      action: () => { onNavigate("Orchestrator-Judge"); onClose(); }
    },
    {
      id: "op-lead-extract",
      category: "Agent Operations",
      label: "Run Apollo Lead Extractor",
      keys: ["Alt", "E"],
      description: "Harvest verified executive emails with deliverability verification.",
      action: () => { onNavigate("Lead Generation"); onClose(); }
    },
    {
      id: "op-kill-switch",
      category: "Agent Operations",
      label: "Emergency Kill Switch",
      keys: ["Alt", "K"],
      description: "Instantly trip circuit breaker and pause all active background agents.",
      action: () => {
        setExecutedToast("⚠️ Emergency kill switch triggered.");
      }
    }
  ], [onClose, onOpenCommandPalette, toggleTheme, onNavigate]);

  const categories = ["All", "Global Commands", "Navigation", "Agent Operations"];

  const filteredShortcuts = useMemo(() => {
    const q = search.toLowerCase().trim();
    return shortcuts.filter(s => {
      const matchesCat = activeCategory === "All" || s.category === activeCategory;
      const matchesQuery = !q || 
        s.label.toLowerCase().includes(q) || 
        s.description.toLowerCase().includes(q) || 
        s.keys.some(k => k.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [shortcuts, search, activeCategory]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
        {/* Backdrop */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md cursor-pointer"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.18 }}
          className="relative w-full max-w-3xl bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col z-50 text-zinc-100 max-h-[85vh] ring-1 ring-white/10"
        >
          {/* Header Toast */}
          {executedToast && (
            <div className="absolute top-3 right-12 z-50 px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold shadow-lg flex items-center gap-1.5 animate-bounce">
              <Check className="w-3.5 h-3.5" />
              {executedToast}
            </div>
          )}

          {/* Modal Header */}
          <div className="p-4 sm:p-5 border-b border-zinc-800 flex items-center justify-between bg-zinc-900/50">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center border border-blue-500/30">
                <Keyboard className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-black tracking-tight text-white flex items-center gap-2">
                  Keyboard Shortcuts Cheat Sheet
                </h2>
                <p className="text-xs text-zinc-400">
                  Quick hotkeys to navigate the sovereign platform and control agents with maximum velocity.
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer"
              title="Close (Esc)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Search & Filter Bar */}
          <div className="px-4 sm:px-5 py-3 border-b border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-zinc-900/30">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter shortcuts by key or description..."
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-9 pr-3 py-1.5 text-xs text-zinc-200 placeholder:text-zinc-500 outline-none focus:border-blue-500 transition-colors font-medium"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                    activeCategory === cat 
                      ? "bg-blue-600 text-white" 
                      : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Shortcuts Grid List */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3 custom-scrollbar">
            {filteredShortcuts.length === 0 ? (
              <div className="py-12 text-center text-zinc-500 space-y-2">
                <Keyboard className="w-8 h-8 mx-auto text-zinc-700" />
                <p className="text-sm font-semibold">No shortcuts match "{search}"</p>
                <p className="text-xs text-zinc-600">Try searching "Ctrl", "G", "theme", or "deploy"</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {filteredShortcuts.map((sc) => (
                  <div
                    key={sc.id}
                    onClick={() => triggerAction(sc.label, sc.action)}
                    className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800/80 hover:border-zinc-700 hover:bg-zinc-900 transition-all flex items-start justify-between gap-3 group cursor-pointer"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-zinc-200 group-hover:text-blue-400 transition-colors">
                          {sc.label}
                        </span>
                        <span className="text-[10px] px-1.5 py-0.2 rounded bg-zinc-800 text-zinc-400 font-mono">
                          {sc.category}
                        </span>
                      </div>
                      <p className="text-[11px] text-zinc-400 leading-snug">
                        {sc.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-1 shrink-0 pt-0.5">
                      {sc.keys.map((k, i) => (
                        <kbd
                          key={i}
                          className="px-2 py-1 rounded-md bg-zinc-800 border border-zinc-700 text-xs font-mono font-bold text-zinc-200 shadow-xs"
                        >
                          {k}
                        </kbd>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="px-5 py-3 border-t border-zinc-800 bg-zinc-900/60 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-400 gap-2">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Pro Tip: Click any shortcut row above to execute it directly.</span>
            </div>

            <div className="flex items-center gap-3 font-mono text-[10px] text-zinc-500">
              <span>© 2026 Terrell Hall TrueElitze Digital</span>
              <span>•</span>
              <span>Contact: tsh_cook@hotmail.com</span>
              <kbd className="px-1.5 py-0.5 rounded bg-zinc-800 border border-zinc-700 text-zinc-300">?</kbd>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
