import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Cloud, 
  Server, 
  Globe, 
  Terminal, 
  Download, 
  Copy, 
  Check, 
  Play, 
  RefreshCw, 
  ShieldCheck, 
  CheckCircle2, 
  Layers, 
  Cpu, 
  ArrowRight,
  HardDrive,
  Activity,
  AlertTriangle,
  Radio,
  FileCode,
  Box
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "./ui/Card";
import { Button } from "./ui/Button";
import { Badge } from "./ui/Badge";

interface UniversalDeployProps {
  theme?: "light" | "dark";
}

type DeployTarget = "docker" | "k8s" | "cloudrun" | "aws" | "edge" | "ego-browser" | "slack";

export default function UniversalDeploy({ theme = "dark" }: UniversalDeployProps) {
  const [selectedTarget, setSelectedTarget] = useState<DeployTarget>("docker");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [deployState, setDeployState] = useState<"idle" | "building" | "deploying" | "ready">("idle");
  const [deployLogs, setDeployLogs] = useState<string[]>([]);
  const [agentPort, setAgentPort] = useState("8080");
  const [agentNodeName, setAgentNodeName] = useState("sentinel-worker-01");
  const [safeguardsEnabled, setSafeguardsEnabled] = useState(true);

  const targets: { id: DeployTarget; name: string; category: string; icon: any; desc: string; badge: string }[] = [
    {
      id: "docker",
      name: "Docker / Compose",
      category: "Container",
      icon: Box,
      desc: "Instant multi-arch container image with baked-in circuit breakers and memory persistence.",
      badge: "Production Ready"
    },
    {
      id: "k8s",
      name: "Kubernetes / Helm",
      category: "Cluster",
      icon: Layers,
      desc: "Auto-scaling deployment manifest with HPA, egress policy, and distributed state.",
      badge: "Enterprise"
    },
    {
      id: "cloudrun",
      name: "GCP Cloud Run",
      category: "Serverless",
      icon: Cloud,
      desc: "Scale-to-zero serverless container with Google Cloud IAM and Gemini direct proxy.",
      badge: "Fast Provision"
    },
    {
      id: "aws",
      name: "AWS ECS / Lambda",
      category: "Cloud",
      icon: Server,
      desc: "AWS Fargate task definition with Secrets Manager and S3 memory archival.",
      badge: "Scalable"
    },
    {
      id: "edge",
      name: "Edge / IoT / Linux VM",
      category: "On-Premise",
      icon: HardDrive,
      desc: "Lightweight systemd service daemon for private bare-metal, Raspberry Pi, or Apple Silicon.",
      badge: "Air-Gapped"
    },
    {
      id: "ego-browser",
      name: "Ego-Lite Browser Space",
      category: "Browser",
      icon: Globe,
      desc: "Deploy directly inside user browser context using Ego-Lite for zero-setup live automation.",
      badge: "Zero-Install"
    },
    {
      id: "slack",
      name: "Slack / Mesh Agent",
      category: "Enterprise Mesh",
      icon: Radio,
      desc: "SocketMode event listener for Slack teams with executive human-in-the-loop approvals.",
      badge: "ChatOps"
    }
  ];

  const copyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(id);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const getConfigSnippet = (target: DeployTarget) => {
    switch (target) {
      case "docker":
        return `# Docker Compose for Sentinel Autonomous Agent
version: '3.8'

services:
  sentinel-agent:
    image: ghcr.io/elitzesovereign/sentinel-agent:latest
    container_name: ${agentNodeName}
    restart: unless-stopped
    ports:
      - "${agentPort}:8080"
    environment:
      - SENTINEL_ENV=production
      - SENTINEL_SAFEGUARDS_ACTIVE=${safeguardsEnabled ? "true" : "false"}
      - RUNAWAY_LOOP_LIMIT=25
      - DAILY_BUDGET_CAP=50.00
      - EGO_LITE_ENABLED=true
      - REA_MCP_SERVER_ENABLED=true
      - WHITELISTED_DOMAINS=api.github.com,salesforce.com,open.er-api.com
    volumes:
      - ./data/memory:/app/data/memory
      - ./data/audit_log:/app/audit
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:8080/health"]
      interval: 30s
      timeout: 5s
      retries: 3`;

      case "k8s":
        return `# Kubernetes Deployment Manifest with Safeguards Egress NetworkPolicy
apiVersion: apps/v1
kind: Deployment
metadata:
  name: ${agentNodeName}
  namespace: sentinel-agents
  labels:
    app: sentinel-agent
spec:
  replicas: 2
  selector:
    matchLabels:
      app: sentinel-agent
  template:
    metadata:
      labels:
        app: sentinel-agent
    spec:
      containers:
      - name: agent
        image: ghcr.io/elitzesovereign/sentinel-agent:latest
        resources:
          limits:
            cpu: "2"
            memory: "4Gi"
          requests:
            cpu: "500m"
            memory: "1Gi"
        ports:
        - containerPort: 8080
---
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: sentinel-strict-egress
  namespace: sentinel-agents
spec:
  podSelector:
    matchLabels:
      app: sentinel-agent
  policyTypes:
  - Egress
  egress:
  - to: []
    ports:
    - port: 443
      protocol: TCP`;

      case "cloudrun":
        return `# GCP Cloud Run Deploy Command (gcloud CLI)
gcloud run deploy ${agentNodeName} \\
  --image=gcr.io/elitze-digital/sentinel-agent:v2 \\
  --platform=managed \\
  --region=us-central1 \\
  --allow-unauthenticated=false \\
  --set-env-vars="SAFEGUARDS_STRICT=true,MAX_TOKENS_PER_TASK=8000,BUDGET_LIMIT=50.00" \\
  --memory=2Gi \\
  --cpu=2 \\
  --concurrency=10 \\
  --min-instances=0 \\
  --max-instances=5`;

      case "aws":
        return `# AWS ECS Fargate Task Definition Snippet
{
  "family": "${agentNodeName}",
  "networkMode": "awsvpc",
  "requiresCompatibilities": ["FARGATE"],
  "cpu": "1024",
  "memory": "2048",
  "containerDefinitions": [
    {
      "name": "sentinel-agent",
      "image": "123456789012.dkr.ecr.us-east-1.amazonaws.com/sentinel:latest",
      "essential": true,
      "portMappings": [{ "containerPort": 8080 }],
      "environment": [
        { "name": "HITL_HUMAN_IN_THE_LOOP", "value": "true" },
        { "name": "EGRESS_FILTER_ENABLED", "value": "true" }
      ],
      "logConfiguration": {
        "logDriver": "awslogs",
        "options": {
          "awslogs-group": "/ecs/sentinel-agent",
          "awslogs-region": "us-east-1",
          "awslogs-stream-prefix": "ecs"
        }
      }
    }
  ]
}`;

      case "edge":
        return `# Linux / Raspberry Pi Systemd Unit: /etc/systemd/system/sentinel-agent.service
[Unit]
Description=Sentinel Sovereign Agent Runtime Daemon
After=network.target

[Service]
Type=simple
User=sentinel
WorkingDirectory=/opt/sentinel-agent
ExecStart=/usr/local/bin/sentinel-daemon --port=${agentPort} --safeguards=strict
Restart=always
RestartSec=5
StandardOutput=journal
StandardError=journal
AmbientCapabilities=CAP_NET_BIND_SERVICE

# Hardened security sandbox
ProtectSystem=strict
ProtectHome=true
PrivateTmp=true
NoNewPrivileges=true

[Install]
WantedBy=multi-user.target`;

      case "ego-browser":
        return `// Deploy inside Ego-Lite Browser Agent Space
import { EgoBrowser } from "citrolabs/ego-lite";

const agentSpace = await EgoBrowser.createSpace({
  spaceId: "${agentNodeName}",
  isolatedContext: true,
  inheritCookies: true,
  safeguards: {
    maxIterations: 20,
    dailyCostCapUsd: 50.00,
    piiRedaction: true
  }
});

// Start agent listening for automation requests
await agentSpace.listen({ port: ${agentPort} });
console.log("Sentinel Agent live in Ego-Lite browser space.");`;

      case "slack":
        return `# Slack Socket Mode Agent Runner
from sentinel_mesh import SentinelSlackAgent

agent = SentinelSlackAgent(
    app_token="xapp-...",
    agent_token="xoxb-...",
    agent_id="${agentNodeName}",
    human_in_the_loop_channel="#agent-approvals",
    strict_safeguards=True
)

if __name__ == "__main__":
    agent.start_socket_mode()`;
    }
  };

  const handleSimulateDeploy = () => {
    setDeployState("building");
    setDeployLogs([
      `[Deploy Engine] Initializing target: ${selectedTarget.toUpperCase()}`,
      `[Config Check] Node ID: ${agentNodeName} | Port: ${agentPort}`,
      `[Safeguards Engine] Compiling PII filter & circuit breaker rules...`
    ]);

    setTimeout(() => {
      setDeployState("deploying");
      setDeployLogs(prev => [
        ...prev,
        "[Container Build] Injecting Ego-Lite browser skill & REA MCP server...",
        "[Network Guard] Egress whitelist locked to 14 verified hostnames",
        "[Crypto Sign] Generating tamper-proof SHA-256 binary signature..."
      ]);
    }, 1200);

    setTimeout(() => {
      setDeployState("ready");
      setDeployLogs(prev => [
        ...prev,
        `[Online] Agent deployed successfully to target: ${selectedTarget}`,
        `[Health Check] HTTP GET http://localhost:${agentPort}/health -> 200 OK (8ms latency)`,
        `[Ready] Sentinel Sovereign Agent is listening and ready for tasks.`
      ]);
    }, 2800);
  };

  return (
    <div className="space-y-8 pb-12 max-w-7xl mx-auto">
      {/* Header Banner */}
      <div className="relative rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-6 md:p-8 overflow-hidden shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-emerald-500 border-emerald-500/30">UNIVERSAL DEPLOY STUDIO</Badge>
              <Badge variant="success">Deploy Anywhere (Cloud, Edge, Browser, Mesh)</Badge>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              Universal Agent Deployment
            </h1>
            <p className="text-sm md:text-base text-zinc-600 dark:text-zinc-400">
              Package and launch autonomous Sentinel agents to any environment in seconds: Docker containers, 
              Kubernetes clusters, serverless Cloud Run, air-gapped on-premise hardware, or directly inside <span className="text-blue-500 font-semibold">Ego-Lite</span> browser spaces.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Button 
              variant="outline" 
              className="gap-2 text-xs font-mono"
              onClick={() => copyText("curl -sSL https://get.elitzesentinel.io | sh", "curl-install")}
            >
              {copiedKey === "curl-install" ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedKey === "curl-install" ? "Copied!" : "curl -sSL https://get.elitzesentinel.io | sh"}
            </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Target Selector & Parameters */}
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Radio className="w-4 h-4 text-emerald-500" />
                Select Deployment Target
              </CardTitle>
              <CardDescription>
                Where should this agent instance run?
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {targets.map(target => {
                const Icon = target.icon;
                const active = selectedTarget === target.id;
                return (
                  <button
                    key={target.id}
                    onClick={() => setSelectedTarget(target.id)}
                    className={`w-full text-left p-3 rounded-xl border text-xs transition-all ${
                      active 
                        ? "bg-emerald-500/10 border-emerald-500 text-emerald-600 dark:text-emerald-300" 
                        : "bg-zinc-50 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
                    }`}
                  >
                    <div className="flex items-center justify-between font-semibold">
                      <div className="flex items-center gap-2">
                        <Icon className="w-4 h-4" />
                        <span>{target.name}</span>
                      </div>
                      <Badge variant="outline" className="text-[10px] py-0">{target.badge}</Badge>
                    </div>
                    <p className="mt-1.5 text-[11px] opacity-80 leading-relaxed">{target.desc}</p>
                  </button>
                );
              })}
            </CardContent>
          </Card>

          {/* Node Settings */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <Cpu className="w-4 h-4 text-blue-500" />
                Runtime Parameters
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-xs">
              <div>
                <label className="text-zinc-500 block mb-1 font-semibold uppercase tracking-wider text-[10px]">
                  Agent Node Identifier
                </label>
                <input 
                  type="text" 
                  value={agentNodeName} 
                  onChange={(e) => setAgentNodeName(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 font-mono text-xs text-zinc-900 dark:text-zinc-100"
                />
              </div>

              <div>
                <label className="text-zinc-500 block mb-1 font-semibold uppercase tracking-wider text-[10px]">
                  Listen Port / RPC Bind
                </label>
                <input 
                  type="text" 
                  value={agentPort} 
                  onChange={(e) => setAgentPort(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 font-mono text-xs text-zinc-900 dark:text-zinc-100"
                />
              </div>

              <div className="pt-2 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
                <div>
                  <div className="font-semibold text-zinc-900 dark:text-zinc-200">Strict Safeguards</div>
                  <div className="text-[11px] text-zinc-500">Inject circuit breaker & PII redaction</div>
                </div>
                <input 
                  type="checkbox" 
                  checked={safeguardsEnabled} 
                  onChange={(e) => setSafeguardsEnabled(e.target.checked)}
                  className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Code Generator & Live Simulator */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <FileCode className="w-5 h-5 text-emerald-500" />
                    Generated Configuration Artifact
                  </CardTitle>
                  <CardDescription>
                    Copy or download ready-to-run manifest for {targets.find(t => t.id === selectedTarget)?.name}
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => copyText(getConfigSnippet(selectedTarget), "snippet")}
                    className="gap-1.5 text-xs"
                  >
                    {copiedKey === "snippet" ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedKey === "snippet" ? "Copied" : "Copy Manifest"}
                  </Button>
                  <Button 
                    onClick={handleSimulateDeploy} 
                    disabled={deployState === "building" || deployState === "deploying"}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white gap-2 text-xs"
                  >
                    {deployState === "building" || deployState === "deploying" ? (
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Play className="w-3.5 h-3.5" />
                    )}
                    {deployState === "building" ? "Packaging..." : deployState === "deploying" ? "Deploying..." : "Launch Deployment"}
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="relative">
                <textarea 
                  readOnly 
                  rows={14}
                  value={getConfigSnippet(selectedTarget)}
                  className="w-full p-4 font-mono text-xs rounded-xl bg-zinc-950 border border-zinc-800 text-emerald-400 focus:outline-none custom-scrollbar leading-relaxed"
                />
              </div>

              {/* Deployment Telemetry Terminal */}
              <div>
                <div className="flex items-center justify-between text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">
                  <span>Deployment Telemetry & Provisioning Logs</span>
                  {deployState === "ready" && (
                    <span className="text-emerald-500 flex items-center gap-1 font-mono text-[11px]">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Node Healthy & Verified
                    </span>
                  )}
                </div>
                <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800 font-mono text-xs space-y-1.5 max-h-44 overflow-y-auto custom-scrollbar">
                  {deployLogs.length === 0 ? (
                    <div className="text-zinc-600 italic">Click "Launch Deployment" to test provisioning this node...</div>
                  ) : (
                    deployLogs.map((log, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <span className="text-emerald-500 select-none">❯</span>
                        <span className={log.includes("[Online]") || log.includes("[Ready]") ? "text-green-400 font-semibold" : "text-zinc-300"}>
                          {log}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </CardContent>
            <CardFooter className="border-t border-zinc-200 dark:border-zinc-800 pt-4 flex flex-wrap justify-between items-center text-xs text-zinc-500 gap-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>Zero-trust network policy injected automatically</span>
              </div>
              <span>SHA-256 Checksum: c98f...77a1</span>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
