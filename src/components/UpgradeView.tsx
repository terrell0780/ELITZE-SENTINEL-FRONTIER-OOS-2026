import { useState } from "react";
import { motion } from "motion/react";
import { 
  Rocket, 
  Check, 
  Sparkles, 
  ShieldCheck, 
  Zap, 
  Server, 
  Globe, 
  Cpu, 
  ArrowRight,
  Copy,
  Mail,
  CreditCard
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "./ui/Card";
import { Button } from "./ui/Button";
import { Badge } from "./ui/Badge";

export default function UpgradeView() {
  const [annualBilling, setAnnualBilling] = useState(true);
  const [upgradedTier, setUpgradedTier] = useState<string | null>("enterprise");

  const plans = [
    {
      id: "pro",
      name: "Autonomous Pro",
      price: annualBilling ? 79 : 99,
      period: "/ month",
      desc: "For high-velocity individual sales operators and tech founders.",
      features: [
        "Up to 5 Active Agent Mesh nodes",
        "Ego-Lite browser automation (5 Spaces)",
        "REA MCP schema decompiler",
        "Public-APIs direct connectors",
        "5,000 monthly lead enrichments",
        "Email cadence sequencer"
      ],
      highlight: false
    },
    {
      id: "enterprise",
      name: "Sovereign Enterprise",
      price: annualBilling ? 399 : 499,
      period: "/ month",
      desc: "Full air-gapped sovereign operating system with dedicated compute.",
      features: [
        "Unlimited Agent Mesh nodes",
        "Universal Deployment (Docker, K8s, Cloud Run, Edge)",
        "Ego-Lite browser spaces with cookie inheritance",
        "REA MCP server with deep AST decompilation",
        "Zero-Trust Egress Whitelist & Circuit Breakers",
        "Human-in-the-Loop executive gate",
        "Tamper-proof SHA-256 audit ledger",
        "24/7 Dedicated Sovereign Engineer Support"
      ],
      highlight: true
    }
  ];

  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div className="space-y-8 pb-12 max-w-5xl mx-auto font-sans">
      {/* Banner */}
      <div className="relative rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-6 md:p-8 overflow-hidden shadow-xs text-center">
        <div className="max-w-2xl mx-auto space-y-3">
          <Badge variant="outline" className="text-blue-500 border-blue-500/30">ELITZE SENTINEL EDITIONS</Badge>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
            Scale Your Autonomous Agent Mesh
          </h1>
          <p className="text-sm md:text-base text-zinc-600 dark:text-zinc-400">
            Deploy sovereign intelligence anywhere with zero third-party platform lock-in.
          </p>

          {/* Billing Switch */}
          <div className="flex items-center justify-center gap-3 pt-2">
            <span className={`text-xs ${!annualBilling ? "font-bold text-zinc-900 dark:text-zinc-100" : "text-zinc-500"}`}>
              Monthly
            </span>
            <button
              onClick={() => setAnnualBilling(!annualBilling)}
              className="w-12 h-6 rounded-full bg-zinc-200 dark:bg-zinc-800 p-1 flex items-center transition-colors"
            >
              <div className={`w-4 h-4 rounded-full bg-blue-600 transition-transform ${annualBilling ? "translate-x-6" : ""}`} />
            </button>
            <span className={`text-xs ${annualBilling ? "font-bold text-zinc-900 dark:text-zinc-100" : "text-zinc-500"}`}>
              Annual <span className="text-emerald-500 font-bold">(Save 20%)</span>
            </span>
          </div>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {plans.map(plan => {
          const isCurrent = upgradedTier === plan.id;
          return (
            <Card 
              key={plan.id}
              className={`flex flex-col justify-between relative rounded-2xl ${
                plan.highlight 
                  ? "border-blue-500 dark:border-blue-500 shadow-lg dark:shadow-blue-950/20" 
                  : "border-zinc-200 dark:border-zinc-800"
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge variant="default" className="bg-blue-600 text-white font-semibold">
                    CURRENT SOVEREIGN TIER
                  </Badge>
                </div>
              )}

              <CardHeader className="pt-6">
                <CardTitle className="text-xl">{plan.name}</CardTitle>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-zinc-900 dark:text-zinc-50">${plan.price}</span>
                  <span className="text-xs text-zinc-500">{plan.period}</span>
                </div>
                <CardDescription className="text-xs mt-2">{plan.desc}</CardDescription>
              </CardHeader>

              <CardContent className="space-y-3 pt-4 border-t border-zinc-100 dark:border-zinc-800">
                <div className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">Included Capabilities</div>
                {plan.features.map(f => (
                  <div key={f} className="flex items-start gap-2.5 text-xs text-zinc-700 dark:text-zinc-300">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </div>
                ))}
              </CardContent>

              <CardFooter className="pt-4 border-t border-zinc-100 dark:border-zinc-800">
                <Button 
                  className={`w-full text-xs font-semibold ${
                    plan.highlight 
                      ? "bg-blue-600 hover:bg-blue-500 text-white" 
                      : "bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-200"
                  }`}
                  onClick={() => setUpgradedTier(plan.id)}
                >
                  {isCurrent ? "Active Plan" : "Switch to " + plan.name}
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>

      {/* Official Interac e-Transfer & Direct Settlement Card */}
      <div className="max-w-4xl mx-auto rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 md:p-8 space-y-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800 pb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-emerald-500" />
              <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
                Direct Interac e-Transfer & Enterprise Invoicing
              </h2>
            </div>
            <p className="text-xs text-zinc-500 font-sans">
              Instant license key issuance and custom corporate cluster provisioning upon e-Transfer confirmation.
            </p>
          </div>
          <span className="self-start md:self-auto px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-mono font-bold">
            Zero Platform Fees
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Interac e-Transfer Box */}
          <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold font-mono text-zinc-400 uppercase tracking-wider">
                Interac e-Transfer Recipient
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500 font-bold">
                Auto-Deposit Ready
              </span>
            </div>
            <div className="flex items-center justify-between bg-white dark:bg-zinc-950 p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 font-mono text-sm">
              <span className="font-extrabold text-emerald-600 dark:text-emerald-400">
                terrell0780@gmail.com
              </span>
              <button
                onClick={() => copyToClipboard("terrell0780@gmail.com", "etransfer")}
                className="p-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 transition"
                title="Copy e-Transfer Email"
              >
                {copiedField === "etransfer" ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
            <p className="text-[11px] text-zinc-500">
              Please include your organization name or license tier in the transfer memo.
            </p>
          </div>

          {/* Sole Official Contact Box */}
          <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold font-mono text-zinc-400 uppercase tracking-wider">
                Sole Official Contact Email
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/10 text-blue-500 font-bold">
                Priority Dispatch
              </span>
            </div>
            <div className="flex items-center justify-between bg-white dark:bg-zinc-950 p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 font-mono text-sm">
              <span className="font-extrabold text-blue-600 dark:text-blue-400">
                tsh_cook@hotmail.com
              </span>
              <button
                onClick={() => copyToClipboard("tsh_cook@hotmail.com", "contact")}
                className="p-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 transition"
                title="Copy Contact Email"
              >
                {copiedField === "contact" ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
            <p className="text-[11px] text-zinc-500">
              Only authorized contact channel for enterprise inquiries, agreements, and support.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
