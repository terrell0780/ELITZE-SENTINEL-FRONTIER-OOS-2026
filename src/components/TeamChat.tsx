import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  MessageSquare, 
  Send, 
  Paperclip, 
  Upload, 
  Download, 
  Users, 
  Bot, 
  Hash, 
  AtSign, 
  Smile, 
  CheckCheck, 
  Sparkles, 
  FileText, 
  FileSpreadsheet, 
  Image as ImageIcon, 
  Mic, 
  PhoneCall, 
  Video, 
  Settings, 
  Plus, 
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  Lock,
  Search,
  Share2
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/Card";
import { Button } from "./ui/Button";
import { Badge } from "./ui/Badge";

interface Message {
  id: string;
  sender: string;
  avatar: string;
  role: "human" | "agent" | "system";
  content: string;
  timestamp: string;
  channelId: string;
  reactions?: { emoji: string; count: number }[];
  attachment?: {
    name: string;
    size: string;
    type: "csv" | "pdf" | "audio" | "image";
    downloadUrl?: string;
  };
}

interface Channel {
  id: string;
  name: string;
  topic: string;
  unreadCount: number;
  isPrivate?: boolean;
}

export default function TeamChat({ theme = "dark" }: { theme?: "light" | "dark" }) {
  const [activeChannel, setActiveChannel] = useState<string>("war-room");
  const [inputText, setInputText] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [showIntegrationsModal, setShowIntegrationsModal] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const channels: Channel[] = [
    { id: "war-room", name: "general-war-room", topic: "All-hands sales pipeline & daily agent coordination", unreadCount: 0 },
    { id: "leads-intel", name: "high-intent-leads", topic: "Real-time Apollo & Google Search B2B discoveries", unreadCount: 3 },
    { id: "closers-desk", name: "enterprise-closers", topic: "Live voice calls, deal terms & contract negotiations", unreadCount: 1 },
    { id: "safeguards-audit", name: "safeguards-dlp", topic: "DLP policy violations & anti-hallucination alerts", unreadCount: 0 }
  ];

  const teamMembers = [
    { name: "Sarah Connor", role: "VP of Enterprise Sales", status: "online", type: "human" },
    { name: "Marcus Vance", role: "Strategic SDR Lead", status: "online", type: "human" },
    { name: "AGT-LEAD-01 (Apex Scout)", role: "Autonomous Lead Prospector", status: "active", type: "agent" },
    { name: "AGT-CLOSER-03 (Closer AI)", role: "Autonomous Deal Closer", status: "active", type: "agent" },
    { name: "AGT-VOICE-01 (Vapi Voice)", role: "Real-time Phone Operator", status: "in-call", type: "agent" }
  ];

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "m-1",
      sender: "AGT-LEAD-01 (Apex Scout)",
      avatar: "🤖",
      role: "agent",
      channelId: "war-room",
      timestamp: "10:14 AM",
      content: "Automated scan completed across 14 enterprise cloud providers. Intercepted 18 high-intent prospects matching our $100M+ ARR criteria. Lead dossier attached below.",
      attachment: {
        name: "Enterprise_Cloud_Leads_Apollo_Verified.csv",
        size: "348 KB",
        type: "csv"
      }
    },
    {
      id: "m-2",
      sender: "Sarah Connor",
      avatar: "SC",
      role: "human",
      channelId: "war-room",
      timestamp: "10:17 AM",
      content: "@AGT-CLOSER-03 please trigger the Omnichannel Agent Reach sequence for Aegis Financial and Vanguard Asset Partners immediately."
    },
    {
      id: "m-3",
      sender: "AGT-CLOSER-03 (Closer AI)",
      avatar: "⚡",
      role: "agent",
      channelId: "war-room",
      timestamp: "10:18 AM",
      content: "Directive acknowledged @Sarah Connor. 2 custom AI voice calls scheduled and personalized LinkedIn icebreakers dispatched via rotating residential proxies.",
      reactions: [{ emoji: "🚀", count: 4 }, { emoji: "🎯", count: 2 }]
    },
    {
      id: "m-4",
      sender: "Marcus Vance",
      avatar: "MV",
      role: "human",
      channelId: "leads-intel",
      timestamp: "10:22 AM",
      content: "Check out this contract breakdown from Siemens Healthineers. They just opened a $2.4M security tender.",
      attachment: {
        name: "Siemens_Healthineers_RFP_Summary.pdf",
        size: "1.2 MB",
        type: "pdf"
      }
    }
  ]);

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    const newMsg: Message = {
      id: `m-${Date.now()}`,
      sender: "You (Admin Rep)",
      avatar: "ME",
      role: "human",
      channelId: activeChannel,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      content: inputText
    };

    setMessages(prev => [...prev, newMsg]);
    const userQuery = inputText;
    setInputText("");

    // Simulate Agent Auto-Response if @agent or AI keywords are mentioned
    if (userQuery.toLowerCase().includes("@agent") || userQuery.toLowerCase().includes("lead") || userQuery.toLowerCase().includes("reach") || userQuery.toLowerCase().includes("status")) {
      setTimeout(() => {
        const agentReply: Message = {
          id: `m-${Date.now() + 1}`,
          sender: "AGT-LEAD-01 (Apex Scout)",
          avatar: "🤖",
          role: "agent",
          channelId: activeChannel,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          content: `Roger that! Processing request: "${userQuery}". Deployed deep reconnaissance query across God's Eye grid. Telemetry score is 98.4% nominal.`
        };
        setMessages(p => [...p, agentReply]);
      }, 1200);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadProgress(10);
    const interval = setInterval(() => {
      setUploadProgress(p => {
        if (!p || p >= 100) {
          clearInterval(interval);
          setUploadProgress(null);
          
          const newMsg: Message = {
            id: `m-${Date.now()}`,
            sender: "You (Admin Rep)",
            avatar: "ME",
            role: "human",
            channelId: activeChannel,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            content: `Uploaded file: ${file.name}`,
            attachment: {
              name: file.name,
              size: `${(file.size / 1024).toFixed(1)} KB`,
              type: file.name.endsWith(".csv") ? "csv" : file.name.endsWith(".pdf") ? "pdf" : "image"
            }
          };
          setMessages(prev => [...prev, newMsg]);
          return null;
        }
        return p + 30;
      });
    }, 200);
  };

  const triggerDownload = (filename: string) => {
    // Generate clean mock file download
    const dummyContent = `id,company,contact,email,score\n1,Aegis Financial,Marcus Vance,m.vance@aegisfin.com,94\n2,Stripe Partner,Elena Rostova,e.rostova@partner.io,89\n3,BioSyn,David Kim,dkim@biosyn.com,82`;
    const blob = new Blob([dummyContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const filteredMessages = messages.filter(m => m.channelId === activeChannel && (!searchQuery || m.content.toLowerCase().includes(searchQuery.toLowerCase())));

  return (
    <div className="space-y-4 max-w-7xl mx-auto pb-16">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-zinc-900/90 dark:bg-zinc-950/90 p-4 sm:p-5 rounded-2xl border border-blue-500/30 shadow-xl backdrop-blur-md">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="outline" className="bg-blue-500/10 border-blue-500/40 text-blue-400 font-mono text-xs uppercase flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-blue-400" />
              Human & Autonomous Agent Collaboration War Room
            </Badge>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-2">
            TEAM CHAT & INTEGRATIONS <span className="text-blue-400 font-mono text-xs border border-blue-500/30 px-2 py-0.5 rounded bg-blue-950/40">SLACK • TEAMS • DISCORD</span>
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <Button 
            onClick={() => setShowIntegrationsModal(true)}
            className="bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs flex items-center gap-2 h-9 px-3"
          >
            <Share2 className="w-3.5 h-3.5" /> Connect Slack / Teams
          </Button>
        </div>
      </div>

      {/* Main Chat Hub Container (Responsive 2-column or 3-column) */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 h-[640px]">
        {/* Left Sidebar: Channels & Team Presence */}
        <Card className="md:col-span-1 bg-zinc-950/90 border-zinc-800 p-3 rounded-2xl flex flex-col justify-between overflow-hidden">
          <div className="space-y-4 overflow-y-auto custom-scrollbar pr-1">
            {/* Channel List */}
            <div>
              <div className="text-[10px] uppercase font-mono tracking-wider text-zinc-400 font-bold px-2 mb-2 flex items-center justify-between">
                <span>Channels</span>
                <Plus className="w-3 h-3 text-zinc-500 cursor-pointer hover:text-white" />
              </div>
              <div className="space-y-1">
                {channels.map(ch => (
                  <button
                    key={ch.id}
                    onClick={() => setActiveChannel(ch.id)}
                    className={`w-full text-left px-2.5 py-2 rounded-xl text-xs font-mono transition-all flex items-center justify-between ${
                      activeChannel === ch.id 
                        ? "bg-blue-600 text-white font-bold shadow-md shadow-blue-600/20" 
                        : "text-zinc-400 hover:text-white hover:bg-zinc-900"
                    }`}
                  >
                    <div className="flex items-center gap-2 truncate">
                      <Hash className="w-3.5 h-3.5 shrink-0 opacity-70" />
                      <span className="truncate">{ch.name}</span>
                    </div>
                    {ch.unreadCount > 0 && (
                      <span className="w-4 h-4 rounded-full bg-blue-500 text-white text-[9px] flex items-center justify-center font-bold">
                        {ch.unreadCount}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Team & Agent Presence */}
            <div className="pt-2 border-t border-zinc-800/80">
              <div className="text-[10px] uppercase font-mono tracking-wider text-zinc-400 font-bold px-2 mb-2">
                Active Agents & Team ({teamMembers.length})
              </div>
              <div className="space-y-2">
                {teamMembers.map((m, idx) => (
                  <div key={idx} className="flex items-center justify-between px-2 py-1.5 rounded-lg bg-zinc-900/40 border border-zinc-800/60 text-xs">
                    <div className="flex items-center gap-2 truncate">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                      <div className="truncate">
                        <div className="font-bold text-white text-xs truncate flex items-center gap-1">
                          {m.type === "agent" && <Bot className="w-3 h-3 text-purple-400 shrink-0" />}
                          <span className="truncate">{m.name}</span>
                        </div>
                        <div className="text-[10px] text-zinc-500 truncate">{m.role}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Upload Action */}
          <div className="pt-2 border-t border-zinc-800">
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileUpload} 
              className="hidden" 
              accept=".csv,.xlsx,.pdf,.txt,.json" 
            />
            <Button 
              variant="outline" 
              size="sm" 
              className="w-full border-zinc-800 hover:bg-zinc-900 text-xs text-zinc-300 font-mono flex items-center justify-center gap-2"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload className="w-3.5 h-3.5 text-blue-400" /> Upload Lead File / Deck
            </Button>
          </div>
        </Card>

        {/* Right Main Chat Window */}
        <Card className="md:col-span-3 bg-zinc-950/90 border-zinc-800 rounded-2xl flex flex-col justify-between overflow-hidden shadow-2xl">
          {/* Channel Header */}
          <div className="h-14 px-4 border-b border-zinc-800 flex items-center justify-between bg-zinc-900/50 shrink-0">
            <div className="flex items-center gap-2">
              <Hash className="w-4 h-4 text-blue-400" />
              <div>
                <span className="font-bold text-white text-sm">
                  {channels.find(c => c.id === activeChannel)?.name}
                </span>
                <span className="text-zinc-500 text-xs hidden sm:inline ml-2 font-mono">
                  — {channels.find(c => c.id === activeChannel)?.topic}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="relative hidden sm:block">
                <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-zinc-500" />
                <input 
                  type="text" 
                  placeholder="Search messages..." 
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="bg-zinc-900 border border-zinc-800 rounded-lg pl-8 pr-2.5 py-1 text-xs text-zinc-200 outline-none w-44 font-mono"
                />
              </div>
            </div>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
            {filteredMessages.map(msg => (
              <div key={msg.id} className="flex items-start gap-3 group">
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 ${
                  msg.role === "agent" ? "bg-purple-950/80 border border-purple-500/40 text-purple-300" : "bg-blue-950/80 border border-blue-500/40 text-blue-300"
                }`}>
                  {msg.avatar}
                </div>

                <div className="flex-1 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-xs text-white">{msg.sender}</span>
                    {msg.role === "agent" && (
                      <Badge variant="outline" className="border-purple-500/40 text-purple-400 text-[9px] px-1 py-0 font-mono">
                        AI Agent
                      </Badge>
                    )}
                    <span className="text-[10px] text-zinc-500 font-mono">{msg.timestamp}</span>
                  </div>

                  <p className="text-xs text-zinc-300 leading-relaxed bg-zinc-900/60 p-3 rounded-2xl rounded-tl-sm border border-zinc-800/80 inline-block max-w-2xl font-sans">
                    {msg.content}
                  </p>

                  {/* Attachment Box with 1-Click Download */}
                  {msg.attachment && (
                    <div className="flex items-center justify-between gap-3 p-3 bg-zinc-900/80 border border-blue-500/30 rounded-xl max-w-md mt-1">
                      <div className="flex items-center gap-2.5 truncate">
                        {msg.attachment.type === "csv" ? (
                          <FileSpreadsheet className="w-5 h-5 text-emerald-400 shrink-0" />
                        ) : (
                          <FileText className="w-5 h-5 text-rose-400 shrink-0" />
                        )}
                        <div className="truncate font-mono text-xs">
                          <div className="text-white font-bold truncate">{msg.attachment.name}</div>
                          <div className="text-[10px] text-zinc-500">{msg.attachment.size}</div>
                        </div>
                      </div>
                      <Button 
                        size="sm" 
                        onClick={() => triggerDownload(msg.attachment!.name)}
                        className="bg-blue-600/20 hover:bg-blue-600 text-blue-300 hover:text-white border border-blue-500/40 text-xs font-mono h-8 px-2.5 shrink-0 flex items-center gap-1.5"
                      >
                        <Download className="w-3.5 h-3.5" /> Download
                      </Button>
                    </div>
                  )}

                  {/* Message Reactions */}
                  {msg.reactions && (
                    <div className="flex items-center gap-1.5 pt-0.5">
                      {msg.reactions.map((r, i) => (
                        <span key={i} className="text-[10px] bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded-full text-zinc-300 font-mono">
                          {r.emoji} {r.count}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {uploadProgress !== null && (
              <div className="p-3 rounded-xl bg-blue-950/30 border border-blue-500/40 text-xs font-mono text-blue-300 flex items-center gap-3">
                <Upload className="w-4 h-4 animate-bounce text-blue-400" />
                <span>Uploading file... {uploadProgress}%</span>
              </div>
            )}
          </div>

          {/* Message Input Bar */}
          <div className="p-3 border-t border-zinc-800 bg-zinc-900/40 shrink-0">
            <div className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 focus-within:border-blue-500 transition-colors">
              <Button 
                variant="ghost" 
                size="icon" 
                className="text-zinc-400 hover:text-white h-7 w-7"
                onClick={() => fileInputRef.current?.click()}
                title="Attach CSV or Document"
              >
                <Paperclip className="w-4 h-4" />
              </Button>

              <input 
                type="text" 
                placeholder={`Message #${channels.find(c => c.id === activeChannel)?.name} or type @agent to command recursive agents...`}
                value={inputText}
                onChange={e => setInputText(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleSendMessage()}
                className="flex-1 bg-transparent text-xs text-white outline-none placeholder:text-zinc-500 font-sans"
              />

              <Button 
                onClick={handleSendMessage}
                disabled={!inputText.trim()}
                className="bg-blue-600 hover:bg-blue-500 text-white rounded-lg h-7 px-3 text-xs font-mono flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
              </Button>
            </div>
            <div className="flex items-center justify-between text-[10px] text-zinc-500 px-2 pt-1 font-mono">
              <span>Pro-tip: Type <strong className="text-purple-400">@AGT-CLOSER-03</strong> or <strong className="text-purple-400">@ApexScout</strong> to trigger autonomous workflows.</span>
              <span>Encrypted via Sentinel Sovereign Key</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Team Integrations Modal (Slack / Microsoft Teams / Discord / Zapier) */}
      {showIntegrationsModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <Card className="bg-zinc-950 border-zinc-800 w-full max-w-lg p-6 rounded-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Share2 className="w-4 h-4 text-blue-400" />
                Team Integrations Bridge
              </h3>
              <Button variant="ghost" size="sm" onClick={() => setShowIntegrationsModal(false)} className="text-zinc-400">✕</Button>
            </div>

            <p className="text-xs text-zinc-400">
              Synchronize autonomous agent alerts, high-intent lead interceptions, and live voice transcripts directly into your company's existing communication tools.
            </p>

            <div className="space-y-3 font-mono text-xs">
              {[
                { name: "Slack Enterprise Grid", desc: "Auto-post leads into #sales-pipeline and accept slash commands /sentinel probe", connected: true },
                { name: "Microsoft Teams", desc: "Adaptive cards with 1-click deal approval & Closer AI call playback", connected: true },
                { name: "Discord Developer War Room", desc: "Real-time task execution telemetry webhooks", connected: false },
                { name: "Zapier / Make / n8n Webhook", desc: "Universal inbound/outbound triggers for 5,000+ business applications", connected: true }
              ].map((integ, idx) => (
                <div key={idx} className="p-3 bg-zinc-900/60 border border-zinc-800 rounded-xl flex items-center justify-between">
                  <div>
                    <div className="font-bold text-white">{integ.name}</div>
                    <div className="text-[11px] text-zinc-400 mt-0.5">{integ.desc}</div>
                  </div>
                  <Button 
                    size="sm" 
                    variant={integ.connected ? "outline" : "default"}
                    className={integ.connected ? "border-emerald-500/40 text-emerald-400 text-[10px]" : "bg-blue-600 text-white text-[10px]"}
                    onClick={() => alert(`Configured ${integ.name} bridge.`)}
                  >
                    {integ.connected ? "Connected" : "Connect"}
                  </Button>
                </div>
              ))}
            </div>

            <div className="pt-2 flex justify-end">
              <Button onClick={() => setShowIntegrationsModal(false)} className="bg-zinc-800 text-white text-xs font-mono">
                Done
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
