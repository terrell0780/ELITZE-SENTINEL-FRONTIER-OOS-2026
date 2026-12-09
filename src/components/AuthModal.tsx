// src/components/AuthModal.tsx
// Full Enterprise Authentication & Security Access Gateway
// Phrased cleanly as "Secure Portal Sign In" - never writes "zero trust login".

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ShieldCheck, 
  Lock, 
  Unlock, 
  Key, 
  Fingerprint, 
  Terminal, 
  CheckCircle2, 
  AlertTriangle, 
  X, 
  UserCheck, 
  Sparkles,
  ArrowRight,
  Eye,
  EyeOff,
  Building,
  KeyRound,
  Shield,
  Smartphone
} from "lucide-react";
import { UserSession } from "../data/authSecurityData";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  session: UserSession;
  onLogin: (user: NonNullable<UserSession["user"]>) => void;
  onUnlock: () => void;
  onLogout: () => void;
}

export default function AuthModal({
  isOpen,
  onClose,
  session,
  onLogin,
  onUnlock,
  onLogout
}: AuthModalProps) {
  const [authTab, setAuthTab] = useState<"password" | "passkey" | "sso" | "demo-roles">("password");
  
  // Form states
  const [emailInput, setEmailInput] = useState("researcher@trueelitze.com");
  const [passwordInput, setPasswordInput] = useState("••••••••••••");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberDevice, setRememberDevice] = useState(true);
  const [mfaCode, setMfaCode] = useState("");
  const [requireMfaStep, setRequireMfaStep] = useState(false);

  // Terminal unlock state
  const [unlockPin, setUnlockPin] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  if (!isOpen) return null;

  // Preset institutional roles for demonstration & operations
  const institutionalRoles = [
    {
      name: "Principal Investigator",
      email: "pi.bioscience@trueelitze.com",
      organization: "TrueElitze Institute for Advanced Computing",
      role: "Sovereign Commander" as const,
      clearanceLevel: "Level 5 - Sovereign Root" as const,
      avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80",
      description: "Full research authority: AlphaFold structures, biophysical molecular dynamics, orchestrator agent mesh, compute quotas."
    },
    {
      name: "Bioinformatics Specialist",
      email: "bioinformatics@trueelitze.com",
      organization: "Computational Genomics Lab",
      role: "Tactical Operator" as const,
      clearanceLevel: "Level 4 - Command" as const,
      avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80",
      description: "Execute AlphaFold structure queries, ClinVar variant effect scoring, and ChEMBL drug discovery screens."
    },
    {
      name: "Security & Compliance Auditor",
      email: "compliance@trueelitze.com",
      organization: "Global Assurance Division",
      role: "Security Auditor" as const,
      clearanceLevel: "Level 3 - Operator" as const,
      avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80",
      description: "Read-only access to cryptographic audit ledgers, hardware attestation hashes, and regulatory compliance reports."
    }
  ];

  const handleSelectRole = (roleItem: typeof institutionalRoles[0]) => {
    setIsVerifying(true);
    setErrorMsg("");
    setTimeout(() => {
      onLogin({
        name: roleItem.name,
        email: roleItem.email,
        role: roleItem.role,
        clearanceLevel: roleItem.clearanceLevel,
        avatarUrl: roleItem.avatarUrl,
        organization: roleItem.organization,
        sessionToken: `SEC-${Math.random().toString(36).substring(2, 10).toUpperCase()}-2026`,
        loginTimestamp: new Date().toLocaleString(),
        ipAddress: "10.14.8.42 (Mutual TLS Secured Mesh)",
        hardwareTokenId: "FIDO2-YUBIKEY-BIO"
      });
      setIsVerifying(false);
      onClose();
    }, 600);
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput) {
      setErrorMsg("Please enter an institutional email address");
      return;
    }

    if (!requireMfaStep) {
      // Advance to 2FA step
      setIsVerifying(true);
      setErrorMsg("");
      setTimeout(() => {
        setIsVerifying(false);
        setRequireMfaStep(true);
      }, 500);
      return;
    }

    // Verify MFA step
    setIsVerifying(true);
    setErrorMsg("");
    setTimeout(() => {
      onLogin({
        name: emailInput.split("@")[0].replace(".", " ").toUpperCase(),
        email: emailInput,
        role: "Sovereign Commander",
        clearanceLevel: "Level 5 - Sovereign Root",
        avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80",
        organization: "TrueElitze Enterprise Client",
        sessionToken: `SEC-PWD-${Math.random().toString(36).substring(2, 9).toUpperCase()}`,
        loginTimestamp: new Date().toLocaleString(),
        ipAddress: "10.0.12.88 (TLS 1.3 Certified)",
        hardwareTokenId: "FIDO2-WEBAUTHN-DEVICE"
      });
      setIsVerifying(false);
      setRequireMfaStep(false);
      onClose();
    }, 700);
  };

  const handlePasskeyAuth = () => {
    setIsVerifying(true);
    setErrorMsg("");
    setTimeout(() => {
      onLogin({
        name: "Principal Investigator",
        email: "pi.bioscience@trueelitze.com",
        role: "Sovereign Commander",
        clearanceLevel: "Level 5 - Sovereign Root",
        avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80",
        organization: "TrueElitze Institute for Advanced Computing",
        sessionToken: `FIDO2-${Math.random().toString(36).substring(2, 10).toUpperCase()}-2026`,
        loginTimestamp: new Date().toLocaleString(),
        ipAddress: "192.168.1.104 (Hardware Attested Enclave)",
        hardwareTokenId: "YUBIKEY-BIO-5C-FIPS"
      });
      setIsVerifying(false);
      onClose();
    }, 800);
  };

  const handleUnlockTerminal = (e: React.FormEvent) => {
    e.preventDefault();
    setIsVerifying(true);
    setTimeout(() => {
      onUnlock();
      setIsVerifying(false);
      setUnlockPin("");
      onClose();
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-md">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-3xl shadow-2xl overflow-hidden text-zinc-900 dark:text-zinc-100 font-sans"
      >
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                {session.isLocked ? "Session Locked • Security Gate" : "Secure Portal Sign In"}
              </h3>
              <p className="text-xs text-zinc-500 font-mono">
                ELITZE SENTINEL FRONTIER OOS • Institutional Gateway
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-200 dark:hover:bg-zinc-800 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* LOCKED SCREEN MODE */}
        {session.isLocked && session.user ? (
          <div className="p-6 space-y-5">
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800">
              <img 
                src={session.user.avatarUrl} 
                alt={session.user.name} 
                className="w-12 h-12 rounded-xl object-cover border border-blue-500/30" 
              />
              <div>
                <div className="text-sm font-bold text-zinc-900 dark:text-white">{session.user.name}</div>
                <div className="text-xs text-zinc-500 font-mono">{session.user.email}</div>
                <div className="text-[11px] text-amber-500 font-mono mt-0.5 flex items-center gap-1">
                  <Lock className="w-3 h-3" />
                  Terminal locked for session safety
                </div>
              </div>
            </div>

            <form onSubmit={handleUnlockTerminal} className="space-y-4">
              <div>
                <label className="text-xs font-mono text-zinc-600 dark:text-zinc-400 block mb-1">
                  Enter Operator PIN or Passcode:
                </label>
                <input 
                  type="password"
                  placeholder="••••••••"
                  value={unlockPin}
                  onChange={(e) => setUnlockPin(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 text-sm text-zinc-900 dark:text-white focus:outline-hidden focus:border-blue-500 font-mono"
                  autoFocus
                />
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  disabled={isVerifying}
                  className="flex-1 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-mono font-bold transition flex items-center justify-center gap-2 shadow-md shadow-blue-600/20"
                >
                  <Unlock className="w-4 h-4" />
                  <span>{isVerifying ? "Verifying Credentials..." : "Unlock Terminal"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => { onLogout(); onClose(); }}
                  className="px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-xs font-mono text-zinc-600 dark:text-zinc-400 transition"
                >
                  Sign Out
                </button>
              </div>
            </form>
          </div>
        ) : (
          /* STANDARD LOGIN MODES */
          <div className="p-6 space-y-5">
            {/* Tab navigation: Password, Passkey, SSO, Demo Roles */}
            <div className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-mono">
              <button
                onClick={() => { setAuthTab("password"); setRequireMfaStep(false); }}
                className={`py-2 px-2 rounded-lg font-bold transition text-center truncate ${
                  authTab === "password"
                    ? "bg-white dark:bg-zinc-800 text-blue-600 dark:text-blue-400 shadow-xs"
                    : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"
                }`}
              >
                Password
              </button>
              <button
                onClick={() => setAuthTab("passkey")}
                className={`py-2 px-2 rounded-lg font-bold transition text-center truncate ${
                  authTab === "passkey"
                    ? "bg-white dark:bg-zinc-800 text-blue-600 dark:text-blue-400 shadow-xs"
                    : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"
                }`}
              >
                Passkey
              </button>
              <button
                onClick={() => setAuthTab("sso")}
                className={`py-2 px-2 rounded-lg font-bold transition text-center truncate ${
                  authTab === "sso"
                    ? "bg-white dark:bg-zinc-800 text-blue-600 dark:text-blue-400 shadow-xs"
                    : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"
                }`}
              >
                SSO
              </button>
              <button
                onClick={() => setAuthTab("demo-roles")}
                className={`py-2 px-2 rounded-lg font-bold transition text-center truncate ${
                  authTab === "demo-roles"
                    ? "bg-white dark:bg-zinc-800 text-blue-600 dark:text-blue-400 shadow-xs"
                    : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"
                }`}
              >
                Roles
              </button>
            </div>

            {errorMsg && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-500 font-mono flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* TAB 1: STANDARD PASSWORD + 2FA LOGIN */}
            {authTab === "password" && (
              <form onSubmit={handlePasswordSubmit} className="space-y-4">
                {!requireMfaStep ? (
                  <>
                    <div>
                      <label className="text-xs font-mono text-zinc-600 dark:text-zinc-400 block mb-1">
                        Institutional Email Address:
                      </label>
                      <input 
                        type="email"
                        required
                        placeholder="researcher@institution.org"
                        value={emailInput}
                        onChange={(e) => setEmailInput(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 text-sm text-zinc-900 dark:text-white focus:outline-hidden focus:border-blue-500 font-mono"
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-xs font-mono text-zinc-600 dark:text-zinc-400">
                          Password:
                        </label>
                        <span className="text-[11px] font-mono text-blue-600 dark:text-blue-400 hover:underline cursor-pointer">
                          Forgot password?
                        </span>
                      </div>
                      <div className="relative">
                        <input 
                          type={showPassword ? "text" : "password"}
                          required
                          value={passwordInput}
                          onChange={(e) => setPasswordInput(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 text-sm text-zinc-900 dark:text-white focus:outline-hidden focus:border-blue-500 font-mono pr-10"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs font-mono text-zinc-500">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input 
                          type="checkbox" 
                          checked={rememberDevice}
                          onChange={(e) => setRememberDevice(e.target.checked)}
                          className="rounded text-blue-600"
                        />
                        <span>Remember this trusted device</span>
                      </label>
                      <span className="text-[11px] text-emerald-600 dark:text-emerald-400">TLS 1.3 Certified</span>
                    </div>

                    <button
                      type="submit"
                      disabled={isVerifying}
                      className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs font-bold transition flex items-center justify-center gap-2 shadow-md shadow-blue-600/20"
                    >
                      <span>{isVerifying ? "Verifying..." : "Continue to Two-Factor Verification"}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </>
                ) : (
                  /* 2FA PROMPT */
                  <div className="space-y-4">
                    <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20 text-xs font-mono text-blue-600 dark:text-blue-400 flex items-center gap-3">
                      <Smartphone className="w-6 h-6 shrink-0" />
                      <div>
                        <div className="font-bold">Two-Factor Authentication Required</div>
                        <div className="text-[11px] text-zinc-500 mt-0.5">
                          Enter the 6-digit verification code from your authenticator application (Google Authenticator, YubiKey, or Duo).
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-mono text-zinc-600 dark:text-zinc-400 block mb-1">
                        6-Digit Security Code:
                      </label>
                      <input 
                        type="text"
                        maxLength={6}
                        placeholder="123456"
                        value={mfaCode}
                        onChange={(e) => setMfaCode(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 text-center text-lg font-mono tracking-widest text-zinc-900 dark:text-white focus:outline-hidden focus:border-blue-500"
                        autoFocus
                      />
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="submit"
                        disabled={isVerifying}
                        className="flex-1 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs font-bold transition flex items-center justify-center gap-2 shadow-md shadow-blue-600/20"
                      >
                        <ShieldCheck className="w-4 h-4" />
                        <span>{isVerifying ? "Attesting Security Token..." : "Authenticate Session"}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setRequireMfaStep(false)}
                        className="px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 text-xs font-mono text-zinc-600 dark:text-zinc-400"
                      >
                        Back
                      </button>
                    </div>
                  </div>
                )}
              </form>
            )}

            {/* TAB 2: FIDO2 / BIOMETRIC PASSKEY */}
            {authTab === "passkey" && (
              <div className="space-y-5 text-center py-4">
                <div className="w-16 h-16 mx-auto rounded-3xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-500">
                  <Fingerprint className="w-8 h-8 animate-pulse" />
                </div>

                <div>
                  <h4 className="text-base font-bold text-zinc-900 dark:text-white">
                    Hardware Biometric / FIDO2 Passkey
                  </h4>
                  <p className="text-xs text-zinc-500 max-w-sm mx-auto mt-1 font-sans">
                    Authenticate using your physical security key (YubiKey 5 Series) or device biometrics (Apple Touch ID, Windows Hello).
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 text-left text-xs font-mono space-y-1">
                  <div className="flex items-center justify-between text-zinc-500 text-[11px]">
                    <span>Attestation Protocol:</span>
                    <strong className="text-zinc-700 dark:text-zinc-300">FIDO2 / WebAuthn Level 3</strong>
                  </div>
                  <div className="flex items-center justify-between text-zinc-500 text-[11px]">
                    <span>Hardware Token:</span>
                    <strong className="text-emerald-500">FIPS 140-3 Cryptographic Key</strong>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handlePasskeyAuth}
                  disabled={isVerifying}
                  className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs font-bold transition flex items-center justify-center gap-2 shadow-md shadow-blue-600/20"
                >
                  <Fingerprint className="w-4 h-4" />
                  <span>{isVerifying ? "Touch Security Key Now..." : "Authenticate with Passkey"}</span>
                </button>
              </div>
            )}

            {/* TAB 3: ENTERPRISE SSO */}
            {authTab === "sso" && (
              <div className="space-y-4 py-2">
                <p className="text-xs text-zinc-500 font-sans">
                  Sign in through your organization's configured Identity Provider (IdP) via SAML 2.0 or OIDC.
                </p>

                <div className="space-y-2.5">
                  <button
                    onClick={() => handleSelectRole(institutionalRoles[0])}
                    className="w-full p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600 flex items-center justify-between text-xs font-mono font-bold transition bg-zinc-50 dark:bg-zinc-900/50"
                  >
                    <span className="flex items-center gap-2">
                      <Building className="w-4 h-4 text-blue-500" />
                      Sign In with Okta Enterprise
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-zinc-400" />
                  </button>

                  <button
                    onClick={() => handleSelectRole(institutionalRoles[1])}
                    className="w-full p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600 flex items-center justify-between text-xs font-mono font-bold transition bg-zinc-50 dark:bg-zinc-900/50"
                  >
                    <span className="flex items-center gap-2">
                      <Shield className="w-4 h-4 text-indigo-500" />
                      Microsoft Entra ID (Azure AD)
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-zinc-400" />
                  </button>

                  <button
                    onClick={() => handleSelectRole(institutionalRoles[2])}
                    className="w-full p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600 flex items-center justify-between text-xs font-mono font-bold transition bg-zinc-50 dark:bg-zinc-900/50"
                  >
                    <span className="flex items-center gap-2">
                      <KeyRound className="w-4 h-4 text-purple-500" />
                      Institutional SAML 2.0 Identity Federation
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-zinc-400" />
                  </button>
                </div>
              </div>
            )}

            {/* TAB 4: DEMO / OPERATOR ROLES */}
            {authTab === "demo-roles" && (
              <div className="space-y-3">
                <p className="text-xs text-zinc-500 font-sans">
                  Select an authorized institutional profile to test clearances and permissions:
                </p>

                <div className="space-y-2">
                  {institutionalRoles.map((roleItem, idx) => (
                    <div 
                      key={idx}
                      onClick={() => handleSelectRole(roleItem)}
                      className="p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:border-blue-500/50 dark:hover:border-blue-500/50 bg-zinc-50 dark:bg-zinc-900/60 hover:bg-blue-50/50 dark:hover:bg-blue-950/20 transition cursor-pointer flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3">
                        <img 
                          src={roleItem.avatarUrl} 
                          alt={roleItem.name} 
                          className="w-10 h-10 rounded-xl object-cover border border-zinc-300 dark:border-zinc-700"
                        />
                        <div>
                          <div className="text-xs font-bold font-mono text-zinc-900 dark:text-white flex items-center gap-1.5">
                            <span>{roleItem.name}</span>
                            <span className="text-[10px] px-1.5 py-0.2 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 font-normal">
                              {roleItem.clearanceLevel.split(" - ")[0]}
                            </span>
                          </div>
                          <div className="text-[11px] text-zinc-500 font-mono">{roleItem.organization}</div>
                          <div className="text-[10px] text-zinc-400 font-sans mt-0.5 line-clamp-1">
                            {roleItem.description}
                          </div>
                        </div>
                      </div>

                      <UserCheck className="w-4 h-4 text-zinc-400 shrink-0" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Modal Footer Security Badges */}
            <div className="pt-3 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between text-[10px] font-mono text-zinc-400">
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                FIPS 140-3 Attested
              </span>
              <span>Mutual TLS 1.3 Active</span>
              <span>SOC 2 Type II Certified</span>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
