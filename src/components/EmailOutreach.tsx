import { useState } from "react";
import { motion } from "motion/react";
import { 
  Globe, 
  Mail, 
  Send, 
  Sparkles, 
  Clock, 
  CheckCircle2, 
  TrendingUp, 
  Play, 
  Pause, 
  Edit3, 
  Copy, 
  Eye, 
  Users, 
  Layers
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "./ui/Card";
import { Button } from "./ui/Button";
import { Badge } from "./ui/Badge";

export default function EmailOutreach() {
  const [activeStep, setActiveStep] = useState(1);
  const [sequenceStatus, setSequenceStatus] = useState<"Running" | "Paused">("Running");
  const [testSent, setTestSent] = useState(false);

  const [template, setTemplate] = useState({
    subject: "Accelerating {{companyName}}'s AI Agent Mesh with Zero-Trust Safeguards",
    body: `Hi {{firstName}},

I noticed {{companyName}} has been expanding cloud infrastructure initiatives and evaluating autonomous agent deployments.

We built ELITZE SENTINEL specifically for enterprise teams that need:
1. Browser automation via Ego-Lite running in isolated user spaces (inheriting credentials without re-auth).
2. Deep artifact & API schema extraction with REA MCP engines.
3. Strict circuit breakers, zero-trust egress filters, and tamper-proof SHA-256 audit trails.

Would 15 minutes this Thursday or Friday work to preview our private deployment benchmark?

Best regards,
Terrell Hall
TrueElitze Digital Sovereign AI`
  });

  const steps = [
    { num: 1, name: "Initial Pitch", delay: "Immediate", openRate: "72.4%", replyRate: "28.1%" },
    { num: 2, name: "Case Study & REA Benchmark", delay: "3 Days Later", openRate: "64.8%", replyRate: "19.5%" },
    { num: 3, name: "Executive Breakup / Final Touch", delay: "7 Days Later", openRate: "52.0%", replyRate: "12.3%" }
  ];

  const handleSendTest = () => {
    setTestSent(true);
    setTimeout(() => setTestSent(false), 2500);
  };

  return (
    <div className="space-y-8 pb-12 max-w-7xl mx-auto">
      {/* Banner */}
      <div className="relative rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-6 md:p-8 overflow-hidden shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-blue-500 border-blue-500/30">AUTONOMOUS OUTREACH</Badge>
              <Badge variant={sequenceStatus === "Running" ? "success" : "secondary"}>
                Sequence {sequenceStatus}
              </Badge>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              Multi-Touch Sales Cadence
            </h1>
            <p className="text-sm md:text-base text-zinc-600 dark:text-zinc-400">
              Personalized cold email & LinkedIn sequences dispatched with real-time deliverability checks and automatic reply categorization.
            </p>
          </div>

          <div className="flex gap-2">
            <Button 
              variant="outline" 
              onClick={() => setSequenceStatus(sequenceStatus === "Running" ? "Paused" : "Running")}
              className="gap-2"
            >
              {sequenceStatus === "Running" ? <Pause className="w-4 h-4 text-amber-500" /> : <Play className="w-4 h-4 text-green-500" />}
              {sequenceStatus === "Running" ? "Pause Cadence" : "Resume Cadence"}
            </Button>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-zinc-200 dark:border-zinc-800 text-xs">
          <div>
            <span className="text-zinc-500">Total Enrolled:</span>
            <div className="text-lg font-bold text-zinc-900 dark:text-zinc-100">1,480 Prospects</div>
          </div>
          <div>
            <span className="text-zinc-500">Average Open Rate:</span>
            <div className="text-lg font-bold text-emerald-500">68.2% (Industry: 21%)</div>
          </div>
          <div>
            <span className="text-zinc-500">Positive Reply Rate:</span>
            <div className="text-lg font-bold text-blue-500">23.8%</div>
          </div>
          <div>
            <span className="text-zinc-500">Meetings Booked:</span>
            <div className="text-lg font-bold text-purple-500">42 Calls</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sequence Steps */}
        <div className="lg:col-span-1 space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Layers className="w-4 h-4 text-blue-500" />
                Cadence Steps
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {steps.map(s => (
                <button
                  key={s.num}
                  onClick={() => setActiveStep(s.num)}
                  className={`w-full text-left p-3 rounded-xl border text-xs transition-all ${
                    activeStep === s.num 
                      ? "bg-blue-500/10 border-blue-500 text-blue-600 dark:text-blue-300" 
                      : "bg-zinc-50 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"
                  }`}
                >
                  <div className="flex items-center justify-between font-semibold">
                    <span>Step {s.num}: {s.name}</span>
                    <Badge variant="outline" className="text-[10px] py-0">{s.delay}</Badge>
                  </div>
                  <div className="flex justify-between mt-2 text-[11px] opacity-80 font-mono">
                    <span>Open: {s.openRate}</span>
                    <span>Reply: {s.replyRate}</span>
                  </div>
                </button>
              ))}
            </CardContent>
          </Card>

          {/* Dynamic Variables Badge */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">
                Available Dynamic Tokens
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-1.5 text-[11px] font-mono">
              {["{{firstName}}", "{{companyName}}", "{{title}}", "{{industry}}", "{{intentSignal}}"].map(t => (
                <span key={t} className="px-2 py-1 rounded bg-zinc-100 dark:bg-zinc-800 text-blue-500 border border-zinc-200 dark:border-zinc-700">
                  {t}
                </span>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Email Editor & Live Preview */}
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Mail className="w-5 h-5 text-blue-500" />
                    Step {activeStep} Email Copy
                  </CardTitle>
                  <CardDescription>
                    Sentinel AI automatically customizes this template for each recipient.
                  </CardDescription>
                </div>
                <Button 
                  onClick={handleSendTest} 
                  disabled={testSent}
                  className="bg-blue-600 hover:bg-blue-500 text-white gap-2 text-xs"
                >
                  {testSent ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Send className="w-3.5 h-3.5" />}
                  {testSent ? "Test Sent to Your Inbox!" : "Send Test to Self"}
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4 text-xs">
              <div>
                <label className="text-zinc-500 block mb-1 font-semibold uppercase text-[10px]">
                  Subject Line
                </label>
                <input 
                  type="text" 
                  value={template.subject}
                  onChange={(e) => setTemplate({ ...template, subject: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 font-medium"
                />
              </div>

              <div>
                <label className="text-zinc-500 block mb-1 font-semibold uppercase text-[10px]">
                  Email Body (Markdown / Plain Text)
                </label>
                <textarea 
                  rows={10}
                  value={template.body}
                  onChange={(e) => setTemplate({ ...template, body: e.target.value })}
                  className="w-full p-3 font-sans text-xs rounded-lg bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none custom-scrollbar leading-relaxed"
                />
              </div>
            </CardContent>
            <CardFooter className="border-t border-zinc-200 dark:border-zinc-800 pt-3 flex justify-between text-xs text-zinc-500">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                Spam Score: 0.2 / 10 (Clean Deliverability)
              </span>
              <span>SPF / DKIM / DMARC: Verified</span>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
