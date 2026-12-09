import { useState } from "react";
import { motion } from "motion/react";
import { 
  ShoppingCart, 
  Search, 
  Download, 
  Check, 
  Star, 
  ExternalLink, 
  Globe, 
  FileCode2, 
  Database, 
  ShieldCheck, 
  Cpu, 
  Zap, 
  CheckCircle2,
  Package
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "./ui/Card";
import { Button } from "./ui/Button";
import { Badge } from "./ui/Badge";

export default function Marketplace() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [installedItems, setInstalledItems] = useState<string[]>([
    "citrolabs/ego-lite",
    "morluto/rea",
    "public-apis/public-apis"
  ]);

  const items = [
    {
      id: "citrolabs/ego-lite",
      name: "Ego-Lite Browser Automation",
      author: "Citro Labs",
      category: "Browser & Automation",
      installs: "14.2k",
      rating: 4.9,
      desc: "Open-source agent browser enabling one-pass web automation inside isolated spaces while inheriting user cookies and sessions.",
      repo: "github.com/citrolabs/ego-lite",
      tags: ["Agent Browser", "Zero Re-Auth", "One-Pass JS"]
    },
    {
      id: "morluto/rea",
      name: "REA (Reverse Engineer Anything)",
      author: "morluto",
      category: "Analysis & Schemas",
      installs: "9.8k",
      rating: 4.8,
      desc: "MCP server and toolkit for AI coding agents to decompile software artifacts, inspect ASTs, and extract verified TypeScript contracts.",
      repo: "github.com/morluto/rea",
      tags: ["MCP Server", "AST Decompiler", "Contract Extractor"]
    },
    {
      id: "public-apis/public-apis",
      name: "Public APIs Catalog Connector",
      author: "public-apis community",
      category: "Data & APIs",
      installs: "88.4k",
      rating: 5.0,
      desc: "Instant access to hundreds of verified free public APIs for finance, weather, company firmographics, and data enrichment.",
      repo: "github.com/public-apis/public-apis",
      tags: ["Free APIs", "Firmographics", "Finance Data"]
    },
    {
      id: "salesforce-closer",
      name: "Salesforce CRM Auto-Sync Agent",
      author: "TrueElitze Engineering",
      category: "CRM & Sales",
      installs: "3.2k",
      rating: 4.7,
      desc: "Real-time bidirectional sync of leads, pipeline stages, activity notes, and deal probabilities into Salesforce Enterprise.",
      repo: "github.com/elitze/salesforce-agent",
      tags: ["Salesforce", "Bidirectional", "Deal Sync"]
    },
    {
      id: "stripe-reconcile",
      name: "Stripe Invoice & MRR Reconciler",
      author: "TrueElitze Engineering",
      category: "Finance",
      installs: "2.1k",
      rating: 4.9,
      desc: "Autonomous invoice matching, failed payment recovery dunning sequences, and Stripe subscription webhook listener.",
      repo: "github.com/elitze/stripe-reconcile",
      tags: ["Billing", "Stripe Webhooks", "Dunning"]
    },
    {
      id: "mitre-sentinel",
      name: "MITRE ATT&CK Defense Sentinel",
      author: "Sovereign SecOps",
      category: "Security",
      installs: "5.4k",
      rating: 4.9,
      desc: "Translates threat intelligence into real-time SIEM rules (Splunk SPL & Sentinel KQL) to block agent exfiltration attempts.",
      repo: "github.com/elitze/sentinel-mitre",
      tags: ["SecOps", "SIEM Rules", "Zero-Trust"]
    }
  ];

  const toggleInstall = (id: string) => {
    if (installedItems.includes(id)) {
      setInstalledItems(installedItems.filter(x => x !== id));
    } else {
      setInstalledItems([...installedItems, id]);
    }
  };

  const filtered = items.filter(item => {
    const matchCat = category === "All" || item.category === category;
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase()) || 
                        item.desc.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="space-y-8 pb-12 max-w-7xl mx-auto">
      {/* Banner */}
      <div className="relative rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-6 md:p-8 overflow-hidden shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-pink-500 border-pink-500/30">AGENT MARKETPLACE</Badge>
              <Badge variant="success">{installedItems.length} Installed in Mesh</Badge>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              Agent Skills & Connectors Directory
            </h1>
            <p className="text-sm md:text-base text-zinc-600 dark:text-zinc-400">
              Extend your sovereign runtime with one-click capabilities: browser automation, 
              reverse engineering MCP servers, public API directories, and enterprise CRM connectors.
            </p>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
          <input 
            type="text" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search skills, packages, and agents..."
            className="w-full pl-9 pr-4 py-2 text-sm rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
          {["All", "Browser & Automation", "Analysis & Schemas", "Data & APIs", "CRM & Sales", "Finance", "Security"].map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors whitespace-nowrap ${
                category === cat 
                  ? "bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900" 
                  : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(item => {
          const isInstalled = installedItems.includes(item.id);
          return (
            <Card key={item.id} className="flex flex-col justify-between hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="text-zinc-500">{item.category}</Badge>
                  <div className="flex items-center gap-1 text-amber-500 text-xs font-semibold">
                    <Star className="w-3.5 h-3.5 fill-amber-500" />
                    <span>{item.rating}</span>
                    <span className="text-zinc-400 font-normal">({item.installs})</span>
                  </div>
                </div>
                <CardTitle className="text-base mt-2">{item.name}</CardTitle>
                <div className="text-xs text-zinc-500">by {item.author}</div>
                <CardDescription className="text-xs mt-2 leading-relaxed">
                  {item.desc}
                </CardDescription>
              </CardHeader>

              <CardContent className="pt-0 space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {item.tags.map(t => (
                    <span key={t} className="text-[10px] px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-400">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="text-[11px] font-mono text-blue-500 truncate">
                  {item.repo}
                </div>
              </CardContent>

              <CardFooter className="border-t border-zinc-100 dark:border-zinc-800/80 pt-3 flex justify-between items-center">
                <Button 
                  onClick={() => toggleInstall(item.id)}
                  variant={isInstalled ? "outline" : "default"}
                  size="sm"
                  className={`text-xs gap-1.5 ${!isInstalled ? "bg-blue-600 hover:bg-blue-500 text-white" : ""}`}
                >
                  {isInstalled ? <CheckCircle2 className="w-3.5 h-3.5 text-green-500" /> : <Download className="w-3.5 h-3.5" />}
                  {isInstalled ? "Installed in Mesh" : "Install Skill"}
                </Button>
                <span className="text-[11px] text-zinc-400 font-mono">v2.4.0</span>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
