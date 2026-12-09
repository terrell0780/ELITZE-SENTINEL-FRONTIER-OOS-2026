import React, { useState } from "react";
import { motion } from "motion/react";
import { 
  Settings as SettingsIcon, 
  Cpu, 
  ShieldCheck, 
  Save, 
  Check, 
  DollarSign, 
  Bell, 
  Moon, 
  Sun, 
  HardDrive,
  Key,
  Keyboard
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "./ui/Card";
import { Button } from "./ui/Button";
import { Badge } from "./ui/Badge";

interface SettingsViewProps {
  theme?: "light" | "dark";
  toggleTheme?: () => void;
  onOpenShortcuts?: () => void;
}

export default function SettingsView({ theme = "dark", toggleTheme, onOpenShortcuts }: SettingsViewProps) {
  const [orgName, setOrgName] = useState("TrueElitze Digital Sovereign AI");
  const [executiveModel, setExecutiveModel] = useState("gemini-2.5-flash");
  const [fallbackModel, setFallbackModel] = useState("claude-3-5-sonnet");
  const [localLlmEndpoint, setLocalLlmEndpoint] = useState("http://localhost:11434/v1");
  const [enableAirGap, setEnableAirGap] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  return (
    <div className="space-y-8 pb-12 max-w-4xl mx-auto">
      {/* Banner */}
      <div className="relative rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-6 md:p-8 overflow-hidden shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-zinc-500">SYSTEM PREFERENCES</Badge>
              <Badge variant="success">FastAPI / Sovereign Kernel v4.2</Badge>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              System Configuration
            </h1>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Configure multi-model routing, air-gapped on-premise endpoints, and security guardrail defaults.
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Organization & Brain Core */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Cpu className="w-5 h-5 text-blue-500" />
              Executive Brain & Model Routing
            </CardTitle>
            <CardDescription>
              Select default models for reasoning, task decomposition, and local inference fallback.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-xs">
            <div>
              <label className="text-zinc-500 block mb-1 font-semibold uppercase text-[10px]">
                Organization / Sovereign Entity Name
              </label>
              <input 
                type="text" 
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 text-sm font-medium"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-zinc-500 block mb-1 font-semibold uppercase text-[10px]">
                  Primary Executive Model
                </label>
                <select 
                  value={executiveModel}
                  onChange={(e) => setExecutiveModel(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 text-sm"
                >
                  <option value="gemini-2.5-flash">Google Gemini 2.5 Flash (Ultra-Low Latency)</option>
                  <option value="claude-3-5-sonnet">Anthropic Claude 3.5 Sonnet</option>
                  <option value="openai-gpt-4o">OpenAI GPT-4o</option>
                  <option value="deepseek-r1">DeepSeek R1 Sovereign Reasoning</option>
                </select>
              </div>

              <div>
                <label className="text-zinc-500 block mb-1 font-semibold uppercase text-[10px]">
                  Fallback Secondary Engine
                </label>
                <select 
                  value={fallbackModel}
                  onChange={(e) => setFallbackModel(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 text-sm"
                >
                  <option value="claude-3-5-sonnet">Anthropic Claude 3.5 Sonnet</option>
                  <option value="gemini-2.5-flash">Google Gemini 2.5 Flash</option>
                  <option value="llama-3.3-70b">Llama 3.3 70B (Local Ollama / vLLM)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-zinc-500 block mb-1 font-semibold uppercase text-[10px]">
                Private Ollama / vLLM Inference Base URL
              </label>
              <input 
                type="text" 
                value={localLlmEndpoint}
                onChange={(e) => setLocalLlmEndpoint(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 font-mono text-xs"
              />
            </div>

            <div className="pt-2 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
              <div>
                <div className="font-semibold text-zinc-900 dark:text-zinc-200">Enforce Sovereign Air-Gap Mode</div>
                <div className="text-[11px] text-zinc-500">Block all outbound public LLM calls; route 100% locally via Ollama</div>
              </div>
              <input 
                type="checkbox" 
                checked={enableAirGap}
                onChange={(e) => setEnableAirGap(e.target.checked)}
                className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500"
              />
            </div>
          </CardContent>
        </Card>

        {/* Security & Safeguards Defaults */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-500" />
              Runtime Safeguards & Circuit Breakers
            </CardTitle>
            <CardDescription>
              Autonomous protection parameters applied across all agents.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-xs">
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
              <div>
                <div className="font-semibold text-zinc-900 dark:text-zinc-100">Automatic PII & Token Masking</div>
                <div className="text-zinc-500 text-[11px]">Scrub credit cards, SSNs, and bearer secrets prior to logging</div>
              </div>
              <Badge variant="success">Enabled</Badge>
            </div>

            <div className="flex items-center justify-between p-2.5 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
              <div>
                <div className="font-semibold text-zinc-900 dark:text-zinc-100">Ego-Lite Session Isolation</div>
                <div className="text-zinc-500 text-[11px]">Each browser automation task spawns in dedicated ephemeral Space</div>
              </div>
              <Badge variant="success">Enabled</Badge>
            </div>
          </CardContent>
          <CardFooter className="border-t border-zinc-200 dark:border-zinc-800 pt-4 flex justify-end">
            <Button type="submit" className="bg-blue-600 hover:bg-blue-500 text-white gap-2">
              {savedSuccess ? <Check className="w-4 h-4 text-green-300" /> : <Save className="w-4 h-4" />}
              {savedSuccess ? "Saved Successfully!" : "Save System Preferences"}
            </Button>
          </CardFooter>
        </Card>

        {/* Keyboard Shortcuts Cheat Sheet */}
        <Card className="border-blue-500/30 bg-gradient-to-r from-blue-950/20 via-indigo-950/15 to-transparent">
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <CardTitle className="text-base flex items-center gap-2">
                  <Keyboard className="w-5 h-5 text-blue-400" />
                  Keyboard Shortcuts & Hotkey Controls
                </CardTitle>
                <CardDescription>
                  Accelerate your workflow with full keyboard navigation, global search crawler, and instant agent triggers.
                </CardDescription>
              </div>

              <Button
                type="button"
                onClick={onOpenShortcuts}
                className="bg-blue-600 hover:bg-blue-500 text-white text-xs px-4 py-2 rounded-xl flex items-center gap-2 shrink-0 cursor-pointer shadow-md shadow-blue-500/20"
              >
                <Keyboard className="w-4 h-4" />
                <span>Open Shortcuts Cheat Sheet</span>
                <kbd className="px-1.5 py-0.5 rounded bg-blue-700 text-white text-[10px] font-mono">?</kbd>
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-3 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div className="p-3 rounded-xl bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 space-y-1">
                <div className="font-semibold text-zinc-900 dark:text-zinc-100 flex items-center justify-between">
                  <span>Command Palette & Crawler</span>
                  <kbd className="px-1.5 py-0.5 rounded bg-zinc-200 dark:bg-zinc-800 font-mono text-[10px]">Ctrl+K</kbd>
                </div>
                <p className="text-[11px] text-zinc-500">Crawl 8 connected agents, documentation, and execute actions.</p>
              </div>

              <div className="p-3 rounded-xl bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 space-y-1">
                <div className="font-semibold text-zinc-900 dark:text-zinc-100 flex items-center justify-between">
                  <span>Quick Navigation</span>
                  <kbd className="px-1.5 py-0.5 rounded bg-zinc-200 dark:bg-zinc-800 font-mono text-[10px]">G then D / O / G</kbd>
                </div>
                <p className="text-[11px] text-zinc-500">Switch between Dashboard, Orchestrator, and God's Eye instantly.</p>
              </div>

              <div className="p-3 rounded-xl bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 space-y-1">
                <div className="font-semibold text-zinc-900 dark:text-zinc-100 flex items-center justify-between">
                  <span>Emergency Kill Switch</span>
                  <kbd className="px-1.5 py-0.5 rounded bg-zinc-200 dark:bg-zinc-800 font-mono text-[10px]">Alt+K</kbd>
                </div>
                <p className="text-[11px] text-zinc-500">Instantly freeze all active background agents and egress traffic.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
}
