import React, { useState } from "react";
import { 
  Menu, 
  Bell, 
  Search, 
  User, 
  Sun, 
  Moon, 
  CheckCircle2, 
  ShieldCheck, 
  Keyboard, 
  Lock, 
  Unlock, 
  Globe, 
  KeyRound,
  ExternalLink
} from "lucide-react";
import { Button } from "./ui/Button";
import { UserSession, OFFICIAL_COPYRIGHT } from "../data/authSecurityData";

interface TopbarProps {
  onMenuClick: () => void;
  activeTab: string;
  theme: "light" | "dark";
  toggleTheme: () => void;
  onNavigate?: (tab: string) => void;
  onOpenCommandPalette?: () => void;
  onOpenShortcuts?: () => void;
  onOpenLegal?: () => void;
  onOpenAuth?: () => void;
  onLockTerminal?: () => void;
  session?: UserSession;
}

export default function Topbar({ 
  onMenuClick, 
  activeTab, 
  theme, 
  toggleTheme, 
  onNavigate, 
  onOpenCommandPalette, 
  onOpenShortcuts,
  onOpenLegal,
  onOpenAuth,
  onLockTerminal,
  session
}: TopbarProps) {
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <header className="flex items-center justify-between h-16 px-4 md:px-6 border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80 backdrop-blur shrink-0 transition-colors z-30 relative">
      <div className="flex items-center gap-3">
        <Button 
          variant="ghost" 
          size="icon" 
          className="lg:hidden text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50" 
          onClick={onMenuClick}
        >
          <Menu className="w-5 h-5" />
        </Button>
        <div>
          <h1 className="text-lg md:text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 flex items-center gap-2">
            <span>{activeTab}</span>
            {session?.user && (
              <span className="hidden sm:inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                {session.user.clearanceLevel.split(" - ")[0]}
              </span>
            )}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-1.5 sm:gap-2">
        {/* Switch to Public Landing Page */}
        <button
          onClick={() => onNavigate?.("Landing Page")}
          className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 text-xs text-zinc-600 dark:text-zinc-400 transition"
          title="Open Landing Page"
        >
          <Globe className="w-3.5 h-3.5 text-blue-500" />
          <span className="font-medium">Landing Page</span>
        </button>

        {/* Legal & Zero Trust Modal Trigger */}
        <button
          onClick={onOpenLegal}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 dark:bg-blue-950/40 dark:hover:bg-blue-900/50 border border-blue-200 dark:border-blue-900/50 text-xs text-blue-600 dark:text-blue-400 transition font-mono"
          title="View Legal, Trust & Zero Trust Governance"
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span className="hidden md:inline">Legal & Zero Trust</span>
        </button>

        {/* Command Palette Trigger Button (Ctrl + K) */}
        <button
          onClick={onOpenCommandPalette}
          className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-xl bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 text-xs text-zinc-500 dark:text-zinc-400 transition cursor-pointer shadow-xs"
          title="Open Command Palette (Ctrl+K or Cmd+K)"
        >
          <Search className="w-3.5 h-3.5 text-blue-500" />
          <span className="hidden md:inline font-medium">Command</span>
          <kbd className="hidden sm:flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-mono font-bold rounded bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 border border-zinc-300 dark:border-zinc-700">
            Ctrl+K
          </kbd>
        </button>
        
        {/* Keyboard Shortcuts Trigger */}
        <Button 
          variant="ghost" 
          size="icon" 
          className="text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50" 
          onClick={onOpenShortcuts}
          title="Keyboard Shortcuts Cheat Sheet (?)"
        >
          <Keyboard className="w-5 h-5" />
        </Button>

        {/* Theme Switcher */}
        <Button 
          variant="ghost" 
          size="icon" 
          className="text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50" 
          onClick={toggleTheme}
          title="Toggle Light/Dark Mode"
        >
          {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </Button>

        {/* Notifications Bell */}
        <div className="relative">
          <Button 
            variant="ghost" 
            size="icon" 
            className="text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 relative"
            onClick={() => setShowNotifications(!showNotifications)}
            title="System Alerts"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-zinc-950"></span>
          </Button>

          {showNotifications && (
            <div className="absolute right-0 top-12 w-80 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-2xl p-4 z-50 text-xs space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-zinc-200 dark:border-zinc-800">
                <span className="font-bold text-zinc-900 dark:text-zinc-50">System Notifications</span>
                <span className="text-[10px] text-zinc-400">Zero Trust Ledger</span>
              </div>
              <div className="space-y-2">
                <div className="p-2 rounded bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-zinc-900 dark:text-zinc-200">Zero-Trust Shield Active</div>
                    <div className="text-zinc-500 text-[11px]">Hardware TPM 2.0 attestation confirmed for Enclave 04.</div>
                  </div>
                </div>
                <div className="p-2 rounded bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-zinc-900 dark:text-zinc-200">Orchestrator-Judge Online</div>
                    <div className="text-zinc-500 text-[11px]">Arbiter rubric scoring at 94% confidence ceiling.</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* User Authentication & Clearance Status */}
        {session?.isAuthenticated && session.user ? (
          <div className="flex items-center gap-1.5 ml-1">
            <button
              onClick={onLockTerminal}
              className="p-1.5 rounded-lg text-zinc-400 hover:text-amber-400 hover:bg-zinc-800 transition"
              title="Lock Terminal"
            >
              <Lock className="w-4 h-4" />
            </button>
            <button
              onClick={onOpenAuth}
              className="flex items-center gap-2 p-1 pl-1.5 pr-2 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-blue-500/50 transition"
              title={`Logged in as ${session.user.name} (${session.user.role})`}
            >
              <img 
                src={session.user.avatarUrl} 
                alt={session.user.name} 
                className="w-6 h-6 rounded-full object-cover border border-blue-400/40" 
              />
              <span className="hidden xl:inline text-xs font-mono font-medium text-zinc-700 dark:text-zinc-300 max-w-[100px] truncate">
                {session.user.name}
              </span>
            </button>
          </div>
        ) : (
          <Button 
            variant="default" 
            size="sm" 
            onClick={onOpenAuth}
            className="ml-1 bg-blue-600 hover:bg-blue-500 text-white text-xs font-mono gap-1.5 rounded-xl shadow-xs"
          >
            <KeyRound className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Sign In</span>
          </Button>
        )}
      </div>
    </header>
  );
}
