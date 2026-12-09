import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Book, 
  HelpCircle, 
  FileText, 
  ChevronRight, 
  Search, 
  Terminal, 
  ShieldCheck, 
  Cpu, 
  Zap,
  ExternalLink,
  Globe
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/Card";
import { Button } from "./ui/Button";
import { Badge } from "./ui/Badge";
import { cn } from "@/src/lib/utils";

type Section = "Docs" | "FAQ" | "Blog";

export default function InfoHub() {
  const [activeSection, setActiveSection] = useState<Section>("Docs");
  const [searchQuery, setSearchQuery] = useState("");

  const sections = [
    { id: "Docs", label: "Documentation", icon: Book },
    { id: "FAQ", label: "F.A.Q", icon: HelpCircle },
    { id: "Blog", label: "Brain Feed", icon: FileText },
  ];

  const docCategories = [
    {
      title: "Agent Skills & Automation",
      items: [
        { name: "Ego-Lite Agent Browser (citrolabs/ego-lite)", icon: Globe, desc: "Automate web tasks inside isolated spaces while inheriting active cookies & sessions." },
        { name: "REA - Reverse Engineer Anything (morluto/rea)", icon: Terminal, desc: "Decompile client bundles, extract TypeScript schema contracts, and trace APIs." },
        { name: "Public-APIs Catalog (public-apis)", icon: Zap, desc: "Query hundreds of free verified APIs for firmographics, exchange rates, and market data." },
      ]
    },
    {
      title: "System Core & Governance",
      items: [
        { name: "Executive Brain Architecture", icon: Cpu, desc: "Understanding the FastAPI orchestration layer and mission planning." },
        { name: "Safeguards & Circuit Breakers", icon: ShieldCheck, desc: "Autonomous loop limits, budget ceilings ($50/day), and zero-trust egress firewalls." },
        { name: "Universal Deployment", icon: ExternalLink, desc: "Docker, Kubernetes, GCP Cloud Run, and air-gapped on-premise daemon setup." },
      ]
    }
  ];

  const faqs = [
    { q: "What is Ego-Lite and how does it benefit sales agents?", a: "Ego-Lite (citrolabs/ego-lite) is an open-source browser for AI agents. It operates in isolated 'Spaces' while inheriting your logged-in cookies and sessions (e.g. LinkedIn, CRM) without needing re-authentication, executing one-pass JavaScript snippets without UI blocking." },
    { q: "What is REA (Reverse Engineer Anything)?", a: "REA (morluto/rea) is an MCP server that lets AI agents decompile and inspect software artifacts (Webpack JS, Electron ASAR, GraphQL, ELF). It reconstructs exact TypeScript schemas and API contracts locally without sending source code to third parties." },
    { q: "How do Public-APIs work with Sentinel agents?", a: "Our agents can query open public APIs directly for corporate firmographics, live foreign exchange conversions, weather forecasts, and company registries with zero credential friction." },
    { q: "How do Safeguards prevent runaway agents?", a: "Sentinel includes an autonomous Circuit Breaker (maximum 25 recursive steps per task, hard stop spend ceiling, and rate limiting), a zero-trust network egress whitelist, and a Human-in-the-Loop approval gate for high-value actions." },
    { q: "Is the system truly sovereign?", a: "Yes. ELITZE SENTINEL is designed for zero-dependency local deployment. While cloud models are supported, the core logic remains under your control." },
    { q: "Can I use local LLMs?", a: "Absolutely. We support Ollama and vLLM out of the box for low-latency, private inference." }
  ];

  const blogPosts = [
    {
      title: "Market Needs: Sovereign AI Deployment in 2026",
      date: "Aug 02, 2026",
      author: "Terrell Hall",
      category: "Market Trends",
      excerpt: "Business owners are increasingly demanding 'air-gapped' AI to ensure data sovereignty and avoid third-party model dependency."
    },
    {
      title: "Agentic Workflow Automation Trends",
      date: "Jul 30, 2026",
      author: "Sentinel Dev Team",
      category: "Engineering",
      excerpt: "The shift from 'Chatbots' to 'Task-Bots' that can execute code, manage Git repos, and handle multi-step sales pipelines autonomously."
    },
    {
      title: "The Future of Multi-Model Orchestration",
      date: "Jul 28, 2026",
      author: "Terrell Hall",
      category: "Insights",
      excerpt: "Users want to switch between Qwen, Llama, Claude, and GPT dynamically based on cost and reasoning complexity."
    }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white dark:bg-zinc-900/50 p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm dark:shadow-none transition-colors">
        <div className="space-y-2">
          <Badge variant="outline" className="border-zinc-200 dark:border-zinc-700 text-zinc-500 dark:text-zinc-400">Knowledge Base</Badge>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">Information Hub</h1>
          <p className="text-zinc-500 dark:text-zinc-500 max-w-lg">
            Master the ELITZE SENTINEL environment. Access documentation, solve problems, and stay updated with the latest AI frontier trends.
          </p>
        </div>
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 dark:text-zinc-500" />
          <input 
            type="text" 
            placeholder="Search documentation..." 
            className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg pl-10 pr-4 py-2 text-sm outline-none focus:border-zinc-400 dark:focus:border-zinc-700 transition-colors text-zinc-900 dark:text-zinc-200"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </header>

      {/* Tabs */}
      <div className="flex border-b border-zinc-200 dark:border-zinc-800 overflow-x-auto custom-scrollbar gap-8">
        {sections.map((section) => {
          const Icon = section.icon;
          const isActive = activeSection === section.id;
          return (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id as Section)}
              className={cn(
                "flex items-center gap-2 px-1 py-4 text-sm font-medium transition-all relative whitespace-nowrap",
                isActive ? "text-zinc-900 dark:text-zinc-50" : "text-zinc-500 dark:text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-300"
              )}
            >
              <Icon className="w-4 h-4" />
              {section.label}
              {isActive && (
                <motion.div 
                  layoutId="activeTab" 
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 dark:bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]" 
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Content Area */}
      <main className="min-h-[400px]">
        <AnimatePresence mode="wait">
          {activeSection === "Docs" && (
            <motion.div
              key="docs"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              {docCategories.map((cat) => (
                <div key={cat.title} className="space-y-4">
                  <h2 className="text-sm font-bold uppercase tracking-widest text-zinc-400 dark:text-zinc-500 px-1">{cat.title}</h2>
                  <div className="space-y-3">
                    {cat.items.map((item) => (
                      <Card key={item.name} className="bg-white dark:bg-zinc-950/30 hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-colors group cursor-pointer border-zinc-200 dark:border-zinc-800 shadow-sm dark:shadow-none">
                        <CardContent className="p-4 flex items-center gap-4">
                          <div className="w-10 h-10 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center group-hover:bg-zinc-200 dark:group-hover:bg-zinc-800 transition-colors">
                            <item.icon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="text-sm font-semibold text-zinc-800 dark:text-zinc-200 group-hover:text-zinc-900 dark:group-hover:text-zinc-50 transition-colors">{item.name}</h3>
                            <p className="text-[11px] text-zinc-500 dark:text-zinc-500 line-clamp-1">{item.desc}</p>
                          </div>
                          <ChevronRight className="w-4 h-4 text-zinc-300 dark:text-zinc-700 group-hover:text-zinc-500 dark:group-hover:text-zinc-400 transition-colors" />
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeSection === "FAQ" && (
            <motion.div
              key="faq"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
              className="space-y-4 max-w-3xl"
            >
              {faqs.map((faq, i) => (
                <Card key={i} className="bg-white dark:bg-zinc-950/30 border-zinc-200 dark:border-zinc-800 shadow-sm dark:shadow-none">
                  <CardHeader className="py-4 cursor-pointer group">
                    <CardTitle className="text-sm flex items-center justify-between gap-4">
                      <span className="text-zinc-700 dark:text-zinc-300 group-hover:text-zinc-900 dark:group-hover:text-zinc-50 transition-colors">{faq.q}</span>
                      <HelpCircle className="w-4 h-4 text-zinc-400 dark:text-zinc-600 shrink-0" />
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pb-4">
                    <p className="text-xs text-zinc-500 dark:text-zinc-500 leading-relaxed pl-1 border-l border-zinc-200 dark:border-zinc-800">
                      {faq.a}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </motion.div>
          )}

          {activeSection === "Blog" && (
            <motion.div
              key="blog"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {blogPosts.map((post) => (
                <Card key={post.title} className="bg-white dark:bg-zinc-950/30 border-zinc-200 dark:border-zinc-800 overflow-hidden group flex flex-col shadow-sm dark:shadow-none">
                  <div className="h-24 bg-zinc-50 dark:bg-zinc-900 group-hover:bg-zinc-100 dark:group-hover:bg-zinc-800 transition-colors border-b border-zinc-200 dark:border-zinc-800 relative">
                    <div className="absolute inset-0 opacity-10 dark:opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-600 dark:from-blue-500 via-transparent to-transparent"></div>
                    <Badge className="absolute top-4 right-4 bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-700 text-[10px] text-zinc-600 dark:text-zinc-400">{post.category}</Badge>
                  </div>
                  <CardHeader className="py-4">
                    <div className="flex items-center gap-2 text-[10px] text-zinc-400 dark:text-zinc-500 uppercase tracking-wider mb-2">
                      <span>{post.date}</span>
                      <span>•</span>
                      <span>{post.author}</span>
                    </div>
                    <CardTitle className="text-lg leading-tight text-zinc-900 dark:text-zinc-50 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{post.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1 pb-4">
                    <p className="text-xs text-zinc-500 dark:text-zinc-500 leading-relaxed italic line-clamp-3">
                      "{post.excerpt}"
                    </p>
                  </CardContent>
                  <div className="px-6 py-4 border-t border-zinc-100 dark:border-zinc-800 flex justify-end">
                    <Button variant="ghost" size="sm" className="text-[10px] gap-2 h-7 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-50">
                      Read Full Article <ExternalLink className="w-3 h-3" />
                    </Button>
                  </div>
                </Card>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer Support */}
      <footer className="pt-12 border-t border-zinc-200 dark:border-zinc-900">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-blue-50 dark:bg-blue-500/5 p-6 rounded-xl border border-blue-100 dark:border-blue-500/10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-500/10 flex items-center justify-center">
              <HelpCircle className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">Can't find what you're looking for?</h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-500">Our enterprise support team is available for sovereign deployment assistance.</p>
            </div>
          </div>
          <Button variant="outline" className="border-zinc-300 dark:border-zinc-700 text-xs text-zinc-600 dark:text-zinc-400">
            Open Support Ticket
          </Button>
        </div>
      </footer>
    </div>
  );
}
