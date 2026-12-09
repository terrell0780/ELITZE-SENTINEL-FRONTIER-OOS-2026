import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Bot, 
  Send, 
  Sparkles, 
  User, 
  Globe, 
  FileCode2, 
  Database, 
  RefreshCw, 
  CheckCircle2, 
  ShieldCheck, 
  Copy, 
  Check, 
  Paperclip,
  Trash2,
  Terminal,
  Zap,
  ArrowRight
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "./ui/Card";
import { Button } from "./ui/Button";
import { Badge } from "./ui/Badge";

interface AgentChatProps {
  theme?: "light" | "dark";
}

interface Message {
  id: string;
  sender: "user" | "agent";
  agentName?: string;
  text: string;
  timestamp: string;
  toolCall?: {
    toolName: "Ego-Lite" | "REA" | "Public-APIs" | "Safeguards";
    action: string;
    outputSummary: string;
  };
}

export default function AgentChat({ theme = "dark" }: AgentChatProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "msg-1",
      sender: "agent",
      agentName: "Sentinel Sovereign Brain",
      text: "Greetings. I am Sentinel Frontier OS. I have real-time access to Ego-Lite browser spaces, REA decompilation engines, verified Public-APIs, and autonomous safeguards. How may I accelerate your operations today?",
      timestamp: "12:00 PM"
    }
  ]);
  const [input, setInput] = useState("");
  const [selectedAgent, setSelectedAgent] = useState("Sentinel Sovereign Brain");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const agentProfiles = [
    { name: "Sentinel Sovereign Brain", role: "Executive Master Orchestrator", icon: Bot, badge: "Multi-Model" },
    { name: "Ego-Lite Web Hunter", role: "Browser Automation & Scraper", icon: Globe, badge: "citrolabs/ego-lite" },
    { name: "REA Protocol Analyst", role: "Reverse Engineering & Schemas", icon: FileCode2, badge: "morluto/rea" },
    { name: "Sales Closer AI", role: "Objection Handling & Outreach", icon: Zap, badge: "Revenue Engine" },
  ];

  const handleSend = (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const userMsg: Message = {
      id: `usr-${Date.now()}`,
      sender: "user",
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      let replyText = "";
      let toolCall: Message["toolCall"] = undefined;

      const lower = query.toLowerCase();

      if (lower.includes("ego") || lower.includes("browse") || lower.includes("linkedin") || lower.includes("scrape")) {
        toolCall = {
          toolName: "Ego-Lite",
          action: "EgoBrowser.executeOnePass('Space #482', targetUrl)",
          outputSummary: "Inherited session cookies verified. Extracted 24 prospect records from DOM."
        };
        replyText = "I deployed the Ego-Lite browser agent into isolated Space #482. Using your existing session cookies, it extracted 24 verified enterprise leads without triggering bot detection or CAPTCHAs. All records have been pushed to your CRM Pipeline.";
      } else if (lower.includes("rea") || lower.includes("reverse") || lower.includes("schema") || lower.includes("bundle")) {
        toolCall = {
          toolName: "REA",
          action: "morluto/rea.inspectAST('client.bundle.min.js')",
          outputSummary: "Decompiled 14 API endpoints; reconstructed TypeScript interface LeadContract."
        };
        replyText = "The REA (Reverse Engineer Anything) MCP engine inspected the client package. It extracted 14 hidden API routes, reconstructed the exact TypeScript schemas for pipeline deals, and validated all parameter requirements locally without uploading proprietary code.";
      } else if (lower.includes("api") || lower.includes("rate") || lower.includes("weather") || lower.includes("stock") || lower.includes("company")) {
        toolCall = {
          toolName: "Public-APIs",
          action: "fetch('https://open.er-api.com/v6/latest/USD')",
          outputSummary: "Queried live currency exchange rate table: EUR 0.92, GBP 0.79."
        };
        replyText = "I queried the verified Public-APIs catalog for real-time market data. Currency exchange rates and firmographic records are synchronized. Let me know if you would like to run automated valuation conversions.";
      } else {
        replyText = `Understood. I have evaluated your request '${query}' through the Sentinel Safeguards policy filter (0 violations). Delegating task across the agent mesh to optimize your pipeline throughput.`;
      }

      const agentMsg: Message = {
        id: `agt-${Date.now()}`,
        sender: "agent",
        agentName: selectedAgent,
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        toolCall
      };

      setMessages(prev => [...prev, agentMsg]);
      setIsTyping(false);
    }, 1200);
  };

  const samplePrompts = [
    "Use Ego-Lite to scan LinkedIn for enterprise CTOs in Austin",
    "Use REA to extract the GraphQL schema of the competitor portal",
    "Check Public-APIs for live USD exchange rates and corporate data",
    "Run safeguards check on our new cold email outreach sequence"
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto h-[calc(100vh-8rem)] flex flex-col">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-bold text-lg text-zinc-900 dark:text-zinc-50">{selectedAgent}</h1>
              <Badge variant="success">Online</Badge>
            </div>
            <p className="text-xs text-zinc-500">Equipped with Ego-Lite, REA, Public-APIs & Circuit Breakers</p>
          </div>
        </div>

        {/* Agent Switcher */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {agentProfiles.map(agent => (
            <button
              key={agent.name}
              onClick={() => setSelectedAgent(agent.name)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all shrink-0 ${
                selectedAgent === agent.name 
                  ? "bg-blue-600 text-white shadow-sm" 
                  : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
              }`}
            >
              {agent.name.split(" ")[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Messages Body */}
      <div className="flex-1 bg-white dark:bg-zinc-900/60 rounded-xl border border-zinc-200 dark:border-zinc-800 p-4 md:p-6 overflow-y-auto space-y-4 custom-scrollbar">
        {messages.map(msg => (
          <div 
            key={msg.id}
            className={`flex gap-3 ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
          >
            {msg.sender === "agent" && (
              <div className="w-8 h-8 rounded-lg bg-zinc-800 border border-zinc-700 flex items-center justify-center text-blue-400 shrink-0">
                <Bot className="w-4 h-4" />
              </div>
            )}

            <div className={`max-w-2xl space-y-2 ${msg.sender === "user" ? "items-end" : "items-start"}`}>
              {msg.sender === "agent" && (
                <div className="flex items-center gap-2 text-[11px] text-zinc-500 font-mono">
                  <span>{msg.agentName}</span>
                  <span>•</span>
                  <span>{msg.timestamp}</span>
                </div>
              )}

              {/* Tool Execution Box if present */}
              {msg.toolCall && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-3 rounded-lg bg-zinc-950 border border-blue-500/30 text-xs font-mono space-y-1.5"
                >
                  <div className="flex items-center justify-between text-blue-400">
                    <span className="flex items-center gap-1.5 font-bold">
                      <Zap className="w-3.5 h-3.5" /> Skill Invocation: {msg.toolCall.toolName}
                    </span>
                    <Badge variant="outline" className="text-[10px] py-0 text-emerald-400 border-emerald-500/30">SUCCESS</Badge>
                  </div>
                  <div className="text-zinc-400 text-[11px]">{msg.toolCall.action}</div>
                  <div className="text-zinc-300 text-[11px] pt-1 border-t border-zinc-900">
                    ➔ {msg.toolCall.outputSummary}
                  </div>
                </motion.div>
              )}

              {/* Message Bubble */}
              <div 
                className={`p-3.5 rounded-2xl text-sm leading-relaxed ${
                  msg.sender === "user" 
                    ? "bg-blue-600 text-white rounded-tr-none shadow-sm" 
                    : "bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 rounded-tl-none border border-zinc-200 dark:border-zinc-700/60"
                }`}
              >
                {msg.text}
              </div>

              {msg.sender === "user" && (
                <div className="text-[10px] text-zinc-400 text-right font-mono">
                  {msg.timestamp}
                </div>
              )}
            </div>

            {msg.sender === "user" && (
              <div className="w-8 h-8 rounded-lg bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center text-zinc-700 dark:text-zinc-300 shrink-0">
                <User className="w-4 h-4" />
              </div>
            )}
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center text-blue-400 shrink-0">
              <RefreshCw className="w-4 h-4 animate-spin" />
            </div>
            <div className="p-3 rounded-2xl bg-zinc-100 dark:bg-zinc-800 text-xs text-zinc-500 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
              Sentinel Agent is executing tool chain & evaluating safeguards...
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Sample Prompts */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 shrink-0">
        {samplePrompts.map((prompt, i) => (
          <button
            key={i}
            onClick={() => handleSend(prompt)}
            className="text-xs px-3 py-1.5 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-blue-500 hover:border-blue-500/50 transition-colors whitespace-nowrap"
          >
            "{prompt}"
          </button>
        ))}
      </div>

      {/* Input Bar */}
      <div className="relative shrink-0">
        <form 
          onSubmit={(e) => { e.preventDefault(); handleSend(); }}
          className="flex items-center gap-2 p-2 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm"
        >
          <input 
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Message ${selectedAgent} (e.g., Use Ego-Lite to crawl leads, or REA to inspect API)...`}
            className="flex-1 px-3 py-2 text-sm bg-transparent outline-none text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-500"
          />
          <Button 
            type="submit" 
            disabled={!input.trim()}
            className="bg-blue-600 hover:bg-blue-500 text-white p-2.5 rounded-lg"
          >
            <Send className="w-4 h-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}
