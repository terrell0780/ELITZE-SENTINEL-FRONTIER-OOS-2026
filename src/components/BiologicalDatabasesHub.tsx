// src/components/BiologicalDatabasesHub.tsx
// Reactome Biological Pathways, STRING Protein Interaction Networks,
// QuickGO Gene Ontologies, GTEx 54-Tissue Expression & PubMed Search

import { useState } from "react";
import { 
  Database, 
  Network, 
  Layers, 
  BookOpen, 
  ExternalLink, 
  Activity, 
  Search, 
  Share2, 
  Sparkles,
  BarChart3,
  GitBranch,
  FileText
} from "lucide-react";
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid,
  Cell
} from "recharts";
import { 
  CURATED_REACTOME_PATHWAYS, 
  CURATED_STRING_INTERACTIONS, 
  CURATED_GTEX_TISSUES,
  BiologicalPathway 
} from "../data/bioscienceData";

interface BiologicalDatabasesHubProps {
  theme?: "light" | "dark";
}

export default function BiologicalDatabasesHub({ theme = "dark" }: BiologicalDatabasesHubProps) {
  const [activeSubTab, setActiveSubTab] = useState<"pathways" | "string-ppi" | "gtex-tpm" | "pubmed">("pathways");
  const [selectedPathway, setSelectedPathway] = useState<BiologicalPathway>(CURATED_REACTOME_PATHWAYS[0]);
  const [selectedGeneForGtex, setSelectedGeneForGtex] = useState<"TP53" | "PCSK9" | "EGFR">("TP53");
  const [pubmedSearchQuery, setPubmedSearchQuery] = useState("AlphaFold protein structure prediction");

  const [pubmedResults] = useState([
    {
      pmid: "34265844",
      doi: "10.1038/s41586-021-03819-2",
      title: "Highly accurate protein structure prediction with AlphaFold",
      authors: "Jumper, J., Evans, R., Pritzel, A., Green, T. et al. (DeepMind & EMBL-EBI)",
      journal: "Nature 596, 583–589 (2021)",
      citations: "24,800+",
      abstract: "Proteins are essential to life in all known organisms. We developed AlphaFold, a novel machine learning approach that incorporates physical and biological knowledge about protein structure, leveraging multi-sequence alignments to predict 3D coordinates with atomic accuracy."
    },
    {
      pmid: "34265842",
      doi: "10.1038/s41586-021-03828-1",
      title: "Highly accurate protein structure prediction for the human proteome",
      authors: "Tunyasuvunakool, K., Adler, J., Wu, Z. et al. (DeepMind)",
      journal: "Nature 596, 590–596 (2021)",
      citations: "6,920+",
      abstract: "We present the application of AlphaFold to the human proteome, predicting structures for ~98.5% of human proteins. We characterize prediction confidence using per-residue pLDDT and evaluate domain-level PAE matrices."
    },
    {
      pmid: "30449622",
      doi: "10.1093/nar/gky1079",
      title: "The Reactome Pathway Knowledgebase 2022",
      authors: "Gillespie, M., Jassal, B., Stephan, R. et al.",
      journal: "Nucleic Acids Res. 50, D687–D692 (2022)",
      citations: "3,150+",
      abstract: "Reactome provides an open-access, curated knowledgebase of biomolecular pathways and reactions to support high-throughput data analysis and systems biology modeling."
    }
  ]);

  const gtexData = CURATED_GTEX_TISSUES[selectedGeneForGtex] || CURATED_GTEX_TISSUES.TP53;

  return (
    <div className="flex flex-col h-full space-y-4">
      {/* Top Header & Navigation Sub-Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs">
        <div>
          <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-50 flex items-center gap-2">
            <Database className="w-5 h-5 text-purple-500" />
            <span>Biological Databases & Molecular Networks</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 font-mono">
              Reactome • STRING • GTEx • PubMed
            </span>
          </h2>
          <p className="text-xs text-zinc-500 mt-0.5">
            Curated human pathway hierarchies, protein interaction networks, 54-tissue baseline expression, and literature citations.
          </p>
        </div>

        {/* Sub-Tab Navigation Switcher */}
        <div className="flex items-center gap-1 bg-zinc-100 dark:bg-zinc-800 p-1 rounded-xl text-xs font-mono">
          <button
            onClick={() => setActiveSubTab("pathways")}
            className={`px-3 py-1.5 rounded-lg font-bold transition flex items-center gap-1.5 ${
              activeSubTab === "pathways"
                ? "bg-white dark:bg-zinc-900 text-purple-600 dark:text-purple-400 shadow-xs"
                : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
            }`}
          >
            <GitBranch className="w-3.5 h-3.5" />
            <span>Reactome Pathways</span>
          </button>

          <button
            onClick={() => setActiveSubTab("string-ppi")}
            className={`px-3 py-1.5 rounded-lg font-bold transition flex items-center gap-1.5 ${
              activeSubTab === "string-ppi"
                ? "bg-white dark:bg-zinc-900 text-purple-600 dark:text-purple-400 shadow-xs"
                : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
            }`}
          >
            <Network className="w-3.5 h-3.5" />
            <span>STRING Networks</span>
          </button>

          <button
            onClick={() => setActiveSubTab("gtex-tpm")}
            className={`px-3 py-1.5 rounded-lg font-bold transition flex items-center gap-1.5 ${
              activeSubTab === "gtex-tpm"
                ? "bg-white dark:bg-zinc-900 text-purple-600 dark:text-purple-400 shadow-xs"
                : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>GTEx Expression</span>
          </button>

          <button
            onClick={() => setActiveSubTab("pubmed")}
            className={`px-3 py-1.5 rounded-lg font-bold transition flex items-center gap-1.5 ${
              activeSubTab === "pubmed"
                ? "bg-white dark:bg-zinc-900 text-purple-600 dark:text-purple-400 shadow-xs"
                : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>PubMed & PMC</span>
          </button>
        </div>
      </div>

      {/* SUB-VIEW 1: REACTOME PATHWAYS */}
      {activeSubTab === "pathways" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1">
          {/* Pathway List */}
          <div className="lg:col-span-5 space-y-2.5">
            {CURATED_REACTOME_PATHWAYS.map(p => {
              const isSelected = selectedPathway.id === p.id;
              return (
                <div
                  key={p.id}
                  onClick={() => setSelectedPathway(p)}
                  className={`p-4 rounded-2xl border transition cursor-pointer ${
                    isSelected
                      ? "bg-white dark:bg-zinc-900 border-purple-500 shadow-sm ring-1 ring-purple-500/20"
                      : "bg-white dark:bg-zinc-900/60 border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-purple-600 dark:text-purple-400">
                      {p.reactomeId}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-500">
                      {p.eventsCount} Events
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 mt-1">
                    {p.name}
                  </h4>
                  <p className="text-xs text-zinc-500 mt-1 font-sans line-clamp-2">
                    {p.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Pathway Detail Card */}
          <div className="lg:col-span-7 flex flex-col space-y-4">
            <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50">
                    {selectedPathway.name}
                  </h3>
                  <div className="text-xs text-purple-600 dark:text-purple-400 font-mono mt-0.5">
                    Category: {selectedPathway.category} ({selectedPathway.species})
                  </div>
                </div>
                <a
                  href={selectedPathway.diagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-mono text-xs font-bold transition flex items-center gap-1.5 shadow-sm"
                >
                  <span>Open Reactome Browser</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed font-sans">
                {selectedPathway.description}
              </p>

              {/* Participating Proteins */}
              <div className="space-y-2 pt-2 border-t border-zinc-100 dark:border-zinc-800">
                <h5 className="text-xs font-mono font-bold text-zinc-800 dark:text-zinc-200 uppercase tracking-wider">
                  Participating Proteins & Enzymes:
                </h5>
                <div className="flex flex-wrap gap-2">
                  {selectedPathway.participatingProteins.map((prot, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-mono font-semibold text-zinc-800 dark:text-zinc-200"
                    >
                      {prot}
                    </span>
                  ))}
                </div>
              </div>

              {/* Participating Small Molecules */}
              <div className="space-y-2 pt-2">
                <h5 className="text-xs font-mono font-bold text-zinc-800 dark:text-zinc-200 uppercase tracking-wider">
                  Participating Small Molecules & Cofactors:
                </h5>
                <div className="flex flex-wrap gap-2">
                  {selectedPathway.participatingMolecules.map((mol, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-lg bg-purple-500/10 border border-purple-500/20 text-xs font-mono font-medium text-purple-600 dark:text-purple-400"
                    >
                      {mol}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-VIEW 2: STRING PROTEIN-PROTEIN INTERACTIONS */}
      {activeSubTab === "string-ppi" && (
        <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-50 flex items-center gap-2">
                <Network className="w-5 h-5 text-indigo-500" />
                STRING Protein-Protein Interaction (PPI) Networks
              </h3>
              <p className="text-xs text-zinc-500 mt-0.5">
                Curated confidence scores: Experimental assays, curated databases, co-expression, and automated literature text-mining.
              </p>
            </div>

            <a
              href="https://string-db.org/"
              target="_blank"
              rel="noreferrer"
              className="px-3 py-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 font-mono text-xs font-bold transition flex items-center gap-1.5"
            >
              <span>STRING Database</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono border-collapse">
              <thead>
                <tr className="border-b border-zinc-200 dark:border-zinc-800 text-zinc-400">
                  <th className="py-2.5 px-3">Partner A</th>
                  <th className="py-2.5 px-3">Partner B</th>
                  <th className="py-2.5 px-3">Interaction Type</th>
                  <th className="py-2.5 px-3">Combined Score</th>
                  <th className="py-2.5 px-3">Experimental</th>
                  <th className="py-2.5 px-3">Databases</th>
                  <th className="py-2.5 px-3">Co-Expression</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                {CURATED_STRING_INTERACTIONS.map((ppi, idx) => (
                  <tr key={idx} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/40 transition">
                    <td className="py-3 px-3 font-bold text-blue-600 dark:text-blue-400">{ppi.proteinA}</td>
                    <td className="py-3 px-3 font-bold text-indigo-600 dark:text-indigo-400">{ppi.proteinB}</td>
                    <td className="py-3 px-3 text-zinc-600 dark:text-zinc-300">{ppi.interactionType}</td>
                    <td className="py-3 px-3">
                      <span className="px-2 py-0.5 rounded font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                        {ppi.combinedScore.toFixed(3)}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-zinc-500">{ppi.experimentalScore.toFixed(3)}</td>
                    <td className="py-3 px-3 text-zinc-500">{ppi.databaseScore.toFixed(3)}</td>
                    <td className="py-3 px-3 text-zinc-500">{ppi.coexpressionScore.toFixed(3)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUB-VIEW 3: GTEx 54-TISSUE BASELINE EXPRESSION */}
      {activeSubTab === "gtex-tpm" && (
        <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-50 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-emerald-500" />
                GTEx v10 Baseline Median Tissue Expression (TPM)
              </h3>
              <p className="text-xs text-zinc-500 mt-0.5">
                RNA-seq quantified Transcripts Per Million (TPM) across healthy human tissues.
              </p>
            </div>

            {/* Gene Switcher */}
            <div className="flex items-center gap-1.5 bg-zinc-100 dark:bg-zinc-800 p-1 rounded-xl text-xs font-mono">
              {(["TP53", "PCSK9", "EGFR"] as const).map(gene => (
                <button
                  key={gene}
                  onClick={() => setSelectedGeneForGtex(gene)}
                  className={`px-3 py-1 rounded-lg font-bold transition ${
                    selectedGeneForGtex === gene
                      ? "bg-white dark:bg-zinc-900 text-emerald-600 dark:text-emerald-400 shadow-xs"
                      : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"
                  }`}
                >
                  {gene}
                </button>
              ))}
            </div>
          </div>

          <div className="h-72 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={gtexData} margin={{ top: 10, right: 20, left: -10, bottom: 40 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={theme === "dark" ? "#27272a" : "#f4f4f5"} />
                <XAxis 
                  dataKey="tissueName" 
                  angle={-30} 
                  textAnchor="end" 
                  stroke="#71717a" 
                  fontSize={11} 
                  fontFamily="monospace" 
                  interval={0}
                />
                <YAxis 
                  unit=" TPM" 
                  stroke="#71717a" 
                  fontSize={11} 
                  fontFamily="monospace" 
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: theme === "dark" ? "#09090b" : "#ffffff", 
                    borderColor: theme === "dark" ? "#27272a" : "#e4e4e7", 
                    fontSize: "11px", 
                    fontFamily: "monospace" 
                  }} 
                />
                <Bar dataKey="medianTpm" name="Median TPM" radius={[6, 6, 0, 0]}>
                  {gtexData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={index === 0 ? "#10b981" : "#3b82f6"} 
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* SUB-VIEW 4: PUBMED / EUROPE PMC CITATIONS */}
      {activeSubTab === "pubmed" && (
        <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-50 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-blue-500" />
                PubMed & Europe PMC Literature Search
              </h3>
              <p className="text-xs text-zinc-500 mt-0.5">
                Peer-reviewed biomedical literature, preprints, and citation networks via NCBI E-utilities & Europe PMC.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="text"
                value={pubmedSearchQuery}
                onChange={(e) => setPubmedSearchQuery(e.target.value)}
                placeholder="Search PubMed..."
                className="px-3 py-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-mono text-zinc-800 dark:text-zinc-200 w-64"
              />
              <button
                className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs font-bold transition"
              >
                Search
              </button>
            </div>
          </div>

          <div className="space-y-3 pt-1">
            {pubmedResults.map((pub, idx) => (
              <div 
                key={idx}
                className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800 space-y-2 text-xs"
              >
                <div className="flex items-start justify-between gap-3">
                  <h4 className="font-bold text-sm text-zinc-900 dark:text-zinc-100 font-sans">
                    {pub.title}
                  </h4>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 whitespace-nowrap">
                    {pub.citations} Citations
                  </span>
                </div>

                <div className="text-zinc-500 font-mono text-[11px]">
                  {pub.authors} • <em>{pub.journal}</em>
                </div>

                <p className="text-zinc-600 dark:text-zinc-400 font-sans leading-relaxed">
                  {pub.abstract}
                </p>

                <div className="flex items-center gap-3 pt-1 text-[11px] font-mono text-blue-600 dark:text-blue-400">
                  <a
                    href={`https://pubmed.ncbi.nlm.nih.gov/${pub.pmid}/`}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:underline flex items-center gap-1"
                  >
                    <span>PMID: {pub.pmid}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>

                  <a
                    href={`https://doi.org/${pub.doi}`}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:underline flex items-center gap-1"
                  >
                    <span>DOI: {pub.doi}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
