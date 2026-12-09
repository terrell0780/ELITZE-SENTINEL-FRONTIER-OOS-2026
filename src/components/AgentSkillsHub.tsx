import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Cpu, 
  Globe, 
  Terminal, 
  Code, 
  Search, 
  ShieldCheck, 
  CheckCircle2, 
  ExternalLink, 
  Play, 
  Copy, 
  Check, 
  RefreshCw, 
  Sparkles, 
  Layers, 
  Lock, 
  Zap, 
  Database, 
  Eye, 
  ArrowRight,
  Sliders,
  Compass,
  FileCode2,
  AlertCircle,
  Microscope,
  Dna,
  FlaskConical
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "./ui/Card";
import { Button } from "./ui/Button";
import { Badge } from "./ui/Badge";

interface AgentSkillsHubProps {
  theme?: "light" | "dark";
}

export default function AgentSkillsHub({ theme = "dark" }: AgentSkillsHubProps) {
  const [activeTab, setActiveTab] = useState<"ego-lite" | "rea" | "public-apis" | "bioscience-skills" | "all">("bioscience-skills");
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  // Ego-Lite interactive state
  const [egoTargetUrl, setEgoTargetUrl] = useState("https://linkedin.com/sales/search");
  const [egoScript, setEgoScript] = useState(`// One-pass Ego-Lite Browser Automation
async function automateSession(page) {
  await page.goto("https://linkedin.com/sales/search/people");
  const leads = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('.lead-card')).map(el => ({
      name: el.querySelector('.name')?.innerText,
      title: el.querySelector('.title')?.innerText,
      company: el.querySelector('.company')?.innerText
    }));
  });
  return { status: "success", count: leads.length, leads };
}`);
  const [egoRunning, setEgoRunning] = useState(false);
  const [egoLogs, setEgoLogs] = useState<string[]>([
    "[Ego-Lite Space] Isolated profile initialized: Space #482",
    "[Ego-Lite Context] Inherited user session cookies & storage (Zero re-login required)",
    "[Ego-Lite Sandbox] One-pass JavaScript automation engine ready"
  ]);
  const [egoSpaceStatus, setEgoSpaceStatus] = useState<"Ready" | "Automating" | "Finished">("Ready");

  // REA interactive state
  const [reaTarget, setReaTarget] = useState<"electron" | "bundle" | "api" | "binary">("bundle");
  const [reaAnalyzing, setReaAnalyzing] = useState(false);
  const [reaReport, setReaReport] = useState<{
    targetName: string;
    endpointsFound: number;
    extractedSchemas: string[];
    evidence: string[];
  }>({
    targetName: "saas-client.bundle.min.js (4.2 MB)",
    endpointsFound: 14,
    extractedSchemas: [
      "interface LeadContract { id: string; score: number; email: string; companyTier: 'Enterprise' | 'SMB'; }",
      "interface PipelineDeal { dealId: string; amount: number; stage: string; winProbability: number; }",
      "POST /api/v2/opportunities/batch-sync -> Headers: { X-Sentinel-Auth: Bearer }"
    ],
    evidence: [
      "Matched AST pattern: WebpackJsonp chunks [12, 45, 91] decompiled to ES6 module tree",
      "Extracted hidden REST endpoint: /api/v2/pricing/matrix with unauthenticated schema contract",
      "Verified call graph: Deal qualification algorithm uses linear weights [0.35, 0.45, 0.20]"
    ]
  });

  // Public APIs directory state
  const [apiSearch, setApiSearch] = useState("");
  const [apiCategory, setApiCategory] = useState<string>("All");
  const [testedApi, setTestedApi] = useState<string | null>(null);
  const [apiTestResponse, setApiTestResponse] = useState<any | null>(null);
  const [testingApi, setTestingApi] = useState(false);

  const publicApisList = [
    {
      name: "GitHub REST API",
      category: "Development",
      auth: "Token / None",
      cors: "Yes",
      desc: "Search repositories, user activity, commits, and developer metadata.",
      endpoint: "https://api.github.com/orgs/github/repos",
      sampleResponse: { id: 1296269, name: "Hello-World", stars: 2480, language: "TypeScript" }
    },
    {
      name: "ExchangeRate API",
      category: "Finance",
      auth: "Free Tier",
      cors: "Yes",
      desc: "Real-time currency exchange rates and forex quotes for 160+ currencies.",
      endpoint: "https://open.er-api.com/v6/latest/USD",
      sampleResponse: { base_code: "USD", rates: { EUR: 0.92, GBP: 0.79, JPY: 153.2 } }
    },
    {
      name: "Open-Meteo Weather",
      category: "Weather",
      auth: "No Auth",
      cors: "Yes",
      desc: "Free weather forecasting and historical climate data without API key.",
      endpoint: "https://api.open-meteo.com/v1/forecast?latitude=37.77&longitude=-122.41&current_weather=true",
      sampleResponse: { temperature: 18.5, windspeed: 12.4, weathercode: 1 }
    },
    {
      name: "OpenCorporates Company Data",
      category: "Business",
      auth: "ApiKey",
      cors: "Yes",
      desc: "Worldwide corporate registry search for B2B company prospecting & firmographics.",
      endpoint: "https://api.opencorporates.com/v0.4/companies/search?q=acme",
      sampleResponse: { total_results: 142, jurisdiction: "us_de", company_type: "Corporation" }
    },
    {
      name: "Clearbit Logo & Company Lookup",
      category: "Business",
      auth: "Free",
      cors: "Yes",
      desc: "Fetch company logos, domain metadata, and tech stack signals.",
      endpoint: "https://logo.clearbit.com/stripe.com",
      sampleResponse: { domain: "stripe.com", status: 200, format: "PNG / Vector" }
    },
    {
      name: "Hacker News Algolia Search",
      category: "News",
      auth: "No Auth",
      cors: "Yes",
      desc: "Real-time technology news, sentiment, hiring threads, and launch posts.",
      endpoint: "https://hn.algolia.com/api/v1/search?query=autonomous-agent",
      sampleResponse: { nbHits: 843, hits: [{ title: "Show HN: Ego-Lite Browser Agent", points: 412 }] }
    },
    {
      name: "REST Countries",
      category: "Geography",
      auth: "No Auth",
      cors: "Yes",
      desc: "Information about global nations, currencies, calling codes, and timezones.",
      endpoint: "https://restcountries.com/v3.1/name/united",
      sampleResponse: [{ name: { common: "United States" }, region: "Americas", population: 331893745 }]
    },
    {
      name: "CoinGecko Crypto Market",
      category: "Finance",
      auth: "No Auth",
      cors: "Yes",
      desc: "Real-time cryptocurrency prices, market cap, volume, and smart contract tokens.",
      endpoint: "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum&vs_currencies=usd",
      sampleResponse: { bitcoin: { usd: 67420 }, ethereum: { usd: 3510 } }
    }
  ];

  const filteredApis = publicApisList.filter(api => {
    const matchCat = apiCategory === "All" || api.category === apiCategory;
    const matchSearch = api.name.toLowerCase().includes(apiSearch.toLowerCase()) || 
                        api.desc.toLowerCase().includes(apiSearch.toLowerCase());
    return matchCat && matchSearch;
  });

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCmd(id);
    setTimeout(() => setCopiedCmd(null), 2000);
  };

  const handleRunEgoLite = () => {
    setEgoRunning(true);
    setEgoSpaceStatus("Automating");
    setEgoLogs(prev => [...prev, `[Ego-Lite Runner] Launching isolated space tab for: ${egoTargetUrl}`]);

    setTimeout(() => {
      setEgoLogs(prev => [...prev, "[Ego-Lite Eval] Executing one-pass JS payload..."]);
    }, 800);

    setTimeout(() => {
      setEgoLogs(prev => [
        ...prev, 
        "[Ego-Lite DOM] Extracted 18 target items from DOM tree via inherited user credentials",
        "[Ego-Lite Complete] Automation finished in 1,240ms without browser blocking or re-CAPTCHA"
      ]);
      setEgoRunning(false);
      setEgoSpaceStatus("Finished");
    }, 2000);
  };

  const handleRunRea = () => {
    setReaAnalyzing(true);
    setTimeout(() => {
      setReaAnalyzing(false);
      if (reaTarget === "bundle") {
        setReaReport({
          targetName: "saas-client.bundle.min.js (4.2 MB)",
          endpointsFound: 14,
          extractedSchemas: [
            "interface LeadContract { id: string; score: number; email: string; companyTier: 'Enterprise' | 'SMB'; }",
            "interface PipelineDeal { dealId: string; amount: number; stage: string; winProbability: number; }",
            "POST /api/v2/opportunities/batch-sync -> Headers: { X-Sentinel-Auth: Bearer }"
          ],
          evidence: [
            "Matched AST pattern: WebpackJsonp chunks [12, 45, 91] decompiled to ES6 module tree",
            "Extracted hidden REST endpoint: /api/v2/pricing/matrix with unauthenticated schema contract",
            "Verified call graph: Deal qualification algorithm uses linear weights [0.35, 0.45, 0.20]"
          ]
        });
      } else if (reaTarget === "api") {
        setReaReport({
          targetName: "Proprietary CRM GraphQL & REST API Endpoint",
          endpointsFound: 29,
          extractedSchemas: [
            "type Query { getAccount(id: ID!): EnterpriseAccount, listProspects(filter: FilterInput): [Lead] }",
            "mutation UpdateDealStage($dealId: ID!, $stage: String!, $value: Float!): DealResponse",
            "WebSocket subscription: /ws/v1/live-pipeline-events"
          ],
          evidence: [
            "Discovered introspection endpoint enabled on staging path /graphql/introspect",
            "Inferred input schema from error telemetry trace responses",
            "Rate limit budget: 120 requests/min with exponential backoff token bucket"
          ]
        });
      } else if (reaTarget === "electron") {
        setReaReport({
          targetName: "Desktop App ASAR Archive (resources/app.asar)",
          endpointsFound: 8,
          extractedSchemas: [
            "IPC Channel: 'sentinel:ipc-bridge-v1' -> Payload: { action: string, data: any }",
            "Local SQLite database schema: 'prospects_cache.db' with columns [guid, domain, enriched_at]",
            "OAuth ClientID extracted from preload.js environment config bundle"
          ],
          evidence: [
            "Unpacked ASAR archive in isolated in-memory buffer without disk persistence",
            "Located hardcoded fallback endpoints in main.bundle.js:342",
            "Zero private keys compromised; all secrets redacted per Sentinel Safeguard policy"
          ]
        });
      } else {
        setReaReport({
          targetName: "Compiled CLI Agent Daemon (Mach-O / ELF x86_64)",
          endpointsFound: 5,
          extractedSchemas: [
            "Protocol Buffer spec: message AgentCommand { uint64 id = 1; string action = 2; bytes payload = 3; }",
            "gRPC service: rpc ExecuteTask(AgentCommand) returns (TaskResult)",
            "Config struct parsed from .rodata string table"
          ],
          evidence: [
            "Extracted symbol table and protobuf descriptor bytes using REA disassembler",
            "Identified HTTP/2 mutual TLS handshake parameters",
            "Generated clean TypeScript protobuf client wrapper ready for agent invocation"
          ]
        });
      }
    }, 1500);
  };

  const handleTestApi = (api: typeof publicApisList[0]) => {
    setTestedApi(api.name);
    setTestingApi(true);
    setTimeout(() => {
      setApiTestResponse(api.sampleResponse);
      setTestingApi(false);
    }, 800);
  };

  return (
    <div className="space-y-8 pb-12 max-w-7xl mx-auto">
      {/* Top Banner */}
      <div className="relative rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-6 md:p-8 overflow-hidden shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-blue-500 border-blue-500/30">SKILLS & EXTENSIONS HUB</Badge>
              <Badge variant="success">Ego-Lite + REA + Public APIs Connected</Badge>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              Agent Capabilities & Extensibility
            </h1>
            <p className="text-sm md:text-base text-zinc-600 dark:text-zinc-400">
              Equip Sentinel AI agents with real-world browser automation (<span className="font-semibold text-blue-500">Ego-Lite</span>), 
              artifact inspection and API contract reconstruction (<span className="font-semibold text-purple-500">REA</span>), 
              and verified free <span className="font-semibold text-emerald-500">Public APIs</span>.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Button 
              variant="outline" 
              className="gap-2 text-xs"
              onClick={() => copyToClipboard("npx skills add citrolabs/ego-lite && npx skills add morluto/rea", "install-all")}
            >
              {copiedCmd === "install-all" ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedCmd === "install-all" ? "Command Copied!" : "Copy Skill Add CLI"}
            </Button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 mt-8 border-b border-zinc-200 dark:border-zinc-800 overflow-x-auto pb-px">
          {[
            { id: "ego-lite", label: "Ego-Lite Browser Automation", icon: Globe, count: "citrolabs/ego-lite" },
            { id: "rea", label: "REA (Reverse Engineer Anything)", icon: FileCode2, count: "morluto/rea" },
            { id: "public-apis", label: "Public APIs Catalog", icon: Database, count: "8 APIs Ready" },
            { id: "all", label: "Skill Manifest & CLI", icon: Terminal, count: "Overview" },
          ].map(tab => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 transition-all whitespace-nowrap ${
                  active 
                    ? "border-blue-600 dark:border-blue-500 text-blue-600 dark:text-blue-400 bg-blue-500/5 rounded-t-lg" 
                    : "border-transparent text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                <span className="text-[11px] px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-500 font-mono">
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: EGO-LITE */}
      {activeTab === "ego-lite" && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left: Summary & Config */}
            <div className="lg:col-span-1 space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Globe className="w-4 h-4 text-blue-500" />
                      Ego-Lite Architecture
                    </CardTitle>
                    <Badge variant="success">Active v1.2</Badge>
                  </div>
                  <CardDescription>
                    Citro Labs open-source browser for autonomous agents.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <div className="p-3 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-2">
                    <div className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Install Command</div>
                    <div className="flex items-center justify-between font-mono text-xs text-blue-600 dark:text-blue-400 break-all">
                      <span>npx skills add citrolabs/ego-lite</span>
                      <button 
                        onClick={() => copyToClipboard("npx skills add citrolabs/ego-lite", "ego-cli")}
                        className="ml-2 hover:text-white"
                      >
                        {copiedCmd === "ego-cli" ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    <p>• <strong>Inherited Sessions:</strong> Runs inside isolated "Spaces", borrowing active user cookies, sessions, and bookmarks without needing 2FA re-auth.</p>
                    <p>• <strong>One-Pass Code Execution:</strong> Agents evaluate complete JavaScript snippets in single passes instead of dozens of step-by-step CLI tool calls.</p>
                    <p>• <strong>Non-Disruptive:</strong> Operates in background tab space without taking over mouse or keyboard control.</p>
                    <p>• <strong>Compatible:</strong> Works seamlessly with Codex, Claude Code, Gemini CLI, Cursor, and Sentinel Brain.</p>
                  </div>

                  <div className="pt-2 border-t border-zinc-200 dark:border-zinc-800 space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-zinc-500">Space Sandbox Mode:</span>
                      <span className="font-semibold text-emerald-500">Strict Isolated Workspace</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-zinc-500">Cookie Context:</span>
                      <span className="font-semibold text-blue-500">Inherited (Active)</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-zinc-500">Max Execution Time:</span>
                      <span className="font-semibold text-zinc-300">10,000ms</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Status Card */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-semibold">Active Agent Spaces</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[
                    { id: "Space #482", role: "LinkedIn Prospector", status: "Idle", tabs: 2 },
                    { id: "Space #483", role: "Salesforce CRM Sync", status: "Active", tabs: 1 },
                    { id: "Space #484", role: "Pricing Intelligence", status: "Idle", tabs: 3 },
                  ].map(space => (
                    <div key={space.id} className="flex items-center justify-between p-2.5 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs">
                      <div>
                        <div className="font-semibold text-zinc-900 dark:text-zinc-200">{space.id} - {space.role}</div>
                        <div className="text-zinc-500">{space.tabs} browser tabs managed</div>
                      </div>
                      <Badge variant={space.status === "Active" ? "success" : "secondary"}>
                        {space.status}
                      </Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Right: Interactive Ego-Lite Automation Runner */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="flex flex-col">
                <CardHeader>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Terminal className="w-5 h-5 text-blue-500" />
                        Ego-Lite Interactive Automation Sandbox
                      </CardTitle>
                      <CardDescription>
                        Test real-time one-pass browser scripts executed by the agent in isolated spaces.
                      </CardDescription>
                    </div>
                    <Badge variant={egoSpaceStatus === "Automating" ? "warning" : "outline"}>
                      Status: {egoSpaceStatus}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Target URL Input */}
                  <div>
                    <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider block mb-1.5">
                      Target URL (In Isolated Space)
                    </label>
                    <div className="flex gap-2">
                      <input 
                        type="text" 
                        value={egoTargetUrl} 
                        onChange={(e) => setEgoTargetUrl(e.target.value)}
                        className="flex-1 px-3 py-2 text-sm rounded-lg bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 focus:outline-none focus:ring-1 focus:ring-blue-500 text-zinc-900 dark:text-zinc-100"
                        placeholder="https://example.com/target"
                      />
                      <Button 
                        onClick={handleRunEgoLite} 
                        disabled={egoRunning}
                        className="bg-blue-600 hover:bg-blue-500 text-white gap-2 shrink-0"
                      >
                        {egoRunning ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                        {egoRunning ? "Executing..." : "Run Script"}
                      </Button>
                    </div>
                  </div>

                  {/* Code Editor */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">
                        One-Pass JavaScript Payload (Agent Code Snippet)
                      </label>
                      <span className="text-[11px] text-zinc-400 font-mono">Ego-Browser runtime API</span>
                    </div>
                    <textarea 
                      rows={6}
                      value={egoScript}
                      onChange={(e) => setEgoScript(e.target.value)}
                      className="w-full p-3 font-mono text-xs rounded-lg bg-zinc-950 border border-zinc-800 text-emerald-400 focus:outline-none focus:ring-1 focus:ring-blue-500 custom-scrollbar"
                    />
                  </div>

                  {/* Terminal Execution Logs */}
                  <div>
                    <div className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1.5">
                      Space Execution Telemetry & Logs
                    </div>
                    <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-3 font-mono text-xs space-y-1.5 max-h-48 overflow-y-auto custom-scrollbar">
                      {egoLogs.map((log, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <span className="text-blue-500 select-none">›</span>
                          <span className={log.includes("Complete") ? "text-green-400" : log.includes("Error") ? "text-red-400" : "text-zinc-300"}>
                            {log}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="border-t border-zinc-200 dark:border-zinc-800 pt-4 flex flex-wrap justify-between gap-3 text-xs text-zinc-500">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                    <span>Cookies & Auth inherited safely</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={() => setEgoTargetUrl("https://crunchbase.com/organization/stripe")} 
                      className="hover:underline text-blue-500"
                    >
                      Sample: Crunchbase
                    </button>
                    <button 
                      onClick={() => setEgoTargetUrl("https://salesforce.com/lightning/r/Lead")} 
                      className="hover:underline text-blue-500"
                    >
                      Sample: Salesforce Lead
                    </button>
                  </div>
                </CardFooter>
              </Card>
            </div>
          </div>
        </motion.div>
      )}

      {/* TAB 2: REA (Reverse Engineer Anything) */}
      {activeTab === "rea" && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left: REA Info & Controls */}
            <div className="lg:col-span-1 space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base flex items-center gap-2">
                      <FileCode2 className="w-4 h-4 text-purple-500" />
                      REA Skill Engine
                    </CardTitle>
                    <Badge variant="outline" className="border-purple-500/30 text-purple-400">MCP Server</Badge>
                  </div>
                  <CardDescription>
                    morluto/rea — Reverse Engineer Anything for AI Coding Agents.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <div className="p-3 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-2">
                    <div className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Install Command</div>
                    <div className="flex items-center justify-between font-mono text-xs text-purple-600 dark:text-purple-400 break-all">
                      <span>npx skills add morluto/rea --skill reverse-engineer-anything</span>
                      <button 
                        onClick={() => copyToClipboard("npx skills add morluto/rea --skill reverse-engineer-anything", "rea-cli")}
                        className="ml-2 hover:text-white"
                      >
                        {copiedCmd === "rea-cli" ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    <p>• <strong>API & Contract Extraction:</strong> Inspects minified JS bundles, Electron packages, and compiled binaries to uncover exact schema interfaces.</p>
                    <p>• <strong>Local Processing:</strong> Runs 100% locally on your machine. Target source files are never uploaded to remote servers.</p>
                    <p>• <strong>Evidence-Backed:</strong> Returns exact line numbers, AST node trees, and decompiled signatures so agent decisions are verified.</p>
                    <p>• <strong>MCP Integration:</strong> Agents communicate with REA over the Model Context Protocol stdio transport.</p>
                  </div>

                  <div className="pt-2 border-t border-zinc-200 dark:border-zinc-800 space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-zinc-500">MCP Protocol:</span>
                      <span className="font-semibold text-purple-400">Model Context Protocol 1.0</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Supported Formats:</span>
                      <span className="font-semibold text-zinc-300">JS/Webpack, ASAR, GraphQL, ELF</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Artifact Selector */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-semibold">Select Artifact to Inspect</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {[
                    { id: "bundle", name: "Minified Webpack Bundle", ext: ".js / .bundle", desc: "Extract hidden REST endpoints & JSON contracts" },
                    { id: "api", name: "GraphQL / REST API Endpoint", ext: "HTTP Schema", desc: "Discover undocumented schemas and query structures" },
                    { id: "electron", name: "Electron Desktop App", ext: ".asar archive", desc: "Decompile IPC bridges and offline storage structures" },
                    { id: "binary", name: "Native Agent CLI Daemon", ext: "Mach-O / ELF", desc: "Extract protobuf definitions and gRPC service signatures" },
                  ].map(item => (
                    <button
                      key={item.id}
                      onClick={() => setReaTarget(item.id as any)}
                      className={`w-full text-left p-3 rounded-lg border text-xs transition-all ${
                        reaTarget === item.id 
                          ? "bg-purple-500/10 border-purple-500 text-purple-600 dark:text-purple-300" 
                          : "bg-zinc-50 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"
                      }`}
                    >
                      <div className="font-semibold flex items-center justify-between">
                        <span>{item.name}</span>
                        <span className="font-mono text-[10px] opacity-75">{item.ext}</span>
                      </div>
                      <div className="text-[11px] opacity-80 mt-1">{item.desc}</div>
                    </button>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Right: REA Analysis Findings & Evidence */}
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Code className="w-5 h-5 text-purple-500" />
                        REA Deep Inspection Report
                      </CardTitle>
                      <CardDescription>
                        Target: <span className="font-mono text-purple-400 font-semibold">{reaReport.targetName}</span>
                      </CardDescription>
                    </div>
                    <Button 
                      onClick={handleRunRea} 
                      disabled={reaAnalyzing}
                      className="bg-purple-600 hover:bg-purple-500 text-white gap-2"
                    >
                      {reaAnalyzing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                      {reaAnalyzing ? "Analyzing AST..." : "Decompile & Inspect"}
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-5">
                  {/* Metrics */}
                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-3 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                      <div className="text-zinc-500 text-xs">Endpoints Discovered</div>
                      <div className="text-xl font-bold text-zinc-900 dark:text-zinc-50">{reaReport.endpointsFound}</div>
                    </div>
                    <div className="p-3 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                      <div className="text-zinc-500 text-xs">Schema Quality</div>
                      <div className="text-xl font-bold text-emerald-500">100% Typed</div>
                    </div>
                    <div className="p-3 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                      <div className="text-zinc-500 text-xs">Evidence Trail</div>
                      <div className="text-xl font-bold text-purple-400">{reaReport.evidence.length} Verifications</div>
                    </div>
                  </div>

                  {/* Extracted TypeScript Schema Contracts */}
                  <div>
                    <div className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2 flex items-center justify-between">
                      <span>Reconstructed TypeScript Interface Contracts</span>
                      <span className="text-purple-400 font-mono text-[11px]">Auto-generated for Agent Code</span>
                    </div>
                    <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-3 font-mono text-xs text-purple-300 space-y-2 overflow-x-auto">
                      {reaReport.extractedSchemas.map((sch, i) => (
                        <div key={i} className="py-1 border-b border-zinc-900 last:border-none">
                          <code>{sch}</code>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Supporting Evidence Chain */}
                  <div>
                    <div className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">
                      Decompilation & Disassembly Evidence Logs
                    </div>
                    <div className="bg-zinc-900/60 border border-zinc-800 rounded-lg p-3 space-y-2 text-xs">
                      {reaReport.evidence.map((ev, i) => (
                        <div key={i} className="flex items-start gap-2.5 text-zinc-300">
                          <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{ev}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="border-t border-zinc-200 dark:border-zinc-800 pt-4 flex justify-between items-center text-xs text-zinc-500">
                  <span>REA runs locally via Model Context Protocol (MCP)</span>
                  <Button variant="ghost" size="sm" className="text-purple-400 gap-1 hover:text-purple-300">
                    Export Schema to Agent Tools <ArrowRight className="w-3.5 h-3.5" />
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        </motion.div>
      )}

      {/* TAB 3: PUBLIC APIS DIRECTORY */}
      {activeTab === "public-apis" && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          {/* Search & Categories */}
          <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
              <input 
                type="text" 
                value={apiSearch}
                onChange={(e) => setApiSearch(e.target.value)}
                placeholder="Search public APIs by name, domain, or use case..."
                className="w-full pl-9 pr-4 py-2 text-sm rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {["All", "Business", "Finance", "Development", "Weather", "News", "Geography"].map(cat => (
                <button
                  key={cat}
                  onClick={() => setApiCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    apiCategory === cat 
                      ? "bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900" 
                      : "bg-zinc-100 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* APIs Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredApis.map(api => (
              <Card key={api.name} className="flex flex-col justify-between hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="text-zinc-500 border-zinc-300 dark:border-zinc-700">{api.category}</Badge>
                    <div className="flex items-center gap-1.5 text-xs text-zinc-400">
                      <span>Auth:</span>
                      <span className="font-semibold text-emerald-500">{api.auth}</span>
                    </div>
                  </div>
                  <CardTitle className="text-base mt-2">{api.name}</CardTitle>
                  <CardDescription className="text-xs line-clamp-2">
                    {api.desc}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0 space-y-2">
                  <div className="font-mono text-[11px] p-2 rounded bg-zinc-100 dark:bg-zinc-950 text-blue-600 dark:text-blue-400 truncate">
                    {api.endpoint}
                  </div>
                  <div className="flex items-center justify-between text-xs text-zinc-500">
                    <span>CORS Supported: <strong className="text-zinc-300">{api.cors}</strong></span>
                    <span>Status: <strong className="text-green-500">Online</strong></span>
                  </div>
                </CardContent>
                <CardFooter className="border-t border-zinc-100 dark:border-zinc-800/80 pt-3 flex justify-between">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => handleTestApi(api)}
                    className="text-xs gap-1.5 text-blue-600 dark:text-blue-400"
                  >
                    <Play className="w-3.5 h-3.5" /> Test Query
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => copyToClipboard(`// Fetch ${api.name}\nconst res = await fetch("${api.endpoint}");\nconst data = await res.json();`, api.name)}
                    className="text-xs gap-1.5"
                  >
                    {copiedCmd === api.name ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedCmd === api.name ? "Copied!" : "Snippet"}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          {/* Test Modal / Drawer if API is being tested */}
          {testedApi && (
            <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="mt-6">
              <Card className="border-blue-500/40 bg-zinc-900/90 shadow-xl">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base flex items-center gap-2 text-blue-400">
                      <Zap className="w-4 h-4" />
                      Live API Test Response: {testedApi}
                    </CardTitle>
                    <Button variant="ghost" size="sm" onClick={() => setTestedApi(null)} className="text-zinc-400 hover:text-white">
                      Close
                    </Button>
                  </div>
                  <CardDescription>
                    Real-time response stream sanitized by Sentinel Guardrails.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {testingApi ? (
                    <div className="py-8 flex items-center justify-center gap-2 text-zinc-400 text-sm">
                      <RefreshCw className="w-4 h-4 animate-spin text-blue-500" />
                      Dispatching authenticated agent request...
                    </div>
                  ) : (
                    <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-4 font-mono text-xs text-emerald-400 max-h-60 overflow-y-auto custom-scrollbar">
                      <pre>{JSON.stringify(apiTestResponse, null, 2)}</pre>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          )}
        </motion.div>
      )}

      {/* TAB 4: ALL SKILLS & CLI MANIFEST */}
      {activeTab === "all" && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Terminal className="w-5 h-5 text-blue-500" />
                Active Skill Manifest & Package Integrations
              </CardTitle>
              <CardDescription>
                Summary of skills loaded into the sovereign agent runtime.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                {[
                  {
                    name: "citrolabs/ego-lite",
                    type: "Agent Browser Automation Workspace",
                    status: "Connected",
                    cli: "npx skills add citrolabs/ego-lite",
                    features: ["Isolated spaces", "Inherited session cookies", "One-pass JS execution", "Zero re-auth"]
                  },
                  {
                    name: "morluto/rea",
                    type: "Reverse Engineer Anything (MCP Server)",
                    status: "Connected",
                    cli: "npx skills add morluto/rea --skill reverse-engineer-anything",
                    features: ["AST code decompilation", "TypeScript contract extraction", "Artifact schema verification", "Local analysis"]
                  },
                  {
                    name: "public-apis/public-apis",
                    type: "Free Public API Directory & Connectors",
                    status: "Active",
                    cli: "npx skills add public-apis",
                    features: ["Zero-auth financial quotes", "Firmographics lookup", "Weather forecasting", "Global company registry"]
                  }
                ].map((item, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-base text-zinc-900 dark:text-zinc-50">{item.name}</span>
                          <Badge variant="success">{item.status}</Badge>
                        </div>
                        <div className="text-xs text-zinc-500 mt-0.5">{item.type}</div>
                      </div>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => copyToClipboard(item.cli, `all-${idx}`)}
                        className="text-xs font-mono gap-1.5 self-start sm:self-auto"
                      >
                        {copiedCmd === `all-${idx}` ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
                        {item.cli}
                      </Button>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {item.features.map(f => (
                        <span key={f} className="text-[11px] px-2.5 py-1 rounded bg-zinc-200/60 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                          ✓ {f}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
