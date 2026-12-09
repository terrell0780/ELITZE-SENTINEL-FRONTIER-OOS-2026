import * as React from "react"
import { motion, AnimatePresence } from "motion/react"
import { AlertTriangle, X } from "lucide-react"
import { cn } from "@/src/lib/utils"

interface ToastProps {
  message: string;
  type?: "warning" | "error" | "info";
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, type = "info", onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
      className={cn(
        "flex items-center gap-3 px-4 py-3 rounded-lg border shadow-lg backdrop-blur-md min-w-[300px]",
        {
          "bg-yellow-500/10 border-yellow-500/50 text-yellow-500": type === "warning",
          "bg-red-500/10 border-red-500/50 text-red-500": type === "error",
          "bg-zinc-900/90 border-zinc-800 text-zinc-100": type === "info",
        }
      )}
    >
      <AlertTriangle className="w-5 h-5 shrink-0" />
      <p className="text-sm font-medium flex-1">{message}</p>
      <button 
        onClick={onClose}
        className="p-1 hover:bg-white/10 rounded-md transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  );
}

export function ToastContainer({ children }: { children: React.ReactNode }) {
  return (
    <div className="fixed bottom-12 right-4 z-50 flex flex-col gap-2 pointer-events-none">
      <div className="pointer-events-auto">
        {children}
      </div>
    </div>
  );
}
