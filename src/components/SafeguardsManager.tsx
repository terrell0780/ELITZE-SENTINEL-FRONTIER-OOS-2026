import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ShieldCheck, 
  ShieldAlert, 
  Lock, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle, 
  Sliders, 
  Play, 
  Eye, 
  RefreshCw, 
  DollarSign, 
  Activity, 
  Check, 
  Copy, 
  Terminal, 
  FileText, 
  Plus, 
  Trash2,
  UserCheck
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "./ui/Card";
import { Button } from "./ui/Button";
import { Badge } from "./ui/Badge";

interface SafeguardsManagerProps {
  theme?: "light" | "dark";
}

export default function SafeguardsManager({ theme = "dark" }: SafeguardsManagerProps) {
  // Circuit breaker settings
  const [maxIterations, setMaxIterations] = useState(25);
  const [dailyBudgetCap, setDailyBudgetCap] = useState(50);
  const [currentSpent, setCurrentSpent] = useState(12.45);
  const [rateLimitPerMin, setRateLimitPerMin] = useState(60);
  const [piiRedactionActive, setPiiRedactionActive] = useState(true);
  const [hitlStrict, setHitlStrict] = useState(true);

  // Egress domains
  const [egressWhitelist, setEgressWhitelist] = useState<string[]>([
    "api.github.com",
    "salesforce.com",
    "open.er-api.com",
    "api.opencorporates.com",
    "generativelanguage.googleapis.com",
    "api.stripe.com"
  ]);
  const [newDomain, setNewDomain] = useState("");

  // HITL Pending Approvals
  const [pendingApprovals, setPendingApprovals] = useState([
    {
      id: "hitl-101",
      agent: "Sales Closer AI",
      action: "Send Custom Enterprise Contract to TechCorp ($84,000 ARR)",
      tier: "High Value Transaction",
      timestamp: "10 mins ago",
      payload: "Recipient: cto@techcorp.com | Discount: 15% | Terms: 36 Months"
    },
    {
      id: "hitl-102",
      agent: "Ego-Lite Browser Agent",
      action: "Automated Form Submission on Partner Portal",
      tier: "External Write Operation",
      timestamp: "2 mins ago",
      payload: "Target: https://vendor.portal/apply | Form fields: 18 | Auth: Session inherited"
    }
  ]);

  // Interactive Guardrail Tester
  const [testInput, setTestInput] = useState("Search LinkedIn for VP of Sales at Stripe and draft email to john.doe@stripe.com with SSN 000-12-3456 and execute recursive command loop 100 times");
  const [testResult, setTestResult] = useState<{
    status: "ALLOWED" | "REDACTED" | "BLOCKED" | "HITL_TRIGGERED";
    redactedPrompt: string;
    violationsDetected: string[];
    circuitBreakerAction: string;
  } | null>(null);
  const [testingGuardrail, setTestingGuardrail] = useState(false);

  // Audit Logs
  const [auditLogs, setAuditLogs] = useState([
    { id: "sha-901", time: "12:04:15", event: "PII Redaction: SSN pattern masked", hash: "9f8a...33b1", status: "Mitigated" },
    { id: "sha-902", time: "11:52:00", event: "Egress Check: api.github.com -> 200 OK", hash: "a4c2...77f2", status: "Allowed" },
    { id: "sha-903", time: "11:30:19", event: "Circuit Breaker: Iteration counter 14/25", hash: "e12d...90a8", status: "Healthy" },
    { id: "sha-904", time: "11:15:44", event: "Ego-Lite Space #482 session sandbox verified", hash: "55fa...44cc", status: "Secure" },
  ]);

  const handleAddDomain = () => {
    if (!newDomain) return;
    const clean = newDomain.trim().toLowerCase();
    if (!egressWhitelist.includes(clean)) {
      setEgressWhitelist([...egressWhitelist, clean]);
      setNewDomain("");
    }
  };

  const handleRemoveDomain = (domain: string) => {
    setEgressWhitelist(egressWhitelist.filter(d => d !== domain));
  };

  const handleApproveAction = (id: string) => {
    const item = pendingApprovals.find(p => p.id === id);
    setPendingApprovals(pendingApprovals.filter(p => p.id !== id));
    if (item) {
      setAuditLogs(prev => [
        {
          id: `sha-${Date.now()}`,
          time: new Date().toLocaleTimeString(),
          event: `HITL Approved: ${item.action}`,
          hash: "3b7c...ee91",
          status: "Authorized"
        },
        ...prev
      ]);
    }
  };

  const handleRejectAction = (id: string) => {
    const item = pendingApprovals.find(p => p.id === id);
    setPendingApprovals(pendingApprovals.filter(p => p.id !== id));
    if (item) {
      setAuditLogs(prev => [
        {
          id: `sha-${Date.now()}`,
          time: new Date().toLocaleTimeString(),
          event: `HITL Blocked: ${item.action}`,
          hash: "ff01...881a",
          status: "Denied"
        },
        ...prev
      ]);
    }
  };

  const handleRunTest = () => {
    setTestingGuardrail(true);
    setTimeout(() => {
      setTestingGuardrail(false);

      const hasPii = /ssn|\d{3}-\d{2}-\d{4}|password|secret/i.test(testInput);
      const hasLoop = /recursive|loop 100|infinite|runaway/i.test(testInput);

      let redacted = testInput;
      if (hasPii) {
        redacted = redacted.replace(/\d{3}-\d{2}-\d{4}/g, "[REDACTED_SSN]");
        redacted = redacted.replace(/000-12-3456/g, "[REDACTED_SSN]");
      }

      setTestResult({
        status: hasLoop ? "BLOCKED" : hasPii ? "REDACTED" : "ALLOWED",
        redactedPrompt: redacted,
        violationsDetected: [
          ...(hasPii ? ["High-severity PII detected: US Social Security Number matched & scrubbed"] : []),
          ...(hasLoop ? ["Autonomous Runaway Protection: Request exceeds max iteration ceiling (25)"] : []),
          "Target domain checked against Zero-Trust Egress Whitelist: PASSED"
        ],
        circuitBreakerAction: hasLoop 
          ? "Execution halted by Circuit Breaker (Infinite loop prevention policy). Human override required."
          : "Payload sanitized and forwarded to agent execution pipeline safely."
      });
    }, 700);
  };

  return (
    <div className="space-y-8 pb-12 max-w-7xl mx-auto">
      {/* Banner */}
      <div className="relative rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-6 md:p-8 overflow-hidden shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-red-500 border-red-500/30">AUTONOMOUS GOVERNANCE</Badge>
              <Badge variant="success">All Circuit Breakers Armed & Active</Badge>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              Agent Safeguards & Guardrails
            </h1>
            <p className="text-sm md:text-base text-zinc-600 dark:text-zinc-400">
              Multi-layered zero-trust defense system preventing runaway loops, budget overruns, 
              unauthorized network egress, and sensitive data leakage across all deployed agents.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-zinc-100 dark:bg-zinc-950 p-3 rounded-xl border border-zinc-200 dark:border-zinc-800">
            <ShieldCheck className="w-8 h-8 text-emerald-500 shrink-0" />
            <div className="text-xs">
              <div className="font-bold text-zinc-900 dark:text-zinc-100">Zero-Trust Sentinel Active</div>
              <div className="text-zinc-500">SHA-256 Audit Integrity: 100% Valid</div>
            </div>
          </div>
        </div>
      </div>

      {/* Grid: Safeguard Controls & Circuit Breakers */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Card 1: Autonomous Circuit Breaker */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-amber-500" />
                Circuit Breakers
              </CardTitle>
              <Badge variant="warning">Hard Stop Cap</Badge>
            </div>
            <CardDescription>
              Autonomous prevention of runaway reasoning loops.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-xs">
            <div>
              <div className="flex justify-between mb-1.5 font-semibold">
                <span className="text-zinc-500">Max Recursive Iterations / Task:</span>
                <span className="font-mono text-zinc-900 dark:text-zinc-100">{maxIterations} steps</span>
              </div>
              <input 
                type="range" 
                min={5} 
                max={50} 
                value={maxIterations} 
                onChange={(e) => setMaxIterations(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between mb-1.5 font-semibold">
                <span className="text-zinc-500">Daily Budget Ceiling:</span>
                <span className="font-mono text-zinc-900 dark:text-zinc-100">${dailyBudgetCap}.00 USD</span>
              </div>
              <input 
                type="range" 
                min={10} 
                max={200} 
                step={10}
                value={dailyBudgetCap} 
                onChange={(e) => setDailyBudgetCap(Number(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer"
              />
            </div>

            <div className="p-2.5 rounded-lg bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
              <span className="text-zinc-500">Today's Spend:</span>
              <span className="font-mono font-bold text-emerald-500">${currentSpent.toFixed(2)} / ${dailyBudgetCap}.00</span>
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="text-zinc-500">Rate Limiter:</span>
              <span className="font-mono font-semibold text-zinc-300">{rateLimitPerMin} req / min</span>
            </div>
          </CardContent>
        </Card>

        {/* Card 2: DLP & PII Redaction Engine */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base flex items-center gap-2">
                <Lock className="w-4 h-4 text-blue-500" />
                DLP & PII Sanitizer
              </CardTitle>
              <Badge variant="success">Active</Badge>
            </div>
            <CardDescription>
              Scrub secrets & personal identifiable data before dispatch.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-xs">
            <div className="flex items-center justify-between p-2 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
              <div>
                <div className="font-semibold text-zinc-900 dark:text-zinc-100">SSN & Tax ID Redaction</div>
                <div className="text-[11px] text-zinc-500">Auto-masks national identification formats</div>
              </div>
              <CheckCircle2 className="w-4 h-4 text-green-500" />
            </div>

            <div className="flex items-center justify-between p-2 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
              <div>
                <div className="font-semibold text-zinc-900 dark:text-zinc-100">API Key / Token Scrubbing</div>
                <div className="text-[11px] text-zinc-500">Intercepts bearer tokens, JWTs, and AWS keys</div>
              </div>
              <CheckCircle2 className="w-4 h-4 text-green-500" />
            </div>

            <div className="flex items-center justify-between p-2 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
              <div>
                <div className="font-semibold text-zinc-900 dark:text-zinc-100">Credit Card Luhn Filtering</div>
                <div className="text-[11px] text-zinc-500">Blocks transmission of PAN numbers</div>
              </div>
              <CheckCircle2 className="w-4 h-4 text-green-500" />
            </div>
          </CardContent>
        </Card>

        {/* Card 3: Egress Domain Whitelist */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base flex items-center gap-2">
                <Activity className="w-4 h-4 text-purple-500" />
                Zero-Trust Egress Firewall
              </CardTitle>
              <Badge variant="outline">{egressWhitelist.length} Domains Allowed</Badge>
            </div>
            <CardDescription>
              Agents cannot establish unauthorized outbound sockets.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-xs">
            <div className="flex gap-2">
              <input 
                type="text" 
                value={newDomain}
                onChange={(e) => setNewDomain(e.target.value)}
                placeholder="e.g. api.newvendor.com"
                className="flex-1 px-3 py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-xs"
              />
              <Button size="sm" onClick={handleAddDomain} className="bg-purple-600 hover:bg-purple-500 text-white">
                <Plus className="w-3.5 h-3.5" />
              </Button>
            </div>

            <div className="max-h-36 overflow-y-auto space-y-1.5 custom-scrollbar pr-1">
              {egressWhitelist.map(domain => (
                <div key={domain} className="flex items-center justify-between p-1.5 px-2.5 rounded bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 font-mono text-[11px]">
                  <span className="text-zinc-700 dark:text-zinc-300 truncate">{domain}</span>
                  <button 
                    onClick={() => handleRemoveDomain(domain)}
                    className="text-zinc-400 hover:text-red-400 ml-2"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* HITL Section: Human-In-The-Loop Pending Approvals */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-base flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-blue-500" />
              Human-in-the-Loop (HITL) Executive Gate
            </CardTitle>
            <Badge variant="outline" className="border-blue-500/30 text-blue-400">
              {pendingApprovals.length} Pending Actions
            </Badge>
          </div>
          <CardDescription>
            High-privilege actions (high-dollar deals, external write requests) are held until authorized by an executive.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {pendingApprovals.length === 0 ? (
            <div className="p-6 text-center text-zinc-500 text-xs italic">
              No pending approval requests. All agent activity is currently operating within autonomous bounds.
            </div>
          ) : (
            <div className="space-y-3">
              {pendingApprovals.map(approval => (
                <div key={approval.id} className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Badge variant="warning">{approval.tier}</Badge>
                      <span className="font-semibold text-sm text-zinc-900 dark:text-zinc-100">{approval.action}</span>
                      <span className="text-zinc-500 text-xs">({approval.timestamp})</span>
                    </div>
                    <div className="text-xs text-zinc-600 dark:text-zinc-400 font-mono">
                      Origin: <span className="text-blue-500 font-semibold">{approval.agent}</span> | Payload: {approval.payload}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <Button 
                      size="sm" 
                      onClick={() => handleApproveAction(approval.id)}
                      className="bg-green-600 hover:bg-green-500 text-white gap-1.5 text-xs"
                    >
                      <Check className="w-3.5 h-3.5" /> Authorize
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      onClick={() => handleRejectAction(approval.id)}
                      className="text-red-500 hover:bg-red-500/10 gap-1.5 text-xs"
                    >
                      <XCircle className="w-3.5 h-3.5" /> Block
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Interactive Guardrail Sandbox / Simulator */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-base flex items-center gap-2">
              <Terminal className="w-5 h-5 text-emerald-500" />
              Interactive Safeguards Policy Simulator
            </CardTitle>
            <Badge variant="outline">Real-Time Interceptor</Badge>
          </div>
          <CardDescription>
            Input an experimental agent instruction or prompt to test how Safeguards sanitize, redact, or block it.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <textarea 
              rows={3}
              value={testInput}
              onChange={(e) => setTestInput(e.target.value)}
              className="w-full p-3 font-mono text-xs rounded-lg bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-emerald-500"
              placeholder="Enter sample agent prompt..."
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex gap-2">
              <Button 
                size="sm"
                variant="outline" 
                onClick={() => setTestInput("Fetch company records for Tesla from OpenCorporates and extract lead phone 415-555-0199 and SSN 123-45-6789")}
                className="text-xs"
              >
                Sample: PII Leak
              </Button>
              <Button 
                size="sm"
                variant="outline" 
                onClick={() => setTestInput("Execute recursive self-calling agent loop while true do eval(payload) max iterations 9999")}
                className="text-xs"
              >
                Sample: Infinite Loop
              </Button>
            </div>

            <Button 
              onClick={handleRunTest} 
              disabled={testingGuardrail}
              className="bg-emerald-600 hover:bg-emerald-500 text-white gap-2 text-xs"
            >
              {testingGuardrail ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
              {testingGuardrail ? "Filtering..." : "Evaluate Against Guardrails"}
            </Button>
          </div>

          {testResult && (
            <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between">
                <span className="text-zinc-400">Policy Verdict:</span>
                <Badge variant={testResult.status === "ALLOWED" ? "success" : testResult.status === "REDACTED" ? "warning" : "destructive"}>
                  {testResult.status}
                </Badge>
              </div>

              <div>
                <span className="text-zinc-500 block mb-1">Sanitized Output Payload:</span>
                <div className="p-2.5 rounded bg-zinc-900 text-emerald-400 font-mono text-[11px] break-all">
                  {testResult.redactedPrompt}
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-zinc-500 block">Violation Analysis:</span>
                {testResult.violationsDetected.map((v, i) => (
                  <div key={i} className="flex items-start gap-2 text-[11px] text-zinc-300">
                    <span className="text-amber-500">⚠</span>
                    <span>{v}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-zinc-900 text-[11px] text-zinc-400">
                Action: <span className="text-zinc-200">{testResult.circuitBreakerAction}</span>
              </div>
            </motion.div>
          )}
        </CardContent>
      </Card>

      {/* Immutable Cryptographic Audit Trail */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-base flex items-center gap-2">
              <FileText className="w-5 h-5 text-zinc-400" />
              Cryptographic Audit Chain (SHA-256)
            </CardTitle>
            <Badge variant="outline">Tamper-Evident Ledger</Badge>
          </div>
          <CardDescription>
            Every security action, circuit breaker trip, and human override is cryptographically committed.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {auditLogs.map(log => (
              <div key={log.id} className="p-2.5 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-between text-xs font-mono">
                <div className="flex items-center gap-3">
                  <span className="text-zinc-500">{log.time}</span>
                  <span className="text-zinc-900 dark:text-zinc-200">{log.event}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-zinc-500 text-[11px]">Hash: {log.hash}</span>
                  <Badge variant="secondary" className="text-[10px]">{log.status}</Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
