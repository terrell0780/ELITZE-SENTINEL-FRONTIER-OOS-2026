import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Radio, 
  Send, 
  Mail, 
  Phone, 
  Linkedin, 
  MessageSquare, 
  Globe, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldCheck, 
  Sparkles, 
  Zap, 
  Play, 
  Pause, 
  RotateCcw, 
  TrendingUp, 
  Layers, 
  Bot, 
  Users, 
  Activity, 
  Clock, 
  Sliders, 
  ArrowRight,
  Headphones,
  Mic,
  ChevronRight,
  Filter
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "./ui/Card";
import { Button } from "./ui/Button";
import { Badge } from "./ui/Badge";
import AgtMergerCommsLog from "./AgtMergerCommsLog";
import GitHubIntegrationPanel from "./GitHubIntegrationPanel";

interface ChannelConfig {
  id: string;
  name: string;
  type: "email" | "linkedin" | "voice" | "sms" | "webform";
  icon: any;
  status: "active" | "warming" | "throttled" | "paused";
  healthScore: number;
  monthlyQuota: string;
  deliveryRate: string;
  responseRate: string;
  activeAgents: number;
  safeguardMode: string;
}

interface ReachSequenceStep {
  day: number;
  channel: string;
  action: string;
  trigger: string;
  conversionDelta: string;
}

export default function AgentReach({ theme = "dark" }: { theme?: "light" | "dark" }) {
  const [selectedChannel, setSelectedChannel] = useState<string>("all");
  const [isCallingDemo, setIsCallingDemo] = useState(false);
  const [callTranscript, setCallTranscript] = useState<string[]>([]);
  const [callTimer, setCallTimer] = useState(0);
  const [activeTab, setActiveTab] = useState<"overview" | "merger_comms" | "github_live" | "sequencer" | "voice_ai" | "deliverability">("overview");

  const channels: ChannelConfig[] = [
    {
      id: "ch-email",
      name: "Cold Email Infiltration Network",
      type: "email",
      icon: Mail,
      status: "active",
      healthScore: 99.4,
      monthlyQuota: "48,000 / 60,000",
      deliveryRate: "99.1%",
      responseRate: "14.2%",
      activeAgents: 6,
      safeguardMode: "DMARC/SPF/DKIM 100% Passed • Rotating 14 Secondary Domains"
    },
    {
      id: "ch-linkedin",
      name: "LinkedIn Qualified Autonomous Social Agent",
      type: "linkedin",
      icon: Linkedin,
      status: "active",
      healthScore: 97.8,
      monthlyQuota: "400 Connections / Wk",
      deliveryRate: "98.4%",
      responseRate: "28.6%",
      activeAgents: 4,
      safeguardMode: "REA Human Delay Emulation • Anti-Flag Sleep Mode (8h/day)"
    },
    {
      id: "ch-voice",
      name: "AI Autonomous Voice Dialer (Vapi / Twilio)",
      type: "voice",
      icon: Phone,
      status: "active",
      healthScore: 96.2,
      monthlyQuota: "1,250 Live Calls / Mo",
      deliveryRate: "94.8%",
      responseRate: "34.1%",
      activeAgents: 3,
      safeguardMode: "Low Latency (320ms) • Sub-second Objection Handling"
    },
    {
      id: "ch-sms",
      name: "B2B SMS & WhatsApp Direct Bridge",
      type: "sms",
      icon: MessageSquare,
      status: "active",
      healthScore: 98.9,
      monthlyQuota: "5,000 Messages / Mo",
      deliveryRate: "99.7%",
      responseRate: "41.5%",
      activeAgents: 2,
      safeguardMode: "10DLC Verified Campaign • Strict TCPA Opt-In Checks"
    },
    {
      id: "ch-webform",
      name: "Ego-Lite Web RFP & Form Injector",
      type: "webform",
      icon: Globe,
      status: "active",
      healthScore: 95.0,
      monthlyQuota: "1,800 Submissions",
      deliveryRate: "96.2%",
      responseRate: "19.8%",
      activeAgents: 2,
      safeguardMode: "Stealth Headless Chromium • reCAPTCHA v3 Solver Bypass"
    }
  ];

  const omniSequence: ReachSequenceStep[] = [
    { day: 1, channel: "LinkedIn Stealth", action: "Profile Visit + AI Icebreaker Connection Request", trigger: "Prospect matches 85%+ ICP score", conversionDelta: "+18%" },
    { day: 2, channel: "Cold Email (Domain #3)", action: "Hyper-personalized pain point email quoting company tech stack", trigger: "Connection accepted OR after 24h", conversionDelta: "+24%" },
    { day: 4, channel: "AI Voice Call (Apex Closer)", action: "Sub-second live executive call confirming email receipt & booking calendar", trigger: "Email opened >= 2 times", conversionDelta: "+38%" },
    { day: 6, channel: "WhatsApp / SMS", action: "One-tap calendar link confirmation + 2-minute Loom breakdown", trigger: "No reply to voice call within 48h", conversionDelta: "+15%" },
    { day: 9, channel: "Cold Email (Followup)", action: "Executive break-up email with ROI calculator attachment", trigger: "Final multi-touch closing attempt", conversionDelta: "+12%" }
  ];

  const recentEvents = [
    { time: "2m ago", agent: "AGT-VOICE-01", target: "Marcus Vance (CIO, Aegis Fin)", channel: "Voice AI", status: "Call Completed", result: "Demo Booked for Tuesday 2 PM", sentiment: "positive" },
    { time: "7m ago", agent: "AGT-OUTREACH-02", target: "Elena Rostova (VP Cloud, Partner.io)", channel: "LinkedIn", status: "InMail Delivered", result: "Opened, review pending", sentiment: "neutral" },
    { time: "14m ago", agent: "AGT-LEAD-01", target: "David Kim (BioSyn Dynamics)", channel: "Email #04", status: "Email Delivered", result: "Opened 3x • Clicked PDF deck", sentiment: "positive" },
    { time: "22m ago", agent: "AGT-CLOSER-03", target: "Alexander Thorne (Vanguard)", channel: "SMS Bridge", status: "SMS Sent", result: "Confirmed calendar invite", sentiment: "positive" }
  ];

  const startVoiceDemo = () => {
    if (isCallingDemo) return;
    setIsCallingDemo(true);
    setCallTranscript([]);
    setCallTimer(0);

    const script = [
      { sender: "AI Closer", text: "Hello Marcus, this is Alex calling with Elitze Sentinel regarding your cloud security infrastructure at Aegis Financial. Am I catching you at a decent time?" },
      { sender: "Prospect (Marcus)", text: "Hey Alex, I'm between meetings. What's this about? We already use AWS GuardDuty and Snowflake." },
      { sender: "AI Closer", text: "Completely understand. We specifically integrate with your Snowflake warehouse to automate sovereign agent task execution without exposing AST credentials. We saw your CIO briefing last week." },
      { sender: "Prospect (Marcus)", text: "Interesting. Does it support custom RBAC policies and automated DLP safeguards?" },
      { sender: "AI Closer", text: "100%. Everything runs on self-healing sovereign runtime rules with zero external API leak. Can I lock in a 12-minute technical walkthrough with our engineering director on Thursday?" },
      { sender: "Prospect (Marcus)", text: "Sure, Thursday at 10 AM works. Send the invite to m.vance@aegisfin.com." }
    ];

    let step = 0;
    const interval = setInterval(() => {
      if (step < script.length) {
        setCallTranscript(prev => [...prev, `${script[step].sender}: ${script[step].text}`]);
        step++;
        setCallTimer(s => s + 4);
      } else {
        clearInterval(interval);
        setIsCallingDemo(false);
      }
    }, 1800);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16">
      {/* Header Banner */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-zinc-900/90 dark:bg-zinc-950/90 p-4 sm:p-6 rounded-2xl border border-purple-500/30 shadow-2xl relative overflow-hidden backdrop-blur-md">
        <div className="absolute top-0 right-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <Badge variant="outline" className="bg-purple-500/10 border-purple-500/40 text-purple-400 text-xs font-mono uppercase tracking-wider flex items-center gap-1.5">
              <Radio className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
              Omnichannel Autonomous Reach Engine
            </Badge>
            <span className="text-zinc-500 text-xs font-mono hidden sm:inline">SATURATION LEVEL: 89.4%</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white flex items-center gap-2">
            AGENT REACH <span className="text-purple-400 font-mono text-sm font-normal border border-purple-500/30 px-2 py-0.5 rounded bg-purple-950/40">OMNI-FORCE</span>
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1 max-w-2xl">
            Coordinate multi-touch outreach campaigns spanning Email, LinkedIn Stealth, AI Voice Dialers, SMS, and Web Form Injection with enterprise-grade deliverability safeguards.
          </p>
        </div>

        {/* Top Action Tabs */}
        <div className="flex flex-wrap items-center bg-zinc-800/80 border border-zinc-700/80 rounded-lg p-1 text-xs relative z-10 gap-1">
          {[
            { id: "overview", label: "Channels" },
            { id: "merger_comms", label: "AGT-MERGER-CLOSE Comms", badge: "M&A LOG" },
            { id: "github_live", label: "GitHub API Sync", badge: "LIVE" },
            { id: "sequencer", label: "Omni-Cadence" },
            { id: "voice_ai", label: "Voice Dialer" },
            { id: "deliverability", label: "Health / SPF" }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3 py-1.5 rounded font-mono transition-all flex items-center gap-1.5 ${activeTab === tab.id ? "bg-purple-600 text-white shadow font-bold" : "text-zinc-400 hover:text-white"}`}
            >
              <span>{tab.label}</span>
              {"badge" in tab && (
                <span className="px-1.5 py-0.2 rounded bg-cyan-500/20 text-cyan-300 text-[9px] font-bold">
                  {tab.badge}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* High-Level Reach Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <Card className="bg-zinc-900/70 border-zinc-800/80 p-4">
          <div className="flex items-center justify-between text-zinc-400 text-xs mb-1">
            <span className="font-mono uppercase tracking-wider">Total Reachable Contacts</span>
            <Users className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono">28,450</div>
          <div className="text-[11px] text-purple-400 mt-1 flex items-center gap-1 font-mono">
            <CheckCircle2 className="w-3 h-3" /> 100% GDPR & TCPA Safe
          </div>
        </Card>

        <Card className="bg-zinc-900/70 border-zinc-800/80 p-4">
          <div className="flex items-center justify-between text-zinc-400 text-xs mb-1">
            <span className="font-mono uppercase tracking-wider">Deliverability Rate</span>
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400 font-mono">99.4%</div>
          <div className="text-[11px] text-emerald-400/80 mt-1 font-mono">
            Spam Complaints: &lt; 0.01%
          </div>
        </Card>

        <Card className="bg-zinc-900/70 border-zinc-800/80 p-4">
          <div className="flex items-center justify-between text-zinc-400 text-xs mb-1">
            <span className="font-mono uppercase tracking-wider">Active Voice AI Dialers</span>
            <Headphones className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono">3 Live</div>
          <div className="text-[11px] text-blue-400 mt-1 font-mono">
            Avg Call Duration: 2m 14s
          </div>
        </Card>

        <Card className="bg-zinc-900/70 border-zinc-800/80 p-4">
          <div className="flex items-center justify-between text-zinc-400 text-xs mb-1">
            <span className="font-mono uppercase tracking-wider">Meetings Closed (Omni)</span>
            <Zap className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-amber-400 font-mono">42 This Wk</div>
          <div className="text-[11px] text-amber-400/80 mt-1 font-mono">
            +31% vs Single-Channel
          </div>
        </Card>
      </div>

      {/* Tab 1: Channel Overview Cards */}
      {activeTab === "overview" && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {channels.map(channel => {
              const Icon = channel.icon;
              return (
                <Card key={channel.id} className="bg-zinc-950/80 border-zinc-800 p-5 rounded-2xl flex flex-col justify-between hover:border-zinc-700 transition-all">
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-purple-400">
                        <Icon className="w-5 h-5" />
                      </div>
                      <Badge variant="outline" className="border-emerald-500/40 text-emerald-400 font-mono text-[10px] uppercase">
                        {channel.status} • {channel.healthScore}% Health
                      </Badge>
                    </div>

                    <h3 className="text-base font-bold text-white tracking-tight">{channel.name}</h3>
                    <p className="text-xs text-zinc-400 mt-1 font-mono">{channel.safeguardMode}</p>

                    <div className="grid grid-cols-2 gap-3 mt-4 pt-3 border-t border-zinc-800 text-xs font-mono">
                      <div>
                        <span className="text-zinc-500 block text-[10px] uppercase">Monthly Volume</span>
                        <span className="font-bold text-white">{channel.monthlyQuota}</span>
                      </div>
                      <div>
                        <span className="text-zinc-500 block text-[10px] uppercase">Delivery Rate</span>
                        <span className="font-bold text-emerald-400">{channel.deliveryRate}</span>
                      </div>
                      <div>
                        <span className="text-zinc-500 block text-[10px] uppercase">Response Rate</span>
                        <span className="font-bold text-purple-400">{channel.responseRate}</span>
                      </div>
                      <div>
                        <span className="text-zinc-500 block text-[10px] uppercase">Agents Active</span>
                        <span className="font-bold text-blue-400">{channel.activeAgents} Units</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 pt-3 border-t border-zinc-800 flex items-center justify-between">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="border-zinc-800 hover:bg-zinc-900 text-xs text-zinc-300 font-mono w-full"
                      onClick={() => alert(`Optimized delivery parameters for ${channel.name}`)}
                    >
                      Configure Throttle & Safeguards
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Live Outreach Intercepts */}
          <Card className="bg-zinc-950/80 border-zinc-800 p-4 rounded-xl">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-mono font-bold text-zinc-200 uppercase tracking-wider">Live Multichannel Engagement Stream</span>
              </div>
              <span className="text-[10px] font-mono text-zinc-500">REAL-TIME OMNI LOG</span>
            </div>
            <div className="space-y-2">
              {recentEvents.map((evt, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-lg bg-zinc-900/50 border border-zinc-800/80 text-xs font-mono">
                  <div className="flex items-center gap-2">
                    <span className="text-purple-400 font-bold">[{evt.channel}]</span>
                    <span className="text-white font-semibold">{evt.target}</span>
                    <span className="text-zinc-500 hidden md:inline">via {evt.agent}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-emerald-400">{evt.result}</span>
                    <span className="text-zinc-500 text-[10px]">{evt.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* Tab: AGT-MERGER-CLOSE Chronological Communications Feed */}
      {activeTab === "merger_comms" && (
        <AgtMergerCommsLog theme={theme} />
      )}

      {/* Tab: Real GitHub API Live Sync */}
      {activeTab === "github_live" && (
        <GitHubIntegrationPanel theme={theme} />
      )}

      {/* Tab 2: Omni Cadence Sequencer */}
      {activeTab === "sequencer" && (
        <Card className="bg-zinc-950/90 border-zinc-800 p-5 rounded-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Layers className="w-5 h-5 text-purple-400" />
                Omnichannel 9-Day Saturation Cadence
              </h2>
              <p className="text-xs text-zinc-400 mt-1">
                Automated multi-channel sequence dynamically switching between LinkedIn, Email, AI Voice, and SMS based on prospect interaction signals.
              </p>
            </div>
            <Button 
              className="bg-purple-600 hover:bg-purple-500 text-white font-mono text-xs h-9"
              onClick={() => alert("Omnichannel cadence deployed to all verified ICP leads.")}
            >
              Deploy Cadence to All Leads
            </Button>
          </div>

          <div className="space-y-4">
            {omniSequence.map((step, idx) => (
              <div key={idx} className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 text-xs font-mono relative overflow-hidden">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-purple-950/80 border border-purple-500/40 text-purple-300 flex items-center justify-center font-bold text-sm shrink-0">
                    D{step.day}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white text-sm">{step.channel}</span>
                      <Badge variant="outline" className="border-blue-500/40 text-blue-400 text-[10px]">
                        Trigger: {step.trigger}
                      </Badge>
                    </div>
                    <div className="text-zinc-300 mt-1">{step.action}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4 shrink-0">
                  <div className="text-right">
                    <span className="text-[10px] text-zinc-500 block uppercase">Conversion Lift</span>
                    <span className="text-emerald-400 font-bold">{step.conversionDelta}</span>
                  </div>
                  <Button variant="outline" size="sm" className="border-zinc-800 text-xs text-zinc-300">
                    Edit Step
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Tab 3: Interactive Voice AI Dialer */}
      {activeTab === "voice_ai" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2 bg-zinc-950/90 border-zinc-800 p-5 rounded-2xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Headphones className="w-5 h-5 text-purple-400" />
                  <h3 className="text-base font-bold text-white">AI Autonomous Voice Caller (Live Interactive Simulator)</h3>
                </div>
                <Badge variant="outline" className={`font-mono text-xs ${isCallingDemo ? "border-emerald-500 text-emerald-400 bg-emerald-950/40 animate-pulse" : "border-zinc-700 text-zinc-400"}`}>
                  {isCallingDemo ? `CALL IN PROGRESS (${callTimer}s)` : "READY TO DIAL"}
                </Badge>
              </div>

              {/* Waveform / Visual Audio Bar */}
              <div className="h-20 bg-zinc-900/80 border border-zinc-800 rounded-xl p-4 flex items-center justify-center gap-1.5 mb-4 overflow-hidden">
                {Array.from({ length: 32 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-1.5 rounded-full bg-gradient-to-t from-purple-600 to-blue-400"
                    animate={{
                      height: isCallingDemo ? [10, Math.sin(i * 0.4 + callTimer) * 40 + 45, 10] : 8
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 0.6,
                      delay: (i % 8) * 0.05
                    }}
                  />
                ))}
              </div>

              {/* Live Transcript Stream */}
              <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-xl p-4 min-h-[220px] max-h-72 overflow-y-auto space-y-2.5 font-mono text-xs custom-scrollbar">
                {callTranscript.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-zinc-500 py-10">
                    <Mic className="w-8 h-8 text-zinc-600 mb-2" />
                    <span>Click "Simulate Live Call" below to test the sub-second AI Voice Closer with objection handling.</span>
                  </div>
                ) : (
                  callTranscript.map((line, idx) => (
                    <div key={idx} className={`p-2.5 rounded-lg border ${line.startsWith("AI Closer") ? "bg-purple-950/30 border-purple-800/40 text-purple-200" : "bg-blue-950/30 border-blue-800/40 text-blue-200"}`}>
                      {line}
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs font-mono text-zinc-400">
                Target: <span className="text-white font-bold">Marcus Vance (CIO, Aegis Fin)</span> • Voice: <span className="text-purple-300">ElevenLabs Ultra-Real Turbo</span>
              </div>
              <Button 
                onClick={startVoiceDemo}
                disabled={isCallingDemo}
                className="bg-purple-600 hover:bg-purple-500 text-white font-mono text-xs flex items-center gap-2 h-9 px-4"
              >
                <Phone className="w-4 h-4" />
                {isCallingDemo ? "Call Active..." : "Simulate Live Call to Lead"}
              </Button>
            </div>
          </Card>

          {/* Voice AI Settings & Objections */}
          <Card className="bg-zinc-950/90 border-zinc-800 p-5 rounded-2xl space-y-4">
            <h4 className="text-sm font-bold text-white font-mono uppercase tracking-wider">Voice Agent Parameters</h4>
            
            <div className="space-y-3 text-xs font-mono">
              <div className="bg-zinc-900/50 p-3 rounded-lg border border-zinc-800">
                <span className="text-zinc-500 block text-[10px] uppercase">Latency Threshold</span>
                <span className="text-emerald-400 font-bold text-sm">320ms Real-Time E2E</span>
              </div>

              <div className="bg-zinc-900/50 p-3 rounded-lg border border-zinc-800">
                <span className="text-zinc-500 block text-[10px] uppercase">Objection Library</span>
                <span className="text-white font-bold">42 Battle-Tested B2B Responses</span>
                <p className="text-[11px] text-zinc-400 mt-1">Pricing pushback, competitor lock-in, timing, gatekeeper bypass.</p>
              </div>

              <div className="bg-zinc-900/50 p-3 rounded-lg border border-zinc-800">
                <span className="text-zinc-500 block text-[10px] uppercase">Dialing Cadence</span>
                <span className="text-white font-bold">Smart Local Presence (+1 Area Code)</span>
                <p className="text-[11px] text-zinc-400 mt-1">Matches prospect's geographic area code to boost answer rate by 3.8x.</p>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Tab 4: Domain & Deliverability Health */}
      {activeTab === "deliverability" && (
        <Card className="bg-zinc-950/90 border-zinc-800 p-5 rounded-2xl space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-2">
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                Domain Warmup Pools & Anti-Spam Security
              </h3>
              <p className="text-xs text-zinc-400 mt-1">
                All 14 outbound domains automatically rotated with automated warm-up ramping (50 emails/day gradual increment).
              </p>
            </div>
            <Badge variant="outline" className="border-emerald-500/40 text-emerald-400 font-mono text-xs">
              Overall Health: 99.4% Exceptional
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs font-mono">
            {[
              { domain: "mail-aegis-intel.com", spf: "PASS", dkim: "PASS", dmarc: "PASS", inbox: "99.8%", age: "180 days" },
              { domain: "partner-sentinel.io", spf: "PASS", dkim: "PASS", dmarc: "PASS", inbox: "99.1%", age: "140 days" },
              { domain: "reach-elitze-cloud.com", spf: "PASS", dkim: "PASS", dmarc: "PASS", inbox: "98.9%", age: "120 days" },
              { domain: "outreach-nexus-ai.net", spf: "PASS", dkim: "PASS", dmarc: "PASS", inbox: "99.5%", age: "210 days" },
              { domain: "sales-vector-global.org", spf: "PASS", dkim: "PASS", dmarc: "PASS", inbox: "99.2%", age: "95 days" },
              { domain: "sovereign-agent-link.co", spf: "PASS", dkim: "PASS", dmarc: "PASS", inbox: "98.7%", age: "60 days" }
            ].map((d, i) => (
              <div key={i} className="p-3.5 rounded-xl bg-zinc-900/50 border border-zinc-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white">{d.domain}</span>
                  <span className="text-emerald-400 font-bold">{d.inbox}</span>
                </div>
                <div className="flex items-center gap-2 text-[10px] text-zinc-400">
                  <span className="bg-emerald-950/60 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-800">SPF {d.spf}</span>
                  <span className="bg-emerald-950/60 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-800">DKIM {d.dkim}</span>
                  <span className="bg-emerald-950/60 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-800">DMARC {d.dmarc}</span>
                </div>
                <div className="text-[10px] text-zinc-500">Domain Age: {d.age}</div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
