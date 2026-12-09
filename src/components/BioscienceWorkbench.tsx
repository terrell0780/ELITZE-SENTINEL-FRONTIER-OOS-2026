// src/components/BioscienceWorkbench.tsx
// Unified Bioscience Research Workbench
// Integrates 3D Molecular Studio, Molecular Dynamics Lab, Cheminformatics & Drug Discovery,
// Genomics & Variant Explorer, and Biological Databases Hub

import { useState } from "react";
import { 
  Microscope, 
  Layers, 
  Activity, 
  FlaskConical, 
  Dna, 
  Database, 
  Sparkles, 
  FileCode, 
  Share2, 
  Download, 
  Info,
  ChevronRight,
  ExternalLink,
  ShieldCheck,
  Zap
} from "lucide-react";
import Molecular3DViewer from "./Molecular3DViewer";
import MolecularDynamicsLab from "./MolecularDynamicsLab";
import CheminformaticsLab from "./CheminformaticsLab";
import GenomicsVariantExplorer from "./GenomicsVariantExplorer";
import BiologicalDatabasesHub from "./BiologicalDatabasesHub";
import { CURATED_PROTEIN_TARGETS, ProteinStructureTarget } from "../data/bioscienceData";

interface BioscienceWorkbenchProps {
  theme?: "light" | "dark";
  onNavigate?: (tab: string) => void;
  defaultSubTab?: "3d-studio" | "molecular-dynamics" | "cheminformatics" | "genomics" | "pathways";
}

export default function BioscienceWorkbench({
  theme = "dark",
  onNavigate,
  defaultSubTab = "3d-studio"
}: BioscienceWorkbenchProps) {
  const [activeTab, setActiveTab] = useState<"3d-studio" | "molecular-dynamics" | "cheminformatics" | "genomics" | "pathways">(defaultSubTab);
  const [activeTarget, setActiveTarget] = useState<ProteinStructureTarget>(CURATED_PROTEIN_TARGETS[0]);

  return (
    <div className="flex flex-col h-full space-y-4">
      {/* Top Banner & Discipline Selector Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
            <Microscope className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 font-sans">
                Bioscience & Computational Biology Workbench
              </h1>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 font-mono font-bold">
                AlphaFold • PDB • PubChem • ChEMBL • ClinVar • DeepMind
              </span>
            </div>
            <p className="text-xs text-zinc-500 font-sans mt-0.5">
              Unified scientific research station for macromolecular structure analysis, molecular dynamics simulation, cheminformatics, and genetic variation.
            </p>
          </div>
        </div>

        {/* Global Action: Citation & Research Export */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-zinc-400">Current Target:</span>
          <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700">
            {activeTarget.geneSymbol} ({activeTarget.uniprotAccession})
          </span>
        </div>
      </div>

      {/* Primary Sub-Tabs Navigation Bar */}
      <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-mono">
        <button
          onClick={() => setActiveTab("3d-studio")}
          className={`flex-1 min-w-[150px] py-2 px-3 rounded-xl font-bold transition flex items-center justify-center gap-2 ${
            activeTab === "3d-studio"
              ? "bg-blue-600 text-white shadow-sm shadow-blue-500/20"
              : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-100"
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>3D Molecular Studio</span>
        </button>

        <button
          onClick={() => setActiveTab("molecular-dynamics")}
          className={`flex-1 min-w-[150px] py-2 px-3 rounded-xl font-bold transition flex items-center justify-center gap-2 ${
            activeTab === "molecular-dynamics"
              ? "bg-emerald-600 text-white shadow-sm shadow-emerald-500/20"
              : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-100"
          }`}
        >
          <Activity className="w-4 h-4" />
          <span>Molecular Dynamics Lab</span>
        </button>

        <button
          onClick={() => setActiveTab("cheminformatics")}
          className={`flex-1 min-w-[150px] py-2 px-3 rounded-xl font-bold transition flex items-center justify-center gap-2 ${
            activeTab === "cheminformatics"
              ? "bg-indigo-600 text-white shadow-sm shadow-indigo-500/20"
              : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-100"
          }`}
        >
          <FlaskConical className="w-4 h-4" />
          <span>Cheminformatics & Drugs</span>
        </button>

        <button
          onClick={() => setActiveTab("genomics")}
          className={`flex-1 min-w-[150px] py-2 px-3 rounded-xl font-bold transition flex items-center justify-center gap-2 ${
            activeTab === "genomics"
              ? "bg-teal-600 text-white shadow-sm shadow-teal-500/20"
              : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-100"
          }`}
        >
          <Dna className="w-4 h-4" />
          <span>Genomics & Variants</span>
        </button>

        <button
          onClick={() => setActiveTab("pathways")}
          className={`flex-1 min-w-[150px] py-2 px-3 rounded-xl font-bold transition flex items-center justify-center gap-2 ${
            activeTab === "pathways"
              ? "bg-purple-600 text-white shadow-sm shadow-purple-500/20"
              : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-100"
          }`}
        >
          <Database className="w-4 h-4" />
          <span>Biological Databases</span>
        </button>
      </div>

      {/* Dynamic Content Views */}
      <div className="flex-1 min-h-0">
        {activeTab === "3d-studio" && (
          <Molecular3DViewer
            initialTarget={activeTarget}
            onTargetChange={setActiveTarget}
            theme={theme}
          />
        )}

        {activeTab === "molecular-dynamics" && (
          <MolecularDynamicsLab theme={theme} />
        )}

        {activeTab === "cheminformatics" && (
          <CheminformaticsLab theme={theme} />
        )}

        {activeTab === "genomics" && (
          <GenomicsVariantExplorer theme={theme} />
        )}

        {activeTab === "pathways" && (
          <BiologicalDatabasesHub theme={theme} />
        )}
      </div>
    </div>
  );
}
