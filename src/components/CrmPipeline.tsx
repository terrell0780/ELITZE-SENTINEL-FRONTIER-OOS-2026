import React, { useState } from "react";
import { motion } from "motion/react";
import { 
  ShoppingCart, 
  DollarSign, 
  Plus, 
  User, 
  Building, 
  Calendar, 
  Clock, 
  ArrowRight, 
  CheckCircle2, 
  MoreVertical, 
  Search,
  Filter,
  Sparkles,
  TrendingUp
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "./ui/Card";
import { Button } from "./ui/Button";
import { Badge } from "./ui/Badge";

interface Deal {
  id: string;
  title: string;
  company: string;
  contact: string;
  value: number;
  stage: "leads" | "contacted" | "meeting" | "proposal" | "negotiation" | "won";
  winProbability: number;
  daysInStage: number;
}

export default function CrmPipeline() {
  const [deals, setDeals] = useState<Deal[]>([
    { id: "deal-1", title: "Enterprise AI Air-Gap Mesh", company: "Aegis Financial", contact: "Marcus Vance (CIO)", value: 140000, stage: "leads", winProbability: 35, daysInStage: 3 },
    { id: "deal-2", title: "Autonomous Browser Worker Pilot", company: "Stripe Vendor Partner", contact: "Elena Rostova (VP Eng)", value: 65000, stage: "contacted", winProbability: 50, daysInStage: 2 },
    { id: "deal-3", title: "REA Schema Decompilation License", company: "CyberShield Labs", contact: "Devon Kelly (Director)", value: 48000, stage: "meeting", winProbability: 65, daysInStage: 5 },
    { id: "deal-4", title: "Full Sovereign Agent Mesh v4", company: "TrueScale Cloud", contact: "Sarah Jenkins (Head of AI)", value: 220000, stage: "proposal", winProbability: 80, daysInStage: 1 },
    { id: "deal-5", title: "High-Volume Lead Auto-Closer", company: "FinPeak Capital", contact: "Tyler Brooks (CRO)", value: 95000, stage: "negotiation", winProbability: 90, daysInStage: 4 },
    { id: "deal-6", title: "Executive Brain Node Deployment", company: "Apex Digital Media", contact: "Rachel Zane (COO)", value: 180000, stage: "won", winProbability: 100, daysInStage: 0 },
  ]);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newDealTitle, setNewDealTitle] = useState("");
  const [newDealCompany, setNewDealCompany] = useState("");
  const [newDealValue, setNewDealValue] = useState("50000");

  const stages: { id: Deal["stage"]; label: string; color: string }[] = [
    { id: "leads", label: "New Leads", color: "border-blue-500/40 text-blue-500" },
    { id: "contacted", label: "Outreach Contacted", color: "border-purple-500/40 text-purple-500" },
    { id: "meeting", label: "Executive Meeting", color: "border-amber-500/40 text-amber-500" },
    { id: "proposal", label: "Proposal Sent", color: "border-indigo-500/40 text-indigo-500" },
    { id: "negotiation", label: "Closing / Negotiation", color: "border-pink-500/40 text-pink-500" },
    { id: "won", label: "Closed Won", color: "border-emerald-500/40 text-emerald-500" },
  ];

  const moveDeal = (dealId: string, direction: "next" | "prev") => {
    const stageOrder: Deal["stage"][] = ["leads", "contacted", "meeting", "proposal", "negotiation", "won"];
    setDeals(prev => prev.map(deal => {
      if (deal.id !== dealId) return deal;
      const currentIndex = stageOrder.indexOf(deal.stage);
      const nextIndex = direction === "next" 
        ? Math.min(currentIndex + 1, stageOrder.length - 1)
        : Math.max(currentIndex - 1, 0);
      return { ...deal, stage: stageOrder[nextIndex] };
    }));
  };

  const handleAddDeal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDealCompany) return;
    const newDeal: Deal = {
      id: `deal-${Date.now()}`,
      title: newDealTitle || `${newDealCompany} Solution Deployment`,
      company: newDealCompany,
      contact: "New Inbound Contact",
      value: Number(newDealValue) || 50000,
      stage: "leads",
      winProbability: 40,
      daysInStage: 0
    };
    setDeals([newDeal, ...deals]);
    setIsAddModalOpen(false);
    setNewDealTitle("");
    setNewDealCompany("");
  };

  const totalPipeline = deals.reduce((acc, d) => acc + d.value, 0);
  const weightedPipeline = deals.reduce((acc, d) => acc + (d.value * (d.winProbability / 100)), 0);

  return (
    <div className="space-y-8 pb-12 max-w-7xl mx-auto">
      {/* Top Banner */}
      <div className="relative rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-6 md:p-8 overflow-hidden shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-emerald-500 border-emerald-500/30">DEAL PIPELINE</Badge>
              <Badge variant="success">Total Value: ${(totalPipeline / 1000).toFixed(0)}k ARR</Badge>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              Enterprise Sales Pipeline
            </h1>
            <p className="text-sm md:text-base text-zinc-600 dark:text-zinc-400">
              Interactive Kanban board managing sovereign deals from initial AI lead identification to signed contracts.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Button 
              onClick={() => setIsAddModalOpen(true)}
              className="bg-blue-600 hover:bg-blue-500 text-white gap-2"
            >
              <Plus className="w-4 h-4" /> Add New Opportunity
            </Button>
          </div>
        </div>

        {/* Metrics Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-zinc-200 dark:border-zinc-800 text-xs">
          <div>
            <span className="text-zinc-500">Total Active Deals:</span>
            <div className="text-lg font-bold text-zinc-900 dark:text-zinc-100">{deals.length} Opportunities</div>
          </div>
          <div>
            <span className="text-zinc-500">Gross Pipeline Value:</span>
            <div className="text-lg font-bold text-emerald-500">${totalPipeline.toLocaleString()}</div>
          </div>
          <div>
            <span className="text-zinc-500">Weighted Forecast:</span>
            <div className="text-lg font-bold text-blue-500">${Math.round(weightedPipeline).toLocaleString()}</div>
          </div>
          <div>
            <span className="text-zinc-500">Avg Win Probability:</span>
            <div className="text-lg font-bold text-purple-500">{Math.round(deals.reduce((a, b) => a + b.winProbability, 0) / deals.length)}%</div>
          </div>
        </div>
      </div>

      {/* Kanban Board Container */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 overflow-x-auto pb-4">
        {stages.map(stage => {
          const stageDeals = deals.filter(d => d.stage === stage.id);
          const stageTotal = stageDeals.reduce((acc, d) => acc + d.value, 0);

          return (
            <div key={stage.id} className="flex flex-col bg-zinc-50 dark:bg-zinc-900/40 rounded-xl border border-zinc-200 dark:border-zinc-800 p-3 min-w-[240px]">
              {/* Stage Header */}
              <div className="flex items-center justify-between pb-3 border-b border-zinc-200 dark:border-zinc-800 mb-3">
                <div className="flex items-center gap-1.5">
                  <div className={`w-2 h-2 rounded-full ${stage.color.split(" ")[1]}`}></div>
                  <span className="font-bold text-xs text-zinc-900 dark:text-zinc-100">{stage.label}</span>
                </div>
                <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400">
                  {stageDeals.length}
                </span>
              </div>

              <div className="text-[11px] text-zinc-500 mb-2 font-mono">
                ${(stageTotal / 1000).toFixed(0)}k total
              </div>

              {/* Deal Cards */}
              <div className="space-y-3 flex-1 overflow-y-auto max-h-[520px] custom-scrollbar pr-0.5">
                {stageDeals.map(deal => (
                  <Card key={deal.id} className="p-3 shadow-sm hover:shadow-md transition-shadow border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-1">
                        <span className="font-bold text-xs text-zinc-900 dark:text-zinc-100 leading-snug">{deal.title}</span>
                      </div>

                      <div className="text-[11px] text-zinc-500 flex items-center gap-1">
                        <Building className="w-3 h-3 text-zinc-400" />
                        <span>{deal.company}</span>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-zinc-100 dark:border-zinc-800/80 text-xs">
                        <span className="font-bold text-emerald-600 dark:text-emerald-400 font-mono">${deal.value.toLocaleString()}</span>
                        <span className="text-[10px] text-zinc-400 font-mono">{deal.winProbability}% win</span>
                      </div>

                      {/* Move Controls */}
                      <div className="flex items-center justify-between pt-1 text-[11px]">
                        {deal.stage !== "leads" && (
                          <button 
                            onClick={() => moveDeal(deal.id, "prev")}
                            className="text-zinc-400 hover:text-zinc-200"
                          >
                            ← Back
                          </button>
                        )}
                        <div className="flex-1"></div>
                        {deal.stage !== "won" && (
                          <button 
                            onClick={() => moveDeal(deal.id, "next")}
                            className="text-blue-500 hover:underline font-semibold"
                          >
                            Advance →
                          </button>
                        )}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Deal Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl max-w-md w-full p-6 shadow-2xl">
            <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 mb-1">Create Sales Opportunity</h2>
            <p className="text-xs text-zinc-500 mb-4">Add a new deal to be managed by autonomous sales agents.</p>

            <form onSubmit={handleAddDeal} className="space-y-4 text-xs">
              <div>
                <label className="text-zinc-500 block mb-1 font-semibold uppercase">Company Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Acme Cloud Corp"
                  value={newDealCompany}
                  onChange={(e) => setNewDealCompany(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 text-sm"
                />
              </div>

              <div>
                <label className="text-zinc-500 block mb-1 font-semibold uppercase">Opportunity Scope</label>
                <input 
                  type="text" 
                  placeholder="e.g. Sovereign Agent Mesh Setup"
                  value={newDealTitle}
                  onChange={(e) => setNewDealTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 text-sm"
                />
              </div>

              <div>
                <label className="text-zinc-500 block mb-1 font-semibold uppercase">Annual Deal Value (USD)</label>
                <input 
                  type="number" 
                  value={newDealValue}
                  onChange={(e) => setNewDealValue(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 text-sm"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="ghost" onClick={() => setIsAddModalOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" className="bg-blue-600 hover:bg-blue-500 text-white">
                  Add Opportunity
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
