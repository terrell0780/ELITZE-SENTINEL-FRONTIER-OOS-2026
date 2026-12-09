// src/components/Sidebar.tsx
// Sovereign Operating System Sidebar with Qualified Learning Recursive Agents & Bioscience Suite

import { 
  Rocket, 
  LayoutDashboard, 
  Cpu, 
  Database, 
  Microscope, 
  BookOpen, 
  Cloud, 
  Globe, 
  Settings, 
  ShieldCheck, 
  Send, 
  User, 
  Layers, 
  Sparkles, 
  Terminal, 
  Activity, 
  Clock, 
  Crosshair, 
  Radio, 
  MessageSquare, 
  Share2, 
  GitMerge, 
  Home, 
  Lock, 
  Target, 
  Dna, 
  FlaskConical,
  DollarSign
} from "lucide-react";
import ResourceUtilizationPanel from "./ResourceUtilizationPanel";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const navGroups = [
  {
    title: "Mission Control",
    items: [
      { name: "Dashboard", icon: LayoutDashboard },
      { name: "God's Eye View", icon: Crosshair },
      { name: "Orchestrator-Judge", icon: GitMerge },
      { name: "Task History", icon: Clock },
      { name: "Skills Hub", icon: Sparkles },
      { name: "Universal Deploy", icon: Cloud },
      { name: "Safeguards", icon: ShieldCheck },
      { name: "Agent Chat", icon: Cpu },
    ]
  },
  {
    title: "Bioscience & Research Suite",
    items: [
      { name: "Bioscience Workbench", icon: Microscope, badge: "CORE" },
      { name: "3D Molecular Studio", icon: Layers, badge: "3DMOL" },
      { name: "Molecular Dynamics Lab", icon: Activity, badge: "SIM" },
      { name: "Cheminformatics & Drugs", icon: FlaskConical, badge: "PUBCHEM" },
      { name: "Genomics & Variants", icon: Dna, badge: "CLINVAR" },
      { name: "Biological Databases", icon: Database, badge: "REACTOME" },
    ]
  },
  {
    title: "Commercialization & Intelligence",
    items: [
      { name: "Commercialization Hub", icon: DollarSign, badge: "M&A" },
      { name: "Lead Generation", icon: Target, badge: "LIVE" },
      { name: "Agent Reach", icon: Radio },
      { name: "Integrations & Embed", icon: Share2 },
    ]
  },
  {
    title: "System & Sovereign",
    items: [
      { name: "Landing Page", icon: Home, badge: "PORTAL" },
      { name: "Security & Legal Compliance", icon: Lock },
      { name: "Audit Trail", icon: ShieldCheck, badge: "LOGS" },
      { name: "Info Hub", icon: Globe },
      { name: "Settings", icon: Settings },
      { name: "Profile", icon: User },
      { name: "Upgrade", icon: Rocket },
    ]
  }
];

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  return (
    <div className="h-full w-64 bg-white dark:bg-zinc-950 border-r border-zinc-200 dark:border-zinc-800 flex flex-col transition-colors">
      {/* Brand Header */}
      <div className="h-16 flex items-center px-6 border-b border-zinc-200 dark:border-zinc-800 shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-cyan-500 flex items-center justify-center text-white shadow-sm font-mono font-black text-xs">
            ES
          </div>
          <div>
            <span className="font-extrabold text-base tracking-tight text-zinc-900 dark:text-zinc-50 block leading-tight">
              ELITZE SENTINEL
            </span>
            <span className="text-[10px] font-mono text-zinc-400 block leading-none">
              FRONTIER OOS 2026
            </span>
          </div>
        </div>
      </div>
      
      {/* Navigation Group Items */}
      <div className="flex-1 overflow-y-auto py-4 px-3 space-y-6 custom-scrollbar">
        {navGroups.map((group) => (
          <div key={group.title}>
            <h3 className="px-3 text-[11px] font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider mb-2 font-mono">
              {group.title}
            </h3>
            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.name || 
                  (item.name === "Lead Generation" && activeTab === "Real-Time Leads") ||
                  (item.name === "Bioscience Workbench" && activeTab === "Bioscience");

                return (
                  <button
                    key={item.name}
                    onClick={() => setActiveTab(item.name)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-mono font-medium transition-all ${
                      isActive 
                        ? "bg-blue-600 text-white font-bold shadow-sm shadow-blue-600/20" 
                        : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-zinc-50"
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? "text-white" : "text-zinc-400 dark:text-zinc-500"}`} />
                    <span className="truncate">{item.name}</span>

                    {/* Dynamic Badges */}
                    {"badge" in item && (
                      <span className={`ml-auto text-[9px] font-mono font-bold px-1.5 py-0.2 rounded ${
                        isActive 
                          ? "bg-white/20 text-white" 
                          : item.badge === "LIVE" 
                            ? "bg-cyan-500/10 text-cyan-500 border border-cyan-500/20" 
                            : item.badge === "CORE"
                              ? "bg-purple-500/10 text-purple-400 border border-purple-500/20"
                              : "bg-blue-500/10 text-blue-500"
                      }`}>
                        {item.badge}
                      </span>
                    )}

                    {item.name === "Skills Hub" && (
                      <span className="ml-auto text-[9px] bg-blue-500/10 text-blue-500 font-mono px-1.5 py-0.5 rounded">NEW</span>
                    )}
                    {item.name === "Task History" && (
                      <span className="ml-auto flex items-center gap-1 text-[9px] bg-emerald-500/10 text-emerald-400 font-mono px-1.5 py-0.5 rounded border border-emerald-500/20">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                        LIVE
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Sidebar Persistent Resource Utilization Widget */}
      <div className="shrink-0 border-t border-zinc-200 dark:border-zinc-800">
        <ResourceUtilizationPanel mode="sidebar" />
      </div>

      {/* Footer Info with Recursive Agent Status */}
      <div className="p-3 border-t border-zinc-200 dark:border-zinc-800 shrink-0 text-xs text-zinc-500 space-y-1">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] text-zinc-400">v4.8 FRONTIER</span>
          <span className="text-cyan-500 flex items-center gap-1 text-[10px] font-mono font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
            9 Recursive Agents Active
          </span>
        </div>
        <div className="text-[10px] text-zinc-500 font-mono truncate">
          TrueElitze Digital Sovereign Engine
        </div>
        <div className="text-[9px] text-zinc-400 font-mono truncate" title="Sole Official Contact: tsh_cook@hotmail.com | e-Transfer: terrell0780@gmail.com">
          tsh_cook@hotmail.com
        </div>
      </div>
    </div>
  );
}
