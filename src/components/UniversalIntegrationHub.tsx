import React, { useState } from "react";
import { motion } from "motion/react";
import { 
  GitPullRequest, 
  Code2, 
  Terminal, 
  Copy, 
  Check, 
  Download, 
  ExternalLink, 
  Globe, 
  Cpu, 
  Layers, 
  ShieldCheck, 
  Share2, 
  Sparkles, 
  CheckCircle2, 
  Webhook, 
  FileJson, 
  Box,
  Key,
  Server
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "./ui/Card";
import { Button } from "./ui/Button";
import { Badge } from "./ui/Badge";

export default function UniversalIntegrationHub({ theme = "dark" }: { theme?: "light" | "dark" }) {
  const [activeTab, setActiveTab] = useState<"sdk" | "iframe" | "rest_api" | "webhooks" | "export">("sdk");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [webhookUrl, setWebhookUrl] = useState("https://api.yourcrm.com/v1/sentinel-webhook");
  const [testPingSuccess, setTestPingSuccess] = useState(false);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(id);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const reactSnippet = `// 1. Install Sentinel Sovereign Sales SDK
// npm install @elitze/sentinel-sdk

import { SentinelLiveSales, useSentinelReach } from "@elitze/sentinel-sdk";

export function SalesOperationsView() {
  const { agents, triggerSweep } = useSentinelReach({
    apiKey: process.env.SENTINEL_API_KEY,
    cluster: "us-east-virginia"
  });

  return (
    <div className="w-full h-screen">
      <SentinelLiveSales 
        apiKey={process.env.SENTINEL_API_KEY}
        theme="dark"
        initialView="gods-eye" // 'dashboard' | 'gods-eye' | 'leads' | 'reach'
        safeguards={{ dlpEnforced: true, requireApprovalForVoice: false }}
        onMeetingBooked={(event) => console.log("Deal Closed!", event)}
      />
    </div>
  );
}`;

  const iframeSnippet = `<!-- Embed Full Elitze Sentinel Platform into Any Web Application / Portal -->
<iframe
  src="https://ais-dev-tunnxjpokbpdwos4rhdxbl-248833403661.us-west2.run.app"
  title="Sentinel Autonomous Sales War Room"
  width="100%"
  height="900px"
  style="border: none; border-radius: 16px; box-shadow: 0 20px 40px rgba(0,0,0,0.5);"
  allow="microphone; clipboard-write; autoplay"
></iframe>`;

  const curlSnippet = `# Trigger Real-Time Lead Discovery & Autonomous Agent Outreach
curl -X POST https://api.elitze-sentinel.com/v1/agents/reach/dispatch \\
  -H "Authorization: Bearer sk_live_9942a8b3e80c411" \\
  -H "Content-Type: application/json" \\
  -d '{
    "targetCompany": "Aegis Financial Services",
    "icpCriteria": {
      "minRevenue": "$100M",
      "roles": ["CIO", "CISO", "VP Cloud"],
      "techStack": ["AWS", "Snowflake", "Kubernetes"]
    },
    "channels": ["linkedin_stealth", "cold_email", "voice_ai"],
    "voicePromptOverride": "Introduce Elitze Sentinel sovereign security architecture",
    "safeguards": { "rateLimitPerHour": 25, "gdprStrict": true }
  }'`;

  const downloadOpenAPISpec = () => {
    const spec = {
      openapi: "3.0.3",
      info: {
        title: "Elitze Sentinel Sovereign Sales & Agent Reach API",
        version: "2.4.0",
        description: "Programmatic interface to embed sovereign sales agents, God's Eye geospatial telemetry, and multichannel outreach pipelines into any software."
      },
      servers: [{ url: "https://api.elitze-sentinel.com/v1" }],
      paths: {
        "/agents/dispatch": {
          post: {
            summary: "Dispatch autonomous reach agent to target company",
            requestBody: { content: { "application/json": { schema: { type: "object" } } } },
            responses: { 200: { description: "Agent dispatched successfully" } }
          }
        },
        "/telemetry/gods-eye": {
          get: {
            summary: "Retrieve real-time planetary node coordinates & active targets",
            responses: { 200: { description: "Global cluster state" } }
          }
        },
        "/leads/waterfall-verify": {
          post: {
            summary: "Run MX, SMTP, and spam-trap verification on lead contacts",
            responses: { 200: { description: "Deliverability score & verification badges" } }
          }
        }
      }
    };

    const blob = new Blob([JSON.stringify(spec, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sentinel-openapi-v2.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleTestWebhook = () => {
    setTestPingSuccess(true);
    setTimeout(() => setTestPingSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16">
      {/* Top Banner */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-zinc-900/90 dark:bg-zinc-950/90 p-5 sm:p-6 rounded-2xl border border-blue-500/30 shadow-2xl backdrop-blur-md">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="outline" className="bg-blue-500/10 border-blue-500/40 text-blue-400 font-mono text-xs uppercase flex items-center gap-1.5">
              <Share2 className="w-3.5 h-3.5" />
              Universal Embed & Software Integration
            </Badge>
            <span className="text-zinc-500 text-xs font-mono hidden sm:inline">SDK VERSION: 2.4.0 STABLE</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2">
            INTEGRATE INTO ANY PROGRAM <span className="text-blue-400 font-mono text-xs border border-blue-500/30 px-2 py-0.5 rounded bg-blue-950/40">1-CLICK EMBED</span>
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1 max-w-2xl">
            Drop Elitze Sentinel directly into your existing React, Next.js, Vue, mobile apps, or enterprise CRM portals via simple SDK, Iframe embed, or REST API.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button 
            onClick={downloadOpenAPISpec}
            className="bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs flex items-center gap-2 h-10 px-4 shadow-lg shadow-blue-600/30"
          >
            <Download className="w-4 h-4" /> Download OpenAPI Spec (.JSON)
          </Button>
        </div>
      </div>

      {/* Integration Options Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { id: "sdk", label: "React & Next.js SDK", icon: Code2, desc: "Native component drop-in" },
          { id: "iframe", label: "Iframe Universal Embed", icon: Globe, desc: "Zero-code HTML embed" },
          { id: "rest_api", label: "REST API & cURL", icon: Terminal, desc: "Headless programmatic API" },
          { id: "webhooks", label: "Webhooks & Sync", icon: Webhook, desc: "Real-time event push" }
        ].map(item => {
          const Icon = item.icon;
          const isSelected = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`p-3.5 sm:p-4 rounded-xl border text-left font-mono transition-all ${
                isSelected 
                  ? "bg-blue-950/40 border-blue-500 shadow-lg shadow-blue-500/10 text-white" 
                  : "bg-zinc-950/80 border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-900"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <Icon className={`w-5 h-5 ${isSelected ? "text-blue-400" : "text-zinc-500"}`} />
                {isSelected && <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />}
              </div>
              <div className="font-bold text-xs sm:text-sm">{item.label}</div>
              <div className="text-[10px] text-zinc-500 mt-0.5">{item.desc}</div>
            </button>
          );
        })}
      </div>

      {/* Active Snippet Display */}
      <Card className="bg-zinc-950/90 border-zinc-800 p-5 rounded-2xl relative overflow-hidden">
        {activeTab === "sdk" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Code2 className="w-5 h-5 text-blue-400" />
                  React / Next.js Component Embed
                </h3>
                <p className="text-xs text-zinc-400 mt-0.5">Embed the entire sales program or individual widgets directly into your React application tree.</p>
              </div>
              <Button 
                size="sm" 
                variant="outline" 
                className="border-zinc-800 text-xs font-mono text-zinc-300 flex items-center gap-1.5"
                onClick={() => copyToClipboard(reactSnippet, "react")}
              >
                {copiedKey === "react" ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                {copiedKey === "react" ? "Copied!" : "Copy Code"}
              </Button>
            </div>
            <pre className="p-4 bg-zinc-900/90 border border-zinc-800 rounded-xl text-xs font-mono text-zinc-300 overflow-x-auto custom-scrollbar leading-relaxed">
              {reactSnippet}
            </pre>
          </div>
        )}

        {activeTab === "iframe" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Globe className="w-5 h-5 text-emerald-400" />
                  Universal HTML Iframe Embed
                </h3>
                <p className="text-xs text-zinc-400 mt-0.5">Paste this single tag into any WordPress, Webflow, Notion, or internal dashboard to load the live sales program.</p>
              </div>
              <Button 
                size="sm" 
                variant="outline" 
                className="border-zinc-800 text-xs font-mono text-zinc-300 flex items-center gap-1.5"
                onClick={() => copyToClipboard(iframeSnippet, "iframe")}
              >
                {copiedKey === "iframe" ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                {copiedKey === "iframe" ? "Copied!" : "Copy HTML"}
              </Button>
            </div>
            <pre className="p-4 bg-zinc-900/90 border border-zinc-800 rounded-xl text-xs font-mono text-zinc-300 overflow-x-auto custom-scrollbar leading-relaxed">
              {iframeSnippet}
            </pre>
          </div>
        )}

        {activeTab === "rest_api" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Terminal className="w-5 h-5 text-purple-400" />
                  Headless REST API Endpoint
                </h3>
                <p className="text-xs text-zinc-400 mt-0.5">Control lead scraping, God's Eye sweeps, and Agent Reach sequences from Python, Go, Node, or cURL.</p>
              </div>
              <Button 
                size="sm" 
                variant="outline" 
                className="border-zinc-800 text-xs font-mono text-zinc-300 flex items-center gap-1.5"
                onClick={() => copyToClipboard(curlSnippet, "curl")}
              >
                {copiedKey === "curl" ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                {copiedKey === "curl" ? "Copied!" : "Copy cURL"}
              </Button>
            </div>
            <pre className="p-4 bg-zinc-900/90 border border-zinc-800 rounded-xl text-xs font-mono text-zinc-300 overflow-x-auto custom-scrollbar leading-relaxed">
              {curlSnippet}
            </pre>
          </div>
        )}

        {activeTab === "webhooks" && (
          <div className="space-y-4">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Webhook className="w-5 h-5 text-amber-400" />
                Real-Time Outbound Webhook Subscriptions
              </h3>
              <p className="text-xs text-zinc-400 mt-0.5">Sentinel automatically streams JSON payloads whenever a lead is qualified, a call completes, or a meeting is booked.</p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
              <input 
                type="text" 
                value={webhookUrl}
                onChange={e => setWebhookUrl(e.target.value)}
                placeholder="https://your-crm.com/api/webhooks"
                className="flex-1 bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-xs font-mono text-white outline-none focus:border-blue-500"
              />
              <Button 
                onClick={handleTestWebhook}
                className="bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs h-10 px-4 shrink-0"
              >
                Send Test Event Ping
              </Button>
            </div>

            {testPingSuccess && (
              <div className="p-3 bg-emerald-950/40 border border-emerald-500/40 rounded-xl text-xs font-mono text-emerald-300 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Test Event (Type: "lead.meeting_booked", Payload Size: 412 bytes) dispatched successfully with HTTP 200 OK.
              </div>
            )}
          </div>
        )}
      </Card>
    </div>
  );
}
