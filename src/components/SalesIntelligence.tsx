import { useState } from "react";
import { motion } from "motion/react";
import { 
  Rocket, 
  TrendingUp, 
  Target, 
  Activity, 
  Zap, 
  Search, 
  AlertCircle, 
  CheckCircle2, 
  ChevronRight, 
  Globe, 
  Building, 
  DollarSign, 
  Users, 
  RefreshCw,
  Clock,
  Sparkles
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "./ui/Card";
import { Button } from "./ui/Button";
import { Badge } from "./ui/Badge";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from "recharts";

interface SalesIntelligenceProps {
  theme?: "light" | "dark";
}

export default function SalesIntelligence({ theme = "dark" }: SalesIntelligenceProps) {
  const [filterSeverity, setFilterSeverity] = useState<string>("All");
  const [refreshing, setRefreshing] = useState(false);

  const signals = [
    {
      id: "sig-1",
      company: "DataVanguard Inc.",
      domain: "datavanguard.io",
      intentScore: 94,
      signal: "Massive Cloud Infrastructure Migration & Hiring Surge (12 DevSecOps roles)",
      recommendedAction: "Pitch Air-Gapped Sovereign AI Agent Mesh with Ego-Lite browser integration",
      dealValue: "$120,000 ARR",
      severity: "High Intent",
      timestamp: "8m ago"
    },
    {
      id: "sig-2",
      company: "ApexFintech Global",
      domain: "apexfintech.com",
      intentScore: 88,
      signal: "Competitor Price Increase detected (+35% on Enterprise Seat License)",
      recommendedAction: "Trigger competitive takeout email sequence offering 25% lower TCO",
      dealValue: "$85,000 ARR",
      severity: "Urgent",
      timestamp: "24m ago"
    },
    {
      id: "sig-3",
      company: "NexusHealth HealthCare",
      domain: "nexushealth.org",
      intentScore: 78,
      signal: "HIPAA & Zero-Trust compliance review opened; downloaded whitepaper",
      recommendedAction: "Schedule Sentinel Safeguards & PII Redaction security audit presentation",
      dealValue: "$210,000 ARR",
      severity: "Moderate",
      timestamp: "1h ago"
    },
    {
      id: "sig-4",
      company: "Starlight Logistics",
      domain: "starlightcargo.com",
      intentScore: 91,
      signal: "Active API inspection detected on our public documentation endpoints",
      recommendedAction: "Deploy Lead Closer AI for instant executive LinkedIn connect",
      dealValue: "$64,000 ARR",
      severity: "High Intent",
      timestamp: "2h ago"
    }
  ];

  const chartData = [
    { day: "Mon", signals: 14, intentValue: 240 },
    { day: "Tue", signals: 19, intentValue: 310 },
    { day: "Wed", signals: 26, intentValue: 450 },
    { day: "Thu", signals: 22, intentValue: 390 },
    { day: "Fri", signals: 35, intentValue: 620 },
    { day: "Sat", signals: 18, intentValue: 280 },
    { day: "Sun", signals: 29, intentValue: 510 },
  ];

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 800);
  };

  const filtered = signals.filter(s => filterSeverity === "All" || s.severity === filterSeverity);

  return (
    <div className="space-y-8 pb-12 max-w-7xl mx-auto">
      {/* Banner */}
      <div className="relative rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-6 md:p-8 overflow-hidden shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-blue-500 border-blue-500/30">REVENUE RADAR</Badge>
              <Badge variant="success">Live Market Stream Active</Badge>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              Sales Intelligence & Intent Signals
            </h1>
            <p className="text-sm md:text-base text-zinc-600 dark:text-zinc-400">
              Real-time B2B buyer intent tracking, competitor intelligence, and automated deal recommendation algorithms.
            </p>
          </div>

          <Button 
            onClick={handleRefresh} 
            disabled={refreshing}
            className="bg-blue-600 hover:bg-blue-500 text-white gap-2 self-start md:self-auto"
          >
            <RefreshCw className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`} />
            {refreshing ? "Scanning Signals..." : "Sync Market Signals"}
          </Button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: "Identified In-Market Leads", value: "248", change: "+34% this week", icon: Target, color: "text-blue-500" },
          { title: "Active Pipeline Intent", value: "$4.82M", change: "+$620K today", icon: DollarSign, color: "text-emerald-500" },
          { title: "Competitor Shifts Caught", value: "19", change: "4 price moves", icon: Activity, color: "text-amber-500" },
          { title: "Autonomous Pitch Ready", value: "12 Deals", change: "One-click send", icon: Sparkles, color: "text-purple-500" },
        ].map((kpi, i) => {
          const Icon = kpi.icon;
          return (
            <Card key={i}>
              <CardContent className="p-5 flex items-center justify-between">
                <div>
                  <div className="text-xs text-zinc-500 font-medium">{kpi.title}</div>
                  <div className="text-2xl font-bold mt-1 text-zinc-900 dark:text-zinc-50">{kpi.value}</div>
                  <div className="text-[11px] text-emerald-500 font-medium mt-0.5">{kpi.change}</div>
                </div>
                <div className="p-3 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                  <Icon className={`w-5 h-5 ${kpi.color}`} />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Chart & Live Intent Stream */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Trend Area Chart */}
        <div className="lg:col-span-1">
          <Card className="h-full flex flex-col justify-between">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-blue-500" />
                7-Day Signal Velocity
              </CardTitle>
              <CardDescription>Volume of high-intent buying signals detected</CardDescription>
            </CardHeader>
            <CardContent className="h-60 pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="intentGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" stroke="#71717a" fontSize={11} tickLine={false} />
                  <YAxis stroke="#71717a" fontSize={11} tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: "#18181b", border: "1px solid #27272a", borderRadius: 8, fontSize: 12 }} />
                  <Area type="monotone" dataKey="intentValue" stroke="#3b82f6" fillOpacity={1} fill="url(#intentGradient)" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
            <CardFooter className="border-t border-zinc-200 dark:border-zinc-800 text-xs text-zinc-500 flex justify-between">
              <span>Weekly Surge: +41%</span>
              <span className="text-emerald-500 font-semibold">Peak: Friday ($620K)</span>
            </CardFooter>
          </Card>
        </div>

        {/* Signals List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <div className="text-sm font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <Activity className="w-4 h-4 text-emerald-500" />
              Verified Enterprise Intent Signals
            </div>
            <div className="flex gap-1.5">
              {["All", "High Intent", "Urgent", "Moderate"].map(sev => (
                <button
                  key={sev}
                  onClick={() => setFilterSeverity(sev)}
                  className={`px-2.5 py-1 rounded text-xs transition-colors ${
                    filterSeverity === sev 
                      ? "bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 font-semibold" 
                      : "bg-zinc-100 dark:bg-zinc-800 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"
                  }`}
                >
                  {sev}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filtered.map(signal => (
              <Card key={signal.id} className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-blue-500/50 transition-colors">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-zinc-900 dark:text-zinc-50 text-sm">{signal.company}</span>
                    <span className="font-mono text-xs text-zinc-400">({signal.domain})</span>
                    <Badge variant={signal.severity === "Urgent" ? "destructive" : signal.severity === "High Intent" ? "success" : "secondary"}>
                      {signal.severity}
                    </Badge>
                    <span className="text-[11px] text-zinc-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {signal.timestamp}
                    </span>
                  </div>

                  <p className="text-xs text-zinc-700 dark:text-zinc-300 font-medium leading-relaxed">
                    {signal.signal}
                  </p>

                  <div className="text-xs text-blue-600 dark:text-blue-400 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>AI Play: {signal.recommendedAction}</span>
                  </div>
                </div>

                <div className="flex md:flex-col items-center md:items-end justify-between shrink-0 gap-2">
                  <span className="font-bold text-emerald-600 dark:text-emerald-400 text-sm">{signal.dealValue}</span>
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-500 text-white text-xs gap-1">
                    Execute Play <ChevronRight className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
