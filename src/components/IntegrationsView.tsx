import { useState } from "react";
import { motion } from "motion/react";
import { 
  GitPullRequest, 
  CheckCircle2, 
  XCircle, 
  RefreshCw, 
  ExternalLink, 
  Key, 
  ShieldCheck, 
  Zap, 
  Globe, 
  Radio, 
  Database,
  Lock,
  ArrowRight
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "./ui/Card";
import { Button } from "./ui/Button";
import { Badge } from "./ui/Badge";

export default function IntegrationsView() {
  const [integrations, setIntegrations] = useState([
    {
      id: "ego-lite",
      name: "Ego-Lite Browser Runtime",
      category: "Agent Automation",
      status: "Connected",
      auth: "Local Space Daemon (Port 8080)",
      lastSync: "32s ago",
      desc: "Isolated browser execution engine with session cookie inheritance."
    },
    {
      id: "rea-mcp",
      name: "REA MCP Server",
      category: "Reverse Engineering",
      status: "Connected",
      auth: "stdio transport (v1.0.4)",
      lastSync: "1m ago",
      desc: "Model Context Protocol server for binary and AST schema inspection."
    },
    {
      id: "public-apis",
      name: "Public-APIs Registry",
      category: "Data Catalog",
      status: "Connected",
      auth: "Direct REST Gateway",
      lastSync: "5m ago",
      desc: "Free open APIs for firmographics, exchange rates, and geocoding."
    },
    {
      id: "salesforce",
      name: "Salesforce CRM Enterprise",
      category: "CRM & Pipeline",
      status: "Connected",
      auth: "OAuth 2.0 (Connected App)",
      lastSync: "14m ago",
      desc: "Bidirectional sync of leads, contacts, opportunities, and deal notes."
    },
    {
      id: "github",
      name: "GitHub API & Webhooks",
      category: "Developer Ops",
      status: "Connected",
      auth: "Fine-Grained PAT Token",
      lastSync: "20m ago",
      desc: "Code repository analysis, commit webhooks, and issue tracking."
    },
    {
      id: "stripe",
      name: "Stripe Billing & Invoicing",
      category: "Payments",
      status: "Connected",
      auth: "Restricted API Key",
      lastSync: "1h ago",
      desc: "Subscription lifecycle, seat management, and revenue reconciliation."
    },
    {
      id: "slack",
      name: "Slack Executive Approvals",
      category: "Enterprise Mesh",
      status: "Connected",
      auth: "Socket Mode App Token",
      lastSync: "2h ago",
      desc: "Channel notification and human-in-the-loop executive approval gates."
    },
    {
      id: "hubspot",
      name: "HubSpot Marketing Hub",
      category: "CRM & Marketing",
      status: "Disconnected",
      auth: "Not Configured",
      lastSync: "Never",
      desc: "Contact list import and inbound email marketing event tracking."
    }
  ]);

  const toggleConnect = (id: string) => {
    setIntegrations(prev => prev.map(item => {
      if (item.id !== id) return item;
      const isConnected = item.status === "Connected";
      return {
        ...item,
        status: isConnected ? "Disconnected" : "Connected",
        lastSync: isConnected ? "Never" : "Just now"
      };
    }));
  };

  return (
    <div className="space-y-8 pb-12 max-w-7xl mx-auto">
      {/* Banner */}
      <div className="relative rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-6 md:p-8 overflow-hidden shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-emerald-500 border-emerald-500/30">API CONNECTIVITY</Badge>
              <Badge variant="success">Mesh Bridge Active</Badge>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              Integrations & Enterprise Mesh
            </h1>
            <p className="text-sm md:text-base text-zinc-600 dark:text-zinc-400">
              Configure secure external connectors, OAuth credentials, and MCP server bridges linking Sentinel AI to your enterprise stack.
            </p>
          </div>
        </div>
      </div>

      {/* Integrations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {integrations.map(integ => {
          const isConn = integ.status === "Connected";
          return (
            <Card key={integ.id} className="flex flex-col justify-between hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="text-zinc-500">{integ.category}</Badge>
                  <Badge variant={isConn ? "success" : "secondary"}>
                    {integ.status}
                  </Badge>
                </div>
                <CardTitle className="text-base mt-2 flex items-center gap-2">
                  {integ.name}
                </CardTitle>
                <CardDescription className="text-xs leading-relaxed">
                  {integ.desc}
                </CardDescription>
              </CardHeader>

              <CardContent className="pt-0 space-y-2 text-xs">
                <div className="p-2.5 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-1">
                  <div className="text-[10px] uppercase font-semibold text-zinc-400">Auth Method</div>
                  <div className="font-mono text-zinc-800 dark:text-zinc-200 text-[11px] truncate">{integ.auth}</div>
                </div>

                <div className="flex justify-between text-zinc-500 text-[11px] pt-1">
                  <span>Last Synchronized:</span>
                  <span className="font-mono text-zinc-400">{integ.lastSync}</span>
                </div>
              </CardContent>

              <CardFooter className="border-t border-zinc-100 dark:border-zinc-800/80 pt-3 flex justify-between">
                <Button 
                  size="sm" 
                  variant={isConn ? "outline" : "default"}
                  onClick={() => toggleConnect(integ.id)}
                  className={`text-xs ${!isConn ? "bg-blue-600 hover:bg-blue-500 text-white" : ""}`}
                >
                  {isConn ? "Disconnect" : "Connect App"}
                </Button>
                <Button variant="ghost" size="sm" className="text-zinc-400 text-xs gap-1 hover:text-zinc-200">
                  Settings <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
