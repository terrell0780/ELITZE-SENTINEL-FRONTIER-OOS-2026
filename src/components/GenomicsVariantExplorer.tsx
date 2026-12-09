// src/components/GenomicsVariantExplorer.tsx
// ClinVar Clinical Significance, gnomAD Allele Frequencies & Gene Constraints,
// DeepMind AlphaGenome Foundation Model Atlas Deep-Links

import { useState } from "react";
import { 
  Dna, 
  Search, 
  ExternalLink, 
  Star, 
  AlertTriangle, 
  CheckCircle2, 
  HelpCircle, 
  ShieldAlert, 
  Sparkles, 
  Layers, 
  Share2, 
  Activity,
  ArrowRight,
  Filter
} from "lucide-react";
import { 
  CURATED_GENOMIC_VARIANTS, 
  GeneticVariantRecord 
} from "../data/bioscienceData";

interface GenomicsVariantExplorerProps {
  theme?: "light" | "dark";
}

export default function GenomicsVariantExplorer({ theme = "dark" }: GenomicsVariantExplorerProps) {
  const [selectedVariant, setSelectedVariant] = useState<GeneticVariantRecord>(CURATED_GENOMIC_VARIANTS[0]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterSig, setFilterSig] = useState<string>("ALL");

  const filteredVariants = CURATED_GENOMIC_VARIANTS.filter(v => {
    const matchesSearch = 
      v.geneSymbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.rsId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.hgvsp.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.genomicCoordinates.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (filterSig === "ALL") return matchesSearch;
    return matchesSearch && v.clinicalSignificance === filterSig;
  });

  const getSignificanceColor = (sig: GeneticVariantRecord["clinicalSignificance"]) => {
    switch (sig) {
      case "Pathogenic":
      case "Likely Pathogenic":
        return "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20";
      case "Uncertain Significance (VUS)":
        return "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20";
      case "Likely Benign":
      case "Benign":
        return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20";
      default:
        return "bg-zinc-500/10 text-zinc-400 border-zinc-500/20";
    }
  };

  return (
    <div className="flex flex-col h-full space-y-4">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs">
        <div>
          <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-50 flex items-center gap-2">
            <Dna className="w-5 h-5 text-emerald-500" />
            <span>Genomics & Clinical Variant Explorer</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-mono">
              ClinVar • gnomAD • AlphaGenome
            </span>
          </h2>
          <p className="text-xs text-zinc-500 mt-0.5">
            Pathogenicity classifications, ACMG star evidence ratings, population allele constraints, and DeepMind AlphaGenome Atlas predictions.
          </p>
        </div>

        {/* Filter & Search */}
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              placeholder="Search rsID, gene (TP53), or coordinate..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8 pr-3 py-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs text-zinc-900 dark:text-zinc-100 font-mono placeholder-zinc-400 focus:outline-hidden focus:border-emerald-500 w-56 sm:w-72"
            />
          </div>

          <select
            value={filterSig}
            onChange={(e) => setFilterSig(e.target.value)}
            className="px-2.5 py-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-mono text-zinc-800 dark:text-zinc-200"
          >
            <option value="ALL">All Signif.</option>
            <option value="Pathogenic">Pathogenic</option>
            <option value="Likely Pathogenic">Likely Pathogenic</option>
            <option value="Uncertain Significance (VUS)">VUS</option>
            <option value="Benign">Benign</option>
          </select>
        </div>
      </div>

      {/* Main Grid: Variant Selector List + Deep Detail Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1">
        {/* Left Column: Variant Registry Cards */}
        <div className="lg:col-span-5 flex flex-col space-y-2.5 overflow-y-auto max-h-[640px]">
          {filteredVariants.map(variant => {
            const isSelected = selectedVariant.id === variant.id;
            return (
              <div
                key={variant.id}
                onClick={() => setSelectedVariant(variant)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                  isSelected
                    ? "bg-white dark:bg-zinc-900 border-emerald-500/60 shadow-md ring-1 ring-emerald-500/20"
                    : "bg-white dark:bg-zinc-900/60 border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-base text-zinc-900 dark:text-zinc-50 font-mono">
                        {variant.geneSymbol}
                      </span>
                      <span className="text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                        {variant.hgvsp}
                      </span>
                    </div>
                    <div className="text-xs text-zinc-400 font-mono mt-0.5">
                      {variant.rsId} • {variant.genomicCoordinates}
                    </div>
                  </div>

                  {/* ClinVar Significance Badge */}
                  <span className={`text-[10px] px-2 py-0.5 rounded-lg border font-mono font-bold ${getSignificanceColor(variant.clinicalSignificance)}`}>
                    {variant.clinicalSignificance}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs font-mono text-zinc-500 mt-3 pt-2 border-t border-zinc-100 dark:border-zinc-800/60">
                  <span className="truncate max-w-[200px]">
                    {variant.phenotypeConditions[0]}
                  </span>
                  {/* ACMG Review Stars */}
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {Array.from({ length: 4 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3 h-3 ${i < variant.acmgReviewStars ? "fill-amber-400" : "text-zinc-600 dark:text-zinc-700"}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: Deep Variant Dossier & AlphaGenome Link Generator */}
        <div className="lg:col-span-7 flex flex-col space-y-4">
          {/* Main Dossier Card */}
          <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-50 flex items-center gap-2">
                  <span>{selectedVariant.geneSymbol}: {selectedVariant.hgvsp}</span>
                  <span className={`text-xs px-2.5 py-0.5 rounded-full border font-mono font-bold ${getSignificanceColor(selectedVariant.clinicalSignificance)}`}>
                    {selectedVariant.clinicalSignificance}
                  </span>
                </h3>
                <div className="text-xs text-zinc-500 font-mono mt-1">
                  Transcript: {selectedVariant.transcript} • cDNA: {selectedVariant.hgvsc}
                </div>
              </div>

              <div className="text-right font-mono text-xs text-zinc-400">
                <div>ClinVar RCV</div>
                <div className="font-bold text-zinc-200">{selectedVariant.variationId}</div>
              </div>
            </div>

            {/* Evidence & Biological Mechanism */}
            <div className="p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-950/70 border border-zinc-200 dark:border-zinc-800 text-xs leading-relaxed space-y-1">
              <div className="font-mono font-bold text-zinc-400 text-[11px]">ACMG / ClinGen Evidence Summary:</div>
              <p className="text-zinc-700 dark:text-zinc-300 font-sans">
                {selectedVariant.evidenceSummary}
              </p>
              <div className="text-[11px] font-mono text-zinc-500 pt-1">
                Review Status: <strong className="text-zinc-300">{selectedVariant.reviewStatus}</strong> ({selectedVariant.acmgReviewStars} / 4 stars)
              </div>
            </div>

            {/* gnomAD Population Frequencies & Gene Constraints */}
            <div className="space-y-2">
              <h4 className="text-xs font-mono font-bold text-zinc-900 dark:text-zinc-100 uppercase tracking-wider flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-blue-500" />
                <span>gnomAD Population Genetics & Constraint Metrics</span>
              </h4>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs font-mono">
                <div className="p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800">
                  <div className="text-[10px] text-zinc-400">Global Allele Freq (AF)</div>
                  <div className="text-sm font-bold text-blue-600 dark:text-blue-400 mt-0.5">
                    {selectedVariant.gnomadGlobalAf < 0.0001 
                      ? selectedVariant.gnomadGlobalAf.toExponential(2) 
                      : (selectedVariant.gnomadGlobalAf * 100).toFixed(4) + "%"}
                  </div>
                  <div className="text-[10px] text-zinc-500">Exome Count: {selectedVariant.gnomadExomeCount}</div>
                </div>

                <div className="p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800">
                  <div className="text-[10px] text-zinc-400">Homozygote Count</div>
                  <div className="text-sm font-bold text-zinc-800 dark:text-zinc-200 mt-0.5">
                    {selectedVariant.gnomadHomozygoteCount}
                  </div>
                  <div className="text-[10px] text-emerald-500">Extremely Rare</div>
                </div>

                <div className="p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800">
                  <div className="text-[10px] text-zinc-400">Gene pLI Score</div>
                  <div className="text-sm font-bold text-indigo-600 dark:text-indigo-400 mt-0.5">
                    {selectedVariant.pliScore.toFixed(2)}
                  </div>
                  <div className="text-[10px] text-zinc-500">
                    {selectedVariant.pliScore >= 0.9 ? "LoF Intolerant (pLI≥0.9)" : "LoF Tolerant"}
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800">
                  <div className="text-[10px] text-zinc-400">LOEUF Metric</div>
                  <div className="text-sm font-bold text-purple-600 dark:text-purple-400 mt-0.5">
                    {selectedVariant.loeufScore.toFixed(2)}
                  </div>
                  <div className="text-[10px] text-zinc-500">Strong constraint</div>
                </div>
              </div>
            </div>

            {/* DeepMind AlphaGenome Foundation Model Deep-Links */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-blue-950/30 to-indigo-950/30 border border-blue-500/30 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-blue-400 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-blue-400" />
                  Google DeepMind AlphaGenome Atlas Link
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/20 text-blue-300">
                  Epigenomic & Expression Effect
                </span>
              </div>

              <p className="text-xs text-zinc-300 font-sans leading-relaxed">
                Direct integration with DeepMind's AlphaGenome Foundation Model. Predicts genome-wide chromatin accessibility (ATAC/DNase), histone marks (H3K4me3, H3K27ac), and tissue expression impact.
              </p>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="font-mono text-xs text-zinc-300">
                  Predicted Expression Delta: <strong className={selectedVariant.alphaGenomeEffectScore < 0 ? "text-rose-400" : "text-emerald-400"}>
                    {selectedVariant.alphaGenomeEffectScore > 0 ? "+" : ""}{selectedVariant.alphaGenomeEffectScore.toFixed(2)} log2FC
                  </strong>
                </div>

                <a
                  href={selectedVariant.alphaGenomeLocusUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs font-bold transition flex items-center gap-1.5 shadow-sm shadow-blue-600/30"
                >
                  <span>Open in AlphaGenome Atlas</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Outbound Authoritative Database Links */}
            <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] font-mono">
              <a
                href={`https://www.ncbi.nlm.nih.gov/clinvar/variation/${selectedVariant.variationId}/`}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 transition flex items-center gap-1"
              >
                <span>NCBI ClinVar</span>
                <ExternalLink className="w-3 h-3" />
              </a>

              <a
                href={`https://gnomad.broadinstitute.org/variant/${selectedVariant.genomicCoordinates.replace(/:/g, "-")}?dataset=gnomad_r4`}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 transition flex items-center gap-1"
              >
                <span>gnomAD v4 Browser</span>
                <ExternalLink className="w-3 h-3" />
              </a>

              <a
                href={`https://www.ncbi.nlm.nih.gov/snp/${selectedVariant.rsId}`}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 transition flex items-center gap-1"
              >
                <span>dbSNP ({selectedVariant.rsId})</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
