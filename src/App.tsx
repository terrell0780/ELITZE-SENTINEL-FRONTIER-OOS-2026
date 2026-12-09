import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  LayoutDashboard, 
  Crosshair, 
  Target, 
  Radio, 
  MessageSquare, 
  Menu,
  Sparkles,
  ShieldCheck,
  Globe
} from "lucide-react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Topbar from "./components/Topbar";
import GodsEyeView from "./components/GodsEyeView";
import OrchestratorJudge from "./components/OrchestratorJudge";
import CommandPalette from "./components/CommandPalette";
import KeyboardShortcutsModal from "./components/KeyboardShortcutsModal";
import LandingPage from "./components/LandingPage";
import LegalZeroTrustModal from "./components/LegalZeroTrustModal";
import AuthModal from "./components/AuthModal";
import ZeroTrustSecurityView from "./components/ZeroTrustSecurityView";
import AuditTrail from "./components/AuditTrail";
import BioscienceWorkbench from "./components/BioscienceWorkbench";
import AgentReach from "./components/AgentReach";
import CommercializationHub from "./components/CommercializationHub";
import TeamChat from "./components/TeamChat";
import UniversalIntegrationHub from "./components/UniversalIntegrationHub";
import InfoHub from "./components/InfoHub";
import AgentSkillsHub from "./components/AgentSkillsHub";
import UniversalDeploy from "./components/UniversalDeploy";
import SafeguardsManager from "./components/SafeguardsManager";
import AgentChat from "./components/AgentChat";
import LeadGeneration from "./components/LeadGeneration";
import IntegrationsView from "./components/IntegrationsView";
import SettingsView from "./components/SettingsView";
import ProfileView from "./components/ProfileView";
import UpgradeView from "./components/UpgradeView";
import ResourceUtilizationPanel from "./components/ResourceUtilizationPanel";
import { Microscope } from "lucide-react";
import { UserSession } from "./data/authSecurityData";
import { recordAuditEvent } from "./data/auditTrailData";

export default function App() {
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [shortcutsModalOpen, setShortcutsModalOpen] = useState(false);
  const [legalModalOpen, setLegalModalOpen] = useState(false);
  const [legalDefaultSection, setLegalDefaultSection] = useState("zero-trust");
  const [authModalOpen, setAuthModalOpen] = useState(false);

  // Zero-Trust Session State persisted in localStorage
  const [session, setSession] = useState<UserSession>(() => {
    const saved = localStorage.getItem("elitze_user_session");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // Fallback to default
      }
    }
    return {
      isAuthenticated: true,
      isLocked: false,
      user: {
        name: "Terrell Hall",
        email: "tsh_cook@hotmail.com",
        role: "Sovereign Commander",
        clearanceLevel: "Level 5 - Sovereign Root",
        avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80",
        organization: "TrueElitze Digital",
        sessionToken: "ZT-ROOT-7729-2026",
        loginTimestamp: "2026-10-18 06:40:12",
        ipAddress: "192.168.1.104 (Mutual TLS Enclave)",
        hardwareTokenId: "YUBIKEY-BIO-5C-FIPS"
      }
    };
  });

  useEffect(() => {
    localStorage.setItem("elitze_user_session", JSON.stringify(session));
  }, [session]);

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  // Global Ctrl+K / Cmd+K and ? (Cheat Sheet) Hotkey Triggers
  useEffect(() => {
    let pendingGKey = false;
    let pendingGTimeout: NodeJS.Timeout | null = null;

    const handleKeyDown = (e: KeyboardEvent) => {
      const isInput = ["INPUT", "TEXTAREA", "SELECT"].includes((e.target as HTMLElement)?.tagName);
      
      // Ctrl+K or Cmd+K: Command Palette
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandPaletteOpen(prev => !prev);
        return;
      }

      // If typing in input, skip single-key shortcuts
      if (isInput) return;

      // ? hotkey: Keyboard Shortcuts Cheat Sheet
      if (e.key === "?" || (e.shiftKey && e.key === "/")) {
        e.preventDefault();
        setShortcutsModalOpen(prev => !prev);
        return;
      }

      // Two-key G navigation sequence (e.g., G then D, G then O, G then G, G then H)
      if (e.key.toLowerCase() === "g" && !pendingGKey) {
        pendingGKey = true;
        if (pendingGTimeout) clearTimeout(pendingGTimeout);
        pendingGTimeout = setTimeout(() => {
          pendingGKey = false;
        }, 1200);
        return;
      }

      if (pendingGKey) {
        pendingGKey = false;
        const k = e.key.toLowerCase();
        if (k === "d") setActiveTab("Dashboard");
        else if (k === "h") setActiveTab("Landing Page");
        else if (k === "g") setActiveTab("God's Eye View");
        else if (k === "o") setActiveTab("Orchestrator-Judge");
        else if (k === "t") setActiveTab("Task History");
        else if (k === "s") setActiveTab("Skills Hub");
        else if (k === "u") setActiveTab("Universal Deploy");
        else if (k === "f") setActiveTab("Safeguards");
        else if (k === "z") setActiveTab("Legal & Zero Trust");
        else if (k === "a") setActiveTab("Audit Trail");
        else if (k === "b") setActiveTab("Bioscience Workbench");
        else if (k === "l") setActiveTab("Lead Generation");
        else if (k === "r") setActiveTab("Agent Reach");
        else if (k === "m") setActiveTab("Team Chat");
        else if (k === ",") setActiveTab("Settings");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      if (pendingGTimeout) clearTimeout(pendingGTimeout);
    };
  }, []);

  // Automated Zero-Trust Audit Trail State Transition Capture
  const previousTabRef = useRef<string>(activeTab);
  useEffect(() => {
    if (previousTabRef.current !== activeTab) {
      const fromTab = previousTabRef.current;
      const toTab = activeTab;
      previousTabRef.current = activeTab;

      // Automatically capture and log system view transitions
      recordAuditEvent({
        action: "VIEW_STATE_TRANSITION",
        category: "STATE_TRANSITION",
        target: `Workspace View: ${toTab}`,
        details: `Operator navigated from '${fromTab}' to '${toTab}'. Zero Trust access policy validated.`,
        severity: ["God's Eye View", "Safeguards", "Universal Deploy", "Settings", "Audit Trail"].includes(toTab) ? "MEDIUM" : "LOW",
        zeroTrustDecision: "ALLOW",
        actorName: session.user?.name || "Terrell Hall (TrueElitze Digital)",
        actorRole: session.user?.role || "Sovereign Commander",
        actorClearance: session.user?.clearanceLevel || "Level 5 - Sovereign Root",
        complianceStandards: ["NIST SP 800-207", "SOC 2 CC6.1"]
      });
    }
  }, [activeTab, session]);

  const toggleTheme = () => setTheme(prev => prev === "dark" ? "light" : "dark");

  const handleLogin = (user: NonNullable<UserSession["user"]>) => {
    setSession({
      isAuthenticated: true,
      isLocked: false,
      user
    });

    // Automatically capture login authentication in the Zero-Trust Audit Trail
    recordAuditEvent({
      action: "AUTHENTICATION_SUCCESS",
      category: "AUTHENTICATION",
      target: `User Account: ${user.email}`,
      details: `Successful Zero-Trust authentication for ${user.name} (${user.role}). Hardware token ${user.hardwareTokenId} attested.`,
      severity: "INFO",
      zeroTrustDecision: "ALLOW",
      actorName: user.name,
      actorRole: user.role,
      actorClearance: user.clearanceLevel,
      complianceStandards: ["NIST SP 800-207", "SOC 2 CC6.1", "ISO 27001 A.12.4"]
    });
  };

  const handleUnlock = () => {
    setSession(prev => ({
      ...prev,
      isLocked: false
    }));

    // Automatically capture unlock state transition in the Audit Trail
    recordAuditEvent({
      action: "TERMINAL_UNLOCK_SUCCESS",
      category: "AUTHENTICATION",
      target: "Terminal Core Workspace",
      details: `Terminal session unlocked for ${session.user?.name || "Sovereign Operator"}. Zero-Trust passkey re-verified.`,
      severity: "LOW",
      zeroTrustDecision: "ALLOW",
      actorName: session.user?.name || "Terrell Hall",
      actorRole: session.user?.role || "Sovereign Commander",
      actorClearance: session.user?.clearanceLevel || "Level 5 - Sovereign Root"
    });
  };

  const handleLockTerminal = () => {
    setSession(prev => ({
      ...prev,
      isLocked: true
    }));
    setAuthModalOpen(true);

    // Automatically capture terminal lock in the Audit Trail
    recordAuditEvent({
      action: "TERMINAL_LOCKOUT_ENGAGED",
      category: "STATE_TRANSITION",
      target: "Terminal Core Workspace",
      details: "Operator engaged immediate Zero-Trust lock terminal safeguard. UI inputs sealed.",
      severity: "MEDIUM",
      zeroTrustDecision: "CHALLENGE",
      actorName: session.user?.name || "Terrell Hall",
      actorRole: session.user?.role || "Sovereign Commander",
      actorClearance: session.user?.clearanceLevel || "Level 5 - Sovereign Root"
    });
  };

  const handleLogout = () => {
    const actorName = session.user?.name || "Operator";
    const actorRole = session.user?.role || "Sovereign Commander";
    const actorClearance = session.user?.clearanceLevel || "Level 5 - Sovereign Root";

    setSession({
      isAuthenticated: false,
      isLocked: false,
      user: null
    });

    // Automatically capture logout in the Audit Trail
    recordAuditEvent({
      action: "USER_SESSION_TERMINATED",
      category: "AUTHENTICATION",
      target: "Auth Gateway & Tokens",
      details: `Session closed for ${actorName}. Local authentication tokens wiped from volatile memory.`,
      severity: "INFO",
      zeroTrustDecision: "ALLOW",
      actorName,
      actorRole,
      actorClearance
    });
  };

  const handleOpenLegalModal = (sectionId?: string) => {
    if (sectionId) setLegalDefaultSection(sectionId);
    setLegalModalOpen(true);

    // Capture legal/zero-trust inspection in audit trail
    recordAuditEvent({
      action: "LEGAL_COMPLIANCE_INSPECTED",
      category: "SECURITY_POLICY",
      target: `Legal Policy: ${sectionId || "zero-trust"}`,
      details: `Operator opened statutory legal and Zero Trust compliance modal (${sectionId || "zero-trust"}).`,
      severity: "INFO",
      zeroTrustDecision: "ALLOW",
      actorName: session.user?.name || "Terrell Hall",
      actorRole: session.user?.role || "Sovereign Commander",
      actorClearance: session.user?.clearanceLevel || "Level 5 - Sovereign Root"
    });
  };

  const renderActiveContent = () => {
    switch (activeTab) {
      case "Landing Page":
        return (
          <LandingPage 
            onLaunchConsole={() => setActiveTab("Dashboard")}
            onOpenLegal={handleOpenLegalModal}
            onOpenAuth={() => setAuthModalOpen(true)}
            theme={theme}
            toggleTheme={toggleTheme}
          />
        );
      case "Security & Legal Compliance":
      case "Legal & Zero Trust":
        return (
          <ZeroTrustSecurityView 
            theme={theme} 
            session={session} 
            onOpenAuth={() => setAuthModalOpen(true)} 
          />
        );
      case "Audit Trail":
        return (
          <AuditTrail 
            theme={theme} 
            session={session} 
            onNavigate={setActiveTab} 
          />
        );
      case "Bioscience Workbench":
      case "Bioscience":
        return <BioscienceWorkbench theme={theme} onNavigate={setActiveTab} />;
      case "3D Molecular Studio":
        return <BioscienceWorkbench theme={theme} onNavigate={setActiveTab} defaultSubTab="3d-studio" />;
      case "Molecular Dynamics Lab":
        return <BioscienceWorkbench theme={theme} onNavigate={setActiveTab} defaultSubTab="molecular-dynamics" />;
      case "Cheminformatics & Drugs":
        return <BioscienceWorkbench theme={theme} onNavigate={setActiveTab} defaultSubTab="cheminformatics" />;
      case "Genomics & Variants":
        return <BioscienceWorkbench theme={theme} onNavigate={setActiveTab} defaultSubTab="genomics" />;
      case "Biological Databases":
        return <BioscienceWorkbench theme={theme} onNavigate={setActiveTab} defaultSubTab="pathways" />;
      case "Dashboard":
        return <Dashboard theme={theme} initialView="overview" onNavigate={setActiveTab} />;
      case "God's Eye View":
        return <GodsEyeView theme={theme} onNavigate={setActiveTab} />;
      case "Orchestrator-Judge":
        return <OrchestratorJudge theme={theme} />;
      case "Agent Reach":
        return <AgentReach theme={theme} />;
      case "Team Chat":
        return <TeamChat theme={theme} />;
      case "Integrations & Embed":
      case "Integrations":
        return <UniversalIntegrationHub theme={theme} />;
      case "Task History":
        return <Dashboard theme={theme} initialView="tasks" onNavigate={setActiveTab} />;
      case "Skills Hub":
        return <AgentSkillsHub theme={theme} />;
      case "Universal Deploy":
        return <UniversalDeploy theme={theme} />;
      case "Safeguards":
        return <SafeguardsManager theme={theme} />;
      case "Agent Chat":
        return <AgentChat theme={theme} />;
      case "Commercialization Hub":
      case "Commercialization":
        return <CommercializationHub theme={theme} onNavigate={setActiveTab} />;
      case "Lead Generation":
      case "Real-Time Leads":
        return <LeadGeneration onPushToReach={() => setActiveTab("Agent Reach")} onPushToCrm={() => setActiveTab("Task History")} />;
      case "Info Hub":
        return <InfoHub />;
      case "Settings":
        return <SettingsView theme={theme} toggleTheme={toggleTheme} onOpenShortcuts={() => setShortcutsModalOpen(true)} />;
      case "Profile":
        return <ProfileView />;
      case "Upgrade":
        return <UpgradeView />;
      default:
        return <Dashboard theme={theme} onNavigate={setActiveTab} />;
    }
  };

  const isLandingTab = activeTab === "Landing Page";

  const mobileNavItems = [
    { name: "Dashboard", label: "Overview", icon: LayoutDashboard },
    { name: "Bioscience Workbench", label: "Bioscience", icon: Microscope },
    { name: "Lead Generation", label: "Leads", icon: Target },
    { name: "God's Eye View", label: "God's Eye", icon: Crosshair },
    { name: "Landing Page", label: "Portal", icon: Globe }
  ];

  return (
    <div className={`flex h-screen overflow-hidden font-sans transition-colors duration-300 ${theme === "dark" ? "bg-zinc-950 text-zinc-50" : "bg-zinc-50 text-zinc-950"}`}>
      {/* Mobile Sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar (Responsive off-canvas on mobile/tablet, fixed on desktop) - hidden when in full landing page mode if desired or kept accessible */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 transform transition-transform duration-200 ease-in-out lg:relative lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <Sidebar activeTab={activeTab} setActiveTab={(t) => { setActiveTab(t); setSidebarOpen(false); }} />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        <Topbar 
          onMenuClick={() => setSidebarOpen(true)} 
          activeTab={activeTab} 
          theme={theme}
          toggleTheme={toggleTheme}
          onNavigate={setActiveTab}
          onOpenCommandPalette={() => setCommandPaletteOpen(true)}
          onOpenShortcuts={() => setShortcutsModalOpen(true)}
          onOpenLegal={() => handleOpenLegalModal("zero-trust")}
          onOpenAuth={() => setAuthModalOpen(true)}
          onLockTerminal={handleLockTerminal}
          session={session}
        />

        <main className={`flex-1 overflow-y-auto ${isLandingTab ? "p-0" : "p-3 sm:p-5 md:p-8"} pb-20 lg:pb-8 custom-scrollbar ${theme === "dark" ? "" : "bg-zinc-100/50"}`}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.15 }}
              className="h-full"
            >
              {renderActiveContent()}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Persistent Agent Resource Utilization Panel (shown when in mission control tabs) */}
        {!isLandingTab && <ResourceUtilizationPanel theme={theme} mode="footer" />}

        {/* Mobile & Tablet Friendly Bottom Quick Navigation Bar */}
        <nav className="lg:hidden fixed bottom-7 left-0 right-0 z-40 bg-zinc-950/95 border-t border-zinc-800/90 backdrop-blur-md px-2 py-1.5 flex items-center justify-around shadow-2xl">
          {mobileNavItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.name;
            return (
              <button
                key={item.name}
                onClick={() => setActiveTab(item.name)}
                className={`flex flex-col items-center justify-center p-1.5 rounded-xl transition-all ${
                  isActive ? "text-blue-400 font-bold" : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? "text-blue-400 scale-110" : "text-zinc-500"}`} />
                <span className="text-[10px] mt-0.5 font-mono">{item.label}</span>
              </button>
            );
          })}
          
          <button
            onClick={() => setSidebarOpen(true)}
            className="flex flex-col items-center justify-center p-1.5 rounded-xl text-zinc-500 hover:text-zinc-300"
          >
            <Menu className="w-4 h-4" />
            <span className="text-[10px] mt-0.5 font-mono">More</span>
          </button>
        </nav>
      </div>

      {/* Global Command Palette Overlay (Triggered via Ctrl+K / Cmd+K) */}
      <CommandPalette 
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onNavigate={setActiveTab}
        theme={theme}
        toggleTheme={toggleTheme}
        onOpenShortcuts={() => setShortcutsModalOpen(true)}
      />

      {/* Keyboard Shortcuts Cheat Sheet Modal (Triggered via ? or Settings) */}
      <KeyboardShortcutsModal
        isOpen={shortcutsModalOpen}
        onClose={() => setShortcutsModalOpen(false)}
        onNavigate={setActiveTab}
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        toggleTheme={toggleTheme}
      />

      {/* Legal & Zero Trust Governance Modal */}
      <LegalZeroTrustModal
        isOpen={legalModalOpen}
        onClose={() => setLegalModalOpen(false)}
        defaultSectionId={legalDefaultSection}
      />

      {/* Zero Trust Sovereign Authentication Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        session={session}
        onLogin={handleLogin}
        onUnlock={handleUnlock}
        onLogout={handleLogout}
      />
    </div>
  );
}
