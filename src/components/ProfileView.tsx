import { useState } from "react";
import { motion } from "motion/react";
import { 
  User, 
  Mail, 
  ShieldCheck, 
  Key, 
  Check, 
  Copy, 
  Terminal, 
  Clock, 
  Smartphone, 
  LogOut,
  Building
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "./ui/Card";
import { Button } from "./ui/Button";
import { Badge } from "./ui/Badge";

export default function ProfileView() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copy = (val: string, id: string) => {
    navigator.clipboard.writeText(val);
    setCopiedKey(id);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div className="space-y-8 pb-12 max-w-4xl mx-auto">
      {/* Banner */}
      <div className="relative rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-6 md:p-8 overflow-hidden shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center gap-6">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white text-3xl font-bold shadow-lg shrink-0">
            TH
          </div>
          <div className="space-y-1.5 flex-1">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">Terrell Hall</h1>
              <Badge variant="success">Sovereign SuperAdmin</Badge>
            </div>
            <div className="text-xs text-zinc-500 font-mono">
              Contact: <strong className="text-zinc-700 dark:text-zinc-300">tsh_cook@hotmail.com</strong> • e-Transfer: <strong className="text-zinc-700 dark:text-zinc-300">terrell0780@gmail.com</strong>
            </div>
            <div className="text-xs text-zinc-600 dark:text-zinc-400">Founder & Principal Architect • TrueElitze Digital</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* API Credentials */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Key className="w-4 h-4 text-amber-500" />
              Sovereign Master API Key
            </CardTitle>
            <CardDescription>Used to authenticate CLI daemons and remote agent nodes.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-xs">
            <div className="p-3 rounded-lg bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 flex items-center justify-between font-mono">
              <span className="text-zinc-800 dark:text-zinc-200 truncate">sk_sentinel_live_984f...a810b4</span>
              <button 
                onClick={() => copy("sk_sentinel_live_984fa810b4cd42918e77a", "master-key")}
                className="text-zinc-400 hover:text-zinc-100 ml-2"
              >
                {copiedKey === "master-key" ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
            <div className="text-zinc-500 text-[11px]">
              Full cryptographic permissions granted for mesh orchestration and deployment.
            </div>
          </CardContent>
        </Card>

        {/* Security & 2FA */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              Authentication & Security
            </CardTitle>
            <CardDescription>Multi-factor authentication status and session controls.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-xs">
            <div className="flex items-center justify-between p-2 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
              <div className="flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-blue-500" />
                <span>Hardware 2FA / WebAuthn</span>
              </div>
              <Badge variant="success">Active</Badge>
            </div>
            <div className="flex items-center justify-between p-2 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-purple-500" />
                <span>Session Duration</span>
              </div>
              <span className="font-mono text-zinc-400">14 Days</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
