// src/data/bioscienceData.ts
// Authoritative Bioscience Data, Models & Benchmarks
// Incorporating AlphaFold DB, RCSB PDB, UniProtKB, PubChem, ChEMBL, ClinVar, gnomAD, Reactome, STRING, GTEx

export interface ProteinStructureTarget {
  id: string;
  uniprotAccession: string;
  geneSymbol: string;
  proteinName: string;
  organism: string;
  taxId: number;
  sequenceLength: number;
  description: string;
  functionSummary: string;
  subcellularLocation: string;
  pdbId?: string;
  experimentalResolution?: string;
  experimentalMethod?: string;
  alphaFoldEntryId: string;
  meanPlddt: number;
  plddtCategory: "Very High (>90)" | "Confident (70-90)" | "Low (50-70)" | "Very Low (<50)";
  cifUrl: string;
  pdbUrl: string;
  paeDocUrl: string;
  activeSites: { residue: number; name: string; description: string }[];
  knownLigands: { name: string; chemblId?: string; pubchemCid?: number; affinity?: string }[];
  pathwayNames: string[];
  clinvarAssociatedCount: number;
  domains: { name: string; start: number; end: number; description: string }[];
  sampleSequence: string;
}

export interface SmallMoleculeCompound {
  cid: number;
  name: string;
  synonyms: string[];
  canonicalSmiles: string;
  isomericSmiles: string;
  molecularFormula: string;
  molecularWeight: number;
  xLogP: number;
  tpsa: number; // Topological Polar Surface Area (Å²)
  hBondDonors: number;
  hBondAcceptors: number;
  rotatableBonds: number;
  complexity: number;
  chemblId: string;
  mechanismOfAction: string;
  primaryTarget: string;
  targetUniProt: string;
  clinicalPhase: 1 | 2 | 3 | 4;
  approvalStatus: "Approved Drug" | "Clinical Candidate" | "Investigational";
  indication: string;
  bioactivities: {
    target: string;
    assayType: "IC50" | "Ki" | "Kd" | "EC50";
    value: number;
    units: string;
    pChembl: number;
  }[];
  lipinskiPassed: boolean;
  veberPassed: boolean;
  ruleViolations: string[];
}

export interface GeneticVariantRecord {
  id: string;
  variationId: string;
  rsId: string;
  geneSymbol: string;
  transcript: string;
  genomicCoordinates: string; // e.g., "chr17:7674220"
  refAllele: string;
  altAllele: string;
  hgvsc: string;
  hgvsp: string;
  consequence: "Missense" | "Nonsense (Stop Gained)" | "Frameshift" | "Splice Site Disruption" | "Synonymous";
  clinicalSignificance: "Pathogenic" | "Likely Pathogenic" | "Uncertain Significance (VUS)" | "Likely Benign" | "Benign";
  acmgReviewStars: 0 | 1 | 2 | 3 | 4;
  reviewStatus: string;
  phenotypeConditions: string[];
  gnomadGlobalAf: number;
  gnomadExomeCount: number;
  gnomadHomozygoteCount: number;
  pliScore: number; // Probability of loss-of-function intolerance
  loeufScore: number; // Loss-of-function observed/expected upper bound
  alphaGenomeEffectScore: number; // Predicted log2 fold change in expression/chromatin
  alphaGenomeLocusUrl: string;
  evidenceSummary: string;
}

export interface MolecularDynamicsTrajectoryPoint {
  timePs: number; // picoseconds
  rmsdAngstrom: number; // Å
  radiusOfGyrationNm: number; // nm
  potentialEnergyKjMol: number;
  kineticEnergyKjMol: number;
  totalEnergyKjMol: number;
  temperatureKelvin: number;
  hydrogenBondsCount: number;
  secondaryStructureHelixPct: number;
  secondaryStructureSheetPct: number;
}

export interface BiologicalPathway {
  id: string;
  reactomeId: string;
  name: string;
  category: string;
  species: string;
  eventsCount: number;
  participatingProteins: string[];
  participatingMolecules: string[];
  description: string;
  diagramUrl: string;
}

export interface ProteinProteinInteraction {
  proteinA: string;
  proteinB: string;
  combinedScore: number; // 0.0 - 1.0 (STRING format)
  experimentalScore: number;
  databaseScore: number;
  textminingScore: number;
  coexpressionScore: number;
  interactionType: "Direct Binding" | "Enzyme-Substrate" | "Complex Member" | "Regulatory";
}

export interface TissueExpressionProfile {
  tissueName: string;
  category: "Brain" | "Cardiovascular" | "Digestive" | "Endocrine" | "Immune" | "Respiratory" | "Reproductive" | "Metabolic";
  medianTpm: number; // Transcripts Per Million (GTEx v10)
  percentileRank: number;
}

// ==========================================
// CURATED TARGET PROTEINS
// ==========================================
export const CURATED_PROTEIN_TARGETS: ProteinStructureTarget[] = [
  {
    id: "p53-human",
    uniprotAccession: "P04637",
    geneSymbol: "TP53",
    proteinName: "Cellular tumor antigen p53",
    organism: "Homo sapiens",
    taxId: 9606,
    sequenceLength: 393,
    description: "Master tumor suppressor regulating cell cycle arrest, senescence, and apoptosis in response to DNA damage and oncogenic stress.",
    functionSummary: "Acts as a sequence-specific transcription factor binding as a tetramer to canonical response elements. Frequently mutated in >50% of human cancers.",
    subcellularLocation: "Nucleus, Cytoplasm, Mitochondrion",
    pdbId: "1TUP",
    experimentalResolution: "2.20 Å",
    experimentalMethod: "X-ray Diffraction",
    alphaFoldEntryId: "AF-P04637-F1",
    meanPlddt: 74.2,
    plddtCategory: "Confident (70-90)",
    cifUrl: "https://alphafold.ebi.ac.uk/files/AF-P04637-F1-model_v6.cif",
    pdbUrl: "https://alphafold.ebi.ac.uk/files/AF-P04637-F1-model_v6.pdb",
    paeDocUrl: "https://alphafold.ebi.ac.uk/files/AF-P04637-F1-predicted_aligned_error_v6.json",
    activeSites: [
      { residue: 175, name: "Arg175", description: "Structural zinc-binding coordination pocket (hotspot mutation R175H)" },
      { residue: 248, name: "Arg248", description: "Direct DNA minor groove contact residue (hotspot mutation R248W/Q)" },
      { residue: 273, name: "Arg273", description: "Direct phosphate backbone contact residue (hotspot mutation R273H/C)" }
    ],
    knownLigands: [
      { name: "Zinc Ion (Zn2+)", affinity: "Kd < 10 pM" },
      { name: "Nutlin-3a (MDM2 inhibitor)", chemblId: "CHEMBL502390", affinity: "IC50 = 90 nM" },
      { name: "APR-246 / Eprenetapopt", chemblId: "CHEMBL410884", affinity: "Covalent cysteinyl reactivator" }
    ],
    pathwayNames: [
      "Transcriptional Activation of Cell Cycle Arrest",
      "p53-Dependent Apoptotic Pathway",
      "Cellular Response to DNA Damage Stimuli"
    ],
    clinvarAssociatedCount: 1420,
    domains: [
      { name: "Transactivation Domain 1 (TAD1)", start: 1, end: 40, description: "Binds MDM2 negative regulator" },
      { name: "Proline-Rich Domain", start: 61, end: 94, description: "Essential for apoptotic transactivation" },
      { name: "DNA-Binding Domain (DBD)", start: 102, end: 292, description: "Core beta-sandwich containing Zn-coordinating loop" },
      { name: "Tetramerization Domain (OD)", start: 325, end: 356, description: "Forms functional dimer-of-dimers" }
    ],
    sampleSequence: "MEEPQSDPSVEPPLSQETFSDLWKLLPENNVLSPLPSQAMDDLMLSPDDIEQWFTEDPGPDEAPRMPEAAPPVAPAPAAPTPAAPAPAPSWPLSSSVPSQKTYQGSYGFRLGFLHSGTAKSVTCTYSPALNKMFCQLAKTCPVQLWVDSTPPPGTRVRAMAIYKQSQHMTEVVRRCPHHERCSDSDGLAPPQHLIRVEGNLRVEYLDDRNTFRHSVVVPYEPPEVGSDCTTIHYNYMCNSSCMGGMNRRPILTIITLEDSSGNLLGRNSFEVRVCACPGRDRRTEEENLRKKGEPHHELPPGSTKRALPNNTSSSPQPKKKPLDGEYFTLQIRGRERFEMFRELNEALELKDAQAGKEPGGSRAHSSHLKSKKGQSTSRHKKLMFKTEGPDSD"
  },
  {
    id: "abl1-human",
    uniprotAccession: "P00520",
    geneSymbol: "ABL1",
    proteinName: "Tyrosine-protein kinase ABL1",
    organism: "Homo sapiens",
    taxId: 9606,
    sequenceLength: 1130,
    description: "Non-receptor tyrosine-protein kinase that plays a role in cell growth, survival, and cytoskeleton remodeling. Oncogenic BCR-ABL1 fusion drives Chronic Myeloid Leukemia (CML).",
    functionSummary: "Phosphorylates key downstream effectors. Target of first-generation tyrosine kinase inhibitors like Imatinib (Gleevec) and second/third-generation inhibitors (Dasatinib, Ponatinib).",
    subcellularLocation: "Cytoplasm, Nucleus, Cytoskeleton",
    pdbId: "1IEP",
    experimentalResolution: "2.10 Å",
    experimentalMethod: "X-ray Diffraction",
    alphaFoldEntryId: "AF-P00520-F1",
    meanPlddt: 82.5,
    plddtCategory: "Confident (70-90)",
    cifUrl: "https://alphafold.ebi.ac.uk/files/AF-P00520-F1-model_v6.cif",
    pdbUrl: "https://alphafold.ebi.ac.uk/files/AF-P00520-F1-model_v6.pdb",
    paeDocUrl: "https://alphafold.ebi.ac.uk/files/AF-P00520-F1-predicted_aligned_error_v6.json",
    activeSites: [
      { residue: 315, name: "Thr315", description: "Gatekeeper residue; T315I mutation causes clinical resistance to Imatinib" },
      { residue: 382, name: "Asp382", description: "Catalytic DFG motif involved in magnesium coordination" },
      { residue: 271, name: "Lys271", description: "Conserved catalytic lysine participating in ATP alpha/beta phosphate transfer" }
    ],
    knownLigands: [
      { name: "Imatinib (STI-571 / Gleevec)", chemblId: "CHEMBL941", pubchemCid: 5291, affinity: "IC50 = 38 nM" },
      { name: "Dasatinib (Sprycel)", chemblId: "CHEMBL1421", pubchemCid: 3062316, affinity: "IC50 = 0.5 nM" },
      { name: "Ponatinib (Iclusig)", chemblId: "CHEMBL1171837", pubchemCid: 24826799, affinity: "IC50 = 0.37 nM (active against T315I)" }
    ],
    pathwayNames: [
      "Signaling by Receptor Tyrosine Kinases",
      "PI3K/AKT Activation Downstream of BCR-ABL",
      "Cellular Response to Stress & Apoptosis"
    ],
    clinvarAssociatedCount: 480,
    domains: [
      { name: "SH3 Domain", start: 67, end: 121, description: "Polyproline-binding regulatory module" },
      { name: "SH2 Domain", start: 129, end: 221, description: "Phosphotyrosine recognition domain" },
      { name: "Protein Kinase Domain", start: 242, end: 493, description: "Catalytic core exhibiting DFG-in / DFG-out conformations" }
    ],
    sampleSequence: "MLEICLKLVGCKSKKGLSSSSSCYLEEALQRPVASDFEPQGLSEAARWNSKENLLAGPSENDPNLFVALYDFVASGDNTLSITKGEKLRVLGYNHNGEWCEAQTKNGQGWVPSNYITPVNSLEKHSWYHGPVSRNAAEYLLSSGINGSFLVRESESSPGQRSISLRYEGRVYHYRINTASDGKLYVSSESRFNTLAELVHHHSTVADGLITTLHYPAPKRNKPTVYGVSPNYDKWEMERTDITMKHKLGGGQYGEVYEGVWKKYSLTVAVKTLKEDTMEVEEFLKEAAVMKEIKHPNLVQLLGVCTREPPFYIITEFMTYGNLLDYLRECNRQEVNAVVLLYMATQISSAMEYLEKKNFIHRDLAARNCLVGENHLVKVADFGLSRLMTGDTYTAHAGAKFPIKWTAPESLAYNKFSIKSDVWAFGVLLWEIATYGMSPYPGIDLSQVYELLEKDYRMERPEGCPEKVYELMRACWQWNPSDRPSFAEIHQAFETMFQESSISDEVEKELGKQGVRGAVSTLLQAPELPTKTRTSRRAAEHRDTTDVPEMPHSKGQGESDPLDHEPAVSPLLPRKERGPPEGGLNEDERLLPKDKKTNLFSALIKKKKKTAPTPPKRSSSFREMDGQPERRGAGEEEGRDISNGALAFTPLDTADPAKSPKPSNGAGVPNGALRESGGSGFRSPHLWKKSSTLTSSRLATGEEEGGGSSSKRFLRSCSASCVPHGAKDTEWRSVTLPRDLQSTGRQFDSSTFGGHKSEKPALPRKRAGENRSDQVTRGTVTPPPRLVKKNEEAADEVFKDIMESSPGSSPPNLTPKPLRRQVTVAPASGLPHKEEAEKGSALGTPAAAEPVTPTSKAGSGAPGTSKGPAEESRVRRHKHSSESPGRDKGKLSRLKPAPPPPPAASAGKAGGKPSQSPSQEAAGEAVLGAKTKATSLVDAVNSDAAKPSQPGEGLKKPVLPATPKPQSAKPSGTPISPAPVPSTLPSASSALAGDQPSSTAFIPLISTRVSLRKTRQPPERIASGAITKGVVLDSTEALCLAISRNSEQMASHSAVLEAGKNLYTFCVSYVDSIQQMRNKFAFREAINKLENNLRELQICPATAGSGPAATQDFSKLLSSVKEISDIVQR"
  },
  {
    id: "egfr-human",
    uniprotAccession: "P00533",
    geneSymbol: "EGFR",
    proteinName: "Epidermal growth factor receptor",
    organism: "Homo sapiens",
    taxId: 9606,
    sequenceLength: 1210,
    description: "Receptor tyrosine kinase binding ligands of the EGF family and activating the MAPK, Akt and JNK pathways. Heavily implicated in non-small cell lung cancer (NSCLC) and glioblastoma.",
    functionSummary: "Dimerizes upon ligand binding to stimulate trans-autophosphorylation. Driver mutations (L858R, exon 19 deletions, T790M) determine targeted therapy efficacy.",
    subcellularLocation: "Cell membrane, Endosome, Nucleus",
    pdbId: "4HJO",
    experimentalResolution: "1.90 Å",
    experimentalMethod: "X-ray Diffraction",
    alphaFoldEntryId: "AF-P00533-F1",
    meanPlddt: 86.8,
    plddtCategory: "Confident (70-90)",
    cifUrl: "https://alphafold.ebi.ac.uk/files/AF-P00533-F1-model_v6.cif",
    pdbUrl: "https://alphafold.ebi.ac.uk/files/AF-P00533-F1-model_v6.pdb",
    paeDocUrl: "https://alphafold.ebi.ac.uk/files/AF-P00533-F1-predicted_aligned_error_v6.json",
    activeSites: [
      { residue: 790, name: "Thr790", description: "Gatekeeper residue; T790M substitution sterically hinders 1st/2nd-gen TKIs" },
      { residue: 858, name: "Leu858", description: "Activation loop residue (L858R sensitizes to Erlotinib/Gefitinib)" },
      { residue: 797, name: "Cys797", description: "Catalytic cysteine covalently targeted by 3rd-generation Osimertinib" }
    ],
    knownLigands: [
      { name: "Osimertinib (Tagrisso / AZD9291)", chemblId: "CHEMBL3353410", pubchemCid: 71496458, affinity: "IC50 = 12 nM (T790M/L858R)" },
      { name: "Gefitinib (Iressa)", chemblId: "CHEMBL939", pubchemCid: 123631, affinity: "IC50 = 33 nM" },
      { name: "Cetuximab (Erbitux)", chemblId: "CHEMBL1201578", affinity: "Kd = 0.1 nM (Extracellular ECD)" }
    ],
    pathwayNames: [
      "EGFR Signaling Pathway",
      "MAPK / ERK Cascade Activation",
      "PI3K / AKT Survival Axis"
    ],
    clinvarAssociatedCount: 950,
    domains: [
      { name: "Extracellular Ligand-Binding Domains I-IV", start: 25, end: 645, description: "Binds EGF/TGF-alpha ligands" },
      { name: "Transmembrane Alpha-Helix", start: 646, end: 668, description: "Single-pass membrane spanning segment" },
      { name: "Intracellular Kinase Domain", start: 712, end: 979, description: "Catalytic tyrosine kinase domain" }
    ],
    sampleSequence: "MRPSGTAGAALLALLAALCPASRALEEKKVCQGTSNKLTQLGTFEDHFLSLQRMFNNCEVVLGNLEITYVQRNYDLSFLKTIQEVAGYVLIALNTVERIPLENLQIIRGNMYYENSYALAVLSNYDANKTGLKELPMRNLQEILHGAVRFSNNPALCNVESIQWRDIVSSDFLSNMSMDFQNHLGSCQKCDPSCPNGSCWGAGEENCQKLTKIICAQQCSGRCRGKSPSDCCHNQCAAGCTGPRESDCLVCRKFRDEATCKDTCPPLMLYNPTTYQMDVNPEGKYSFGATCVKKCPRNYVVTDHGSCVRACGADSYEMEEDGVRKCKKCEGPCRKVCNGIGIGEFKDSLSINATNIKHFKNCTSISGDLHILPVAFRGDSFTHTPPLDPQELDILKTVKEITGFLLIQAWPENRTDLHAFENLEIIRGRTKQHGQFSLAVVSLNITSLGLRSLKEISDGDVIISGNKNLCYANTINWKKLFGTSGQKTKIISNRGENSCKATGQVCHALCSPEGCWGPEPRDCVSCRNVSRGRECVDKCNLLEGEPREFVENSECIQCHPECLPQAMNITCTGRGPDNCIQCAHYIDGPHCVKTCPAGVMGENNTLVWKYADAGHVCHLCHPNCTYGCTGPGLEGCPTNGPKIPSIATGMVGALLLLLVVALGIGLFMRRRHIVRKRTLRRLLQERELVEPLTPSGEAPNQALLRILKETEFKKIKVLGSGAFGTVYKGLWIPEGEKVKIPVAIKELREATSPKANKEILDEAYVMASVDNPHVCRLLGICLTSTVQLITQLMPFGCLLDYVREHKDNIGSQYLLNWCVQIAKGMNYLEDRRLVHRDLAARNVLVKTPQHVKITDFGLAKLLGAEEKEYHAEGGKVPIKWMALESILHRIYTHQSDVWSYGVTVWELMTFGSKPYDGIPASEISSILEKGERLPQPPICTIDVYMIMVKCWMIDADSRPKFRELIIEFSKMARDPQRYLVIQGDERMHLPSPTDSNFYRALMDEEDMDDVVDADEYLIPQQGFFSSPSTSRTPLLSSLSATSNNSTVACIDRNGLQSCPIKEDSFLQRYSSDPTGALTEDSIDDTFLPVPEYINQSVPKRPAGSVQNPVYHNQPLNPAPSRDPHYQDPHSTAVGNPEYLNTVQPTCVNSTFDSPAHWAQKGSHQISLDNPDYQQDFFPKEAKPNGIFKGSTAENAEYLRVAPQSSEFIGA"
  },
  {
    id: "pcsk9-human",
    uniprotAccession: "Q8NBP7",
    geneSymbol: "PCSK9",
    proteinName: "Proprotein convertase subtilisin/kexin type 9",
    organism: "Homo sapiens",
    taxId: 9606,
    sequenceLength: 692,
    description: "Key regulator of plasma cholesterol homeostasis. Directs low-density lipoprotein (LDL) receptors to lysosomal degradation in hepatocytes.",
    functionSummary: "Gain-of-function variants cause autosomal dominant hypercholesterolemia. Targeted by therapeutic monoclonal antibodies (Evolocumab, Alirocumab) and siRNA (Inclisiran).",
    subcellularLocation: "Secreted, Golgi apparatus, Endosome",
    pdbId: "2P4E",
    experimentalResolution: "1.98 Å",
    experimentalMethod: "X-ray Diffraction",
    alphaFoldEntryId: "AF-Q8NBP7-F1",
    meanPlddt: 88.1,
    plddtCategory: "Confident (70-90)",
    cifUrl: "https://alphafold.ebi.ac.uk/files/AF-Q8NBP7-F1-model_v6.cif",
    pdbUrl: "https://alphafold.ebi.ac.uk/files/AF-Q8NBP7-F1-model_v6.pdb",
    paeDocUrl: "https://alphafold.ebi.ac.uk/files/AF-Q8NBP7-F1-predicted_aligned_error_v6.json",
    activeSites: [
      { residue: 386, name: "Asp374", description: "D374Y gain-of-function mutation enhances LDLR binding affinity by 25-fold" },
      { residue: 186, name: "Ser386", description: "Subtilisin-like catalytic triad serine essential for autocatalytic cleavage" }
    ],
    knownLigands: [
      { name: "Evolocumab (Repatha)", chemblId: "CHEMBL2108779", affinity: "Kd = 16 pM" },
      { name: "Alirocumab (Praluent)", chemblId: "CHEMBL2108780", affinity: "Kd = 0.58 nM" },
      { name: "Inclisiran (Leqvio)", chemblId: "CHEMBL4297682", affinity: "siRNA silencing" }
    ],
    pathwayNames: [
      "Cholesterol Biosynthesis & LDL Clearance",
      "Endocytic Degradation of Cell Surface Receptors",
      "Metabolism of Lipids and Lipoproteins"
    ],
    clinvarAssociatedCount: 310,
    domains: [
      { name: "Prodomain", start: 31, end: 152, description: "Acts as intramolecular chaperone and competitive inhibitor" },
      { name: "Catalytic Domain", start: 153, end: 425, description: "Subtilisin-like fold with LDLR EGF-A binding groove" },
      { name: "C-terminal Cysteine-Rich Domain (CTD)", start: 454, end: 692, description: "M1, M2, M3 modules mediating cell-surface interactions" }
    ],
    sampleSequence: "MGTVSSRRSWWPLPLLLLLLLLLGPAGARAQEDEDGDYEELVLALRSEEDGLAEAPEHGTTATFHRCAKDPWRLPGTYVVVLKEETHLSQSERTARRLQAQAARRGYLTKILHVFHGLLPGFLVKMSGDLLELALKLPHVDYIEEDSSVFAQSIPWNLERITPPRYRADEEYPPDGGSLVEVYLLDTSIQSDHREIEGRVMVTDFENVPEEDGTRFHRQASKCDSHGTHLAGVVSGRDAGVAKGASMRSLRVLNCQGKGTVSGTLIGLEFIRKSQLVQPVGPLVVLLPLAGGYSRVLNAACQRLARAGVVLVTAAGNFRDDACLYSPASAPEVITVGATNAQDQPVTLGTLGTNFGRCVDLFAPGEDIIGASSDCSTCFVSQSGTSQAAAHVAGIAAMMLSAEPELTLAELRQRLIHFSAKDVINEAWFPEDQRVLTPNLVAALPPSTHGAGWQLFCRTVWSAHSGPTRMATAVARCAPDEELLSCSSFSRSGKRRGERMEAQGGKLVCRAHNAFGGEGVYAIARCCLLPQANCSVHTAPPAEASMGTRVHCHQQGHVLTGCSSHWEVEDLGTHKPPVLRPRGQPNQCVGHREASIHASCCHAPGLECKVKEHGIPAPQEQVTVACEEGWTLTGCSALPGTSHVLGAYAVDNTCVVRSRDVSTTGSTSEEAVTAVAICCRSRHLAQASQELQ"
  },
  {
    id: "brca1-human",
    uniprotAccession: "P38398",
    geneSymbol: "BRCA1",
    proteinName: "Breast cancer type 1 susceptibility protein",
    organism: "Homo sapiens",
    taxId: 9606,
    sequenceLength: 1863,
    description: "Ubiquitin E3 ligase and tumor suppressor maintaining genomic stability through double-strand DNA break repair via homologous recombination (HR).",
    functionSummary: "Heterodimerizes with BARD1 via N-terminal RING domain. Loss-of-function variants cause hereditary breast and ovarian cancer syndrome (HBOC) and sensitize cells to PARP inhibitors.",
    subcellularLocation: "Nucleus, Chromosome",
    pdbId: "1JM7",
    experimentalResolution: "1.90 Å",
    experimentalMethod: "X-ray Diffraction",
    alphaFoldEntryId: "AF-P38398-F1",
    meanPlddt: 58.4,
    plddtCategory: "Low (50-70)",
    cifUrl: "https://alphafold.ebi.ac.uk/files/AF-P38398-F1-model_v6.cif",
    pdbUrl: "https://alphafold.ebi.ac.uk/files/AF-P38398-F1-model_v6.pdb",
    paeDocUrl: "https://alphafold.ebi.ac.uk/files/AF-P38398-F1-predicted_aligned_error_v6.json",
    activeSites: [
      { residue: 64, name: "Cys64", description: "Zinc-coordinating residue in RING finger (C64G abolishes E3 ubiquitin ligase activity)" },
      { residue: 1756, name: "Met1775", description: "M1775R pathogenic variant disrupts BRCT hydrophobic phosphopeptide binding pocket" }
    ],
    knownLigands: [
      { name: "Olaparib (Lynparza)", chemblId: "CHEMBL475529", pubchemCid: 23725625, affinity: "Synthetic lethality via PARP1/2 trapping" },
      { name: "Niraparib (Zejula)", chemblId: "CHEMBL2333036", pubchemCid: 24958200, affinity: "PARP1/2 inhibitor IC50 = 3.8 nM" },
      { name: "Talazoparib (Talzenna)", chemblId: "CHEMBL3301610", pubchemCid: 25211942, affinity: "PARP trapper IC50 = 0.57 nM" }
    ],
    pathwayNames: [
      "Homologous Recombination DNA Repair",
      "Cell Cycle Checkpoints in Response to Double-Strand Breaks",
      "Ubiquitin-Mediated Protein Degradation"
    ],
    clinvarAssociatedCount: 3890,
    domains: [
      { name: "RING Finger Domain", start: 24, end: 65, description: "C3HC4 type zinc finger coordinating E3 ligase activity" },
      { name: "Intrinsically Disordered Central Region", start: 100, end: 1649, description: "Binding platform for RAD51, PALB2, BRCA2 and p53" },
      { name: "Tandem BRCT Domains", start: 1650, end: 1859, description: "Binds phosphorylated serines in target proteins" }
    ],
    sampleSequence: "MDLSALRVEEVQNVINAMQKILECPICLELIKEPVSTKCDHIFCKFCMLKLLNQKKGPSQCPLCKNDITKRSLQESTRFSQLVEELLKIICAFQLDTGLEYANSYNFAKKENNSPEHLKDEVSIIQSMGYRNRAKRLLQSEPENPSLQETSLSVQLSNLGTVRTLRTKQRIQPQKTSVYIELGSDSSEDTVNKATYCSVGDQELLQITPQGTRDEISLDSKKAACEFSETDVTNTEHHQPSNNDVDNTCPTLTLDTAVTPSKTPLTNCSKNTPSPVVNSTTTTKKTSSLPNTSTTKSSAVSTTKNVTTPKVVSSPTKSSSTAKITTTKPSTSSVSSAKKTTPKVSSASTTTKVSTPSKTSS"
  }
];

// ==========================================
// CURATED SMALL MOLECULE COMPOUNDS
// ==========================================
export const CURATED_SMALL_MOLECULES: SmallMoleculeCompound[] = [
  {
    cid: 5291,
    name: "Imatinib",
    synonyms: ["Gleevec", "STI-571", "Glivec"],
    canonicalSmiles: "CC1=C(C=C(C=C1)NC(=O)C2=CC=C(C=C2)CN3CCN(CC3)C)NC4=NC=CC(=N4)C5=CN=CC=C5",
    isomericSmiles: "Cc1ccc(cc1Nc2nccc(n2)c3cccnc3)NC(=O)c4ccc(cc4)CN5CCN(CC5)C",
    molecularFormula: "C29H31N7O",
    molecularWeight: 493.6,
    xLogP: 3.5,
    tpsa: 86.3,
    hBondDonors: 2,
    hBondAcceptors: 7,
    rotatableBonds: 7,
    complexity: 684,
    chemblId: "CHEMBL941",
    mechanismOfAction: "ATP-competitive tyrosine kinase inhibitor",
    primaryTarget: "BCR-ABL1 / KIT / PDGFR",
    targetUniProt: "P00520",
    clinicalPhase: 4,
    approvalStatus: "Approved Drug",
    indication: "Chronic Myeloid Leukemia (CML), Gastrointestinal Stromal Tumors (GIST)",
    bioactivities: [
      { target: "ABL1 Kinase Domain (wildtype)", assayType: "IC50", value: 38, units: "nM", pChembl: 7.42 },
      { target: "KIT Proto-oncogene Receptor Kinase", assayType: "IC50", value: 100, units: "nM", pChembl: 7.00 },
      { target: "PDGFR-Beta Receptor Kinase", assayType: "IC50", value: 85, units: "nM", pChembl: 7.07 },
      { target: "ABL1 (T315I Gatekeeper Mutant)", assayType: "IC50", value: 10200, units: "nM", pChembl: 4.99 }
    ],
    lipinskiPassed: true,
    veberPassed: true,
    ruleViolations: []
  },
  {
    cid: 2244,
    name: "Aspirin",
    synonyms: ["Acetylsalicylic Acid", "ASA", "Polopiryna"],
    canonicalSmiles: "CC(=O)OC1=CC=CC=C1C(=O)O",
    isomericSmiles: "CC(=O)Oc1ccccc1C(=O)O",
    molecularFormula: "C9H8O4",
    molecularWeight: 180.16,
    xLogP: 1.2,
    tpsa: 63.6,
    hBondDonors: 1,
    hBondAcceptors: 4,
    rotatableBonds: 2,
    complexity: 212,
    chemblId: "CHEMBL25",
    mechanismOfAction: "Irreversible covalent cyclooxygenase (COX-1/COX-2) acetylator",
    primaryTarget: "Prostaglandin G/H Synthase 1 (COX-1)",
    targetUniProt: "P23219",
    clinicalPhase: 4,
    approvalStatus: "Approved Drug",
    indication: "Analgesic, Anti-inflammatory, Antiplatelet in secondary cardiovascular prevention",
    bioactivities: [
      { target: "Cyclooxygenase 1 (PTGS1 / COX-1)", assayType: "IC50", value: 4700, units: "nM", pChembl: 5.33 },
      { target: "Cyclooxygenase 2 (PTGS2 / COX-2)", assayType: "IC50", value: 82000, units: "nM", pChembl: 4.09 }
    ],
    lipinskiPassed: true,
    veberPassed: true,
    ruleViolations: []
  },
  {
    cid: 121304016,
    name: "Remdesivir",
    synonyms: ["Veklury", "GS-5734"],
    canonicalSmiles: "CCC(CC)COC(=O)C(C)NP(=O)(OCC1C(C(C(O1)(C#N)C2=CC=C3N2N=CN=C3N)O)O)OC4=CC=CC=C4",
    isomericSmiles: "CCC(CC)COC(=O)[C@H](C)N[P@](=O)(OC[C@@H]1[C@H]([C@@H]([C@@](O1)(C#N)c2ccc3n2ncnc3N)O)O)Oc4ccccc4",
    molecularFormula: "C27H35N6O8P",
    molecularWeight: 602.6,
    xLogP: 1.9,
    tpsa: 203.9,
    hBondDonors: 4,
    hBondAcceptors: 13,
    rotatableBonds: 13,
    complexity: 1040,
    chemblId: "CHEMBL3989840",
    mechanismOfAction: "Adenosine nucleotide analog prodrug causing delayed RNA chain termination",
    primaryTarget: "Viral RNA-dependent RNA polymerase (RdRp / nsp12)",
    targetUniProt: "P0DTD1",
    clinicalPhase: 4,
    approvalStatus: "Approved Drug",
    indication: "COVID-19 hospitalization treatment, Ebola virus disease research",
    bioactivities: [
      { target: "SARS-CoV-2 RdRp complex (nsp12-nsp7-nsp8)", assayType: "EC50", value: 770, units: "nM", pChembl: 6.11 },
      { target: "Ebola Virus Polymerase", assayType: "EC50", value: 86, units: "nM", pChembl: 7.07 }
    ],
    lipinskiPassed: false,
    veberPassed: false,
    ruleViolations: [
      "Molecular weight > 500 Da (602.6 Da)",
      "Hydrogen bond acceptors > 10 (13 acceptors)",
      "TPSA > 140 Å² (203.9 Å²)",
      "Rotatable bonds > 10 (13 bonds)"
    ]
  },
  {
    cid: 155511244,
    name: "Nirmatrelvir",
    synonyms: ["PF-07321332", "Paxlovid active component"],
    canonicalSmiles: "CC(C)(C)C(C(=O)NC(CC1CC1)C(=O)NC(CC2CCNC2=O)C#N)NC(=O)C(F)(F)F",
    isomericSmiles: "CC(C)(C)[C@@H](C(=O)N[C@@H](C[C@@H]1C[C@@H]1)C(=O)N[C@@H](C[C@@H]2CCNC2=O)C#N)NC(=O)C(F)(F)F",
    molecularFormula: "C23H32F3N5O4",
    molecularWeight: 499.5,
    xLogP: 1.8,
    tpsa: 127.8,
    hBondDonors: 3,
    hBondAcceptors: 5,
    rotatableBonds: 7,
    complexity: 846,
    chemblId: "CHEMBL4801908",
    mechanismOfAction: "Reversible covalent peptidomimetic inhibitor of viral 3C-like main protease (Mpro)",
    primaryTarget: "SARS-CoV-2 3CLpro / Mpro (nsp5)",
    targetUniProt: "P0DTD1",
    clinicalPhase: 4,
    approvalStatus: "Approved Drug",
    indication: "Mild-to-moderate COVID-19 in patients at high risk for severe progression",
    bioactivities: [
      { target: "SARS-CoV-2 Main Protease (Mpro / 3CLpro)", assayType: "Ki", value: 3.1, units: "nM", pChembl: 8.51 },
      { target: "SARS-CoV-2 Live Virus Replication", assayType: "EC50", value: 74, units: "nM", pChembl: 7.13 }
    ],
    lipinskiPassed: true,
    veberPassed: true,
    ruleViolations: []
  },
  {
    cid: 60823,
    name: "Atorvastatin",
    synonyms: ["Lipitor", "CI-981"],
    canonicalSmiles: "CC(C)C1=C(C(=C(N1CCC(CC(CC(=O)O)O)O)C2=CC=C(C=C2)F)C3=CC=CC=C3)C(=O)NC4=CC=CC=C4",
    isomericSmiles: "CC(C)c1c(c(c(n1CC[C@H](C[C@H](CC(=O)O)O)O)c2ccc(cc2)F)c3ccccc3)C(=O)Nc4ccccc4",
    molecularFormula: "C33H35FN2O5",
    molecularWeight: 558.6,
    xLogP: 5.7,
    tpsa: 111.8,
    hBondDonors: 4,
    hBondAcceptors: 6,
    rotatableBonds: 12,
    complexity: 928,
    chemblId: "CHEMBL1487",
    mechanismOfAction: "Competitive inhibitor of HMG-CoA reductase",
    primaryTarget: "3-hydroxy-3-methylglutaryl-coenzyme A reductase (HMGCR)",
    targetUniProt: "P04035",
    clinicalPhase: 4,
    approvalStatus: "Approved Drug",
    indication: "Hypercholesterolemia, dyslipidemia, prevention of cardiovascular disease",
    bioactivities: [
      { target: "HMG-CoA Reductase (Human)", assayType: "IC50", value: 8.2, units: "nM", pChembl: 8.09 }
    ],
    lipinskiPassed: false,
    veberPassed: false,
    ruleViolations: [
      "Molecular weight > 500 Da (558.6 Da)",
      "XLogP > 5 (5.7)",
      "Rotatable bonds > 10 (12 bonds)"
    ]
  }
];

// ==========================================
// CURATED CLINICAL & GENOMIC VARIANTS
// ==========================================
export const CURATED_GENOMIC_VARIANTS: GeneticVariantRecord[] = [
  {
    id: "tp53-r175h",
    variationId: "12374",
    rsId: "rs28934578",
    geneSymbol: "TP53",
    transcript: "ENST00000269305.9 (MANE Select)",
    genomicCoordinates: "chr17:7674220:G>A",
    refAllele: "G",
    altAllele: "A",
    hgvsc: "c.524G>A",
    hgvsp: "p.Arg175His",
    consequence: "Missense",
    clinicalSignificance: "Pathogenic",
    acmgReviewStars: 3,
    reviewStatus: "reviewed by expert panel",
    phenotypeConditions: ["Li-Fraumeni syndrome", "Hereditary cancer-predisposing syndrome"],
    gnomadGlobalAf: 0.000004,
    gnomadExomeCount: 1,
    gnomadHomozygoteCount: 0,
    pliScore: 0.82,
    loeufScore: 0.38,
    alphaGenomeEffectScore: -1.84,
    alphaGenomeLocusUrl: "https://deepmind.google.com/science/alphagenome/atlas?q=chr17:7674220:G%3EA&m=variant",
    evidenceSummary: "Structural conformational mutant. Substitutes the arginine coordinating the L2 loop zinc atom, destabilizing the core beta-sandwich and abolishing sequence-specific DNA transactivation."
  },
  {
    id: "brca1-185delag",
    variationId: "17662",
    rsId: "rs80357906",
    geneSymbol: "BRCA1",
    transcript: "ENST00000357654.9 (MANE Select)",
    genomicCoordinates: "chr17:43124031:delAG",
    refAllele: "AG",
    altAllele: "",
    hgvsc: "c.68_69delAG",
    hgvsp: "p.Glu23ValfsTer17",
    consequence: "Frameshift",
    clinicalSignificance: "Pathogenic",
    acmgReviewStars: 4,
    reviewStatus: "practice guideline",
    phenotypeConditions: ["Hereditary Breast and Ovarian Cancer Syndrome (HBOC)"],
    gnomadGlobalAf: 0.00018,
    gnomadExomeCount: 45,
    gnomadHomozygoteCount: 0,
    pliScore: 0.99,
    loeufScore: 0.14,
    alphaGenomeEffectScore: -3.21,
    alphaGenomeLocusUrl: "https://deepmind.google.com/science/alphagenome/atlas?q=chr17:43124031:delAG&m=variant",
    evidenceSummary: "Founder mutation in Ashkenazi Jewish populations. Truncating frameshift terminating the polypeptide at residue 39, abolishing both the RING and BRCT domains and triggering nonsense-mediated mRNA decay."
  },
  {
    id: "egfr-t790m",
    variationId: "16611",
    rsId: "rs121434569",
    geneSymbol: "EGFR",
    transcript: "ENST00000275493.7 (MANE Select)",
    genomicCoordinates: "chr7:55181378:C>T",
    refAllele: "C",
    altAllele: "T",
    hgvsc: "c.2369C>T",
    hgvsp: "p.Thr790Met",
    consequence: "Missense",
    clinicalSignificance: "Pathogenic",
    acmgReviewStars: 3,
    reviewStatus: "reviewed by expert panel",
    phenotypeConditions: ["Non-small cell lung carcinoma (targeted resistance)"],
    gnomadGlobalAf: 0.000012,
    gnomadExomeCount: 3,
    gnomadHomozygoteCount: 0,
    pliScore: 0.99,
    loeufScore: 0.22,
    alphaGenomeEffectScore: -1.45,
    alphaGenomeLocusUrl: "https://deepmind.google.com/science/alphagenome/atlas?q=chr7:55181378:C%3ET&m=variant",
    evidenceSummary: "Acquired gatekeeper mutation in ~50% of NSCLC patients progressing on first-generation EGFR inhibitors (Gefitinib, Erlotinib). Restores high affinity for ATP while sterically occluding reversible inhibitors."
  },
  {
    id: "pcsk9-d374y",
    variationId: "21650",
    rsId: "rs137852912",
    geneSymbol: "PCSK9",
    transcript: "ENST00000302118.5 (MANE Select)",
    genomicCoordinates: "chr1:55052206:G>T",
    refAllele: "G",
    altAllele: "T",
    hgvsc: "c.1120G>T",
    hgvsp: "p.Asp374Tyr",
    consequence: "Missense",
    clinicalSignificance: "Pathogenic",
    acmgReviewStars: 2,
    reviewStatus: "criteria provided, multiple submitters, no conflicts",
    phenotypeConditions: ["Familial Hypercholesterolemia (Autosomal Dominant)"],
    gnomadGlobalAf: 0.000008,
    gnomadExomeCount: 2,
    gnomadHomozygoteCount: 0,
    pliScore: 0.45,
    loeufScore: 0.65,
    alphaGenomeEffectScore: +1.12,
    alphaGenomeLocusUrl: "https://deepmind.google.com/science/alphagenome/atlas?q=chr1:55052206:G%3ET&m=variant",
    evidenceSummary: "Gain-of-function mutation. Replaces acidic aspartate with aromatic tyrosine in the EGF-A binding groove, increasing binding affinity to the LDL receptor 25-fold and accelerating receptor degradation."
  }
];

// ==========================================
// SIMULATED MOLECULAR DYNAMICS TRAJECTORY
// 100-picosecond equilibrating trajectory
// ==========================================
export const SIMULATED_MD_TRAJECTORY: MolecularDynamicsTrajectoryPoint[] = [
  { timePs: 0, rmsdAngstrom: 0.00, radiusOfGyrationNm: 1.82, potentialEnergyKjMol: -14520, kineticEnergyKjMol: 3820, totalEnergyKjMol: -10700, temperatureKelvin: 295.4, hydrogenBondsCount: 48, secondaryStructureHelixPct: 42.1, secondaryStructureSheetPct: 24.3 },
  { timePs: 10, rmsdAngstrom: 0.65, radiusOfGyrationNm: 1.83, potentialEnergyKjMol: -15210, kineticEnergyKjMol: 4010, totalEnergyKjMol: -11200, temperatureKelvin: 304.2, hydrogenBondsCount: 50, secondaryStructureHelixPct: 41.8, secondaryStructureSheetPct: 24.5 },
  { timePs: 20, rmsdAngstrom: 0.98, radiusOfGyrationNm: 1.84, potentialEnergyKjMol: -15640, kineticEnergyKjMol: 4120, totalEnergyKjMol: -11520, temperatureKelvin: 309.8, hydrogenBondsCount: 52, secondaryStructureHelixPct: 42.0, secondaryStructureSheetPct: 24.1 },
  { timePs: 30, rmsdAngstrom: 1.22, radiusOfGyrationNm: 1.84, potentialEnergyKjMol: -15890, kineticEnergyKjMol: 4090, totalEnergyKjMol: -11800, temperatureKelvin: 310.2, hydrogenBondsCount: 53, secondaryStructureHelixPct: 42.3, secondaryStructureSheetPct: 24.0 },
  { timePs: 40, rmsdAngstrom: 1.35, radiusOfGyrationNm: 1.83, potentialEnergyKjMol: -16020, kineticEnergyKjMol: 4105, totalEnergyKjMol: -11915, temperatureKelvin: 310.0, hydrogenBondsCount: 54, secondaryStructureHelixPct: 42.5, secondaryStructureSheetPct: 24.2 },
  { timePs: 50, rmsdAngstrom: 1.41, radiusOfGyrationNm: 1.83, potentialEnergyKjMol: -16110, kineticEnergyKjMol: 4095, totalEnergyKjMol: -12015, temperatureKelvin: 310.1, hydrogenBondsCount: 55, secondaryStructureHelixPct: 42.6, secondaryStructureSheetPct: 24.3 },
  { timePs: 60, rmsdAngstrom: 1.44, radiusOfGyrationNm: 1.83, potentialEnergyKjMol: -16140, kineticEnergyKjMol: 4100, totalEnergyKjMol: -12040, temperatureKelvin: 309.9, hydrogenBondsCount: 55, secondaryStructureHelixPct: 42.4, secondaryStructureSheetPct: 24.2 },
  { timePs: 70, rmsdAngstrom: 1.47, radiusOfGyrationNm: 1.83, potentialEnergyKjMol: -16180, kineticEnergyKjMol: 4110, totalEnergyKjMol: -12070, temperatureKelvin: 310.3, hydrogenBondsCount: 56, secondaryStructureHelixPct: 42.7, secondaryStructureSheetPct: 24.4 },
  { timePs: 80, rmsdAngstrom: 1.49, radiusOfGyrationNm: 1.83, potentialEnergyKjMol: -16200, kineticEnergyKjMol: 4098, totalEnergyKjMol: -12102, temperatureKelvin: 310.0, hydrogenBondsCount: 56, secondaryStructureHelixPct: 42.8, secondaryStructureSheetPct: 24.5 },
  { timePs: 90, rmsdAngstrom: 1.50, radiusOfGyrationNm: 1.83, potentialEnergyKjMol: -16220, kineticEnergyKjMol: 4102, totalEnergyKjMol: -12118, temperatureKelvin: 310.1, hydrogenBondsCount: 57, secondaryStructureHelixPct: 42.8, secondaryStructureSheetPct: 24.4 },
  { timePs: 100, rmsdAngstrom: 1.52, radiusOfGyrationNm: 1.83, potentialEnergyKjMol: -16235, kineticEnergyKjMol: 4101, totalEnergyKjMol: -12134, temperatureKelvin: 310.0, hydrogenBondsCount: 57, secondaryStructureHelixPct: 42.9, secondaryStructureSheetPct: 24.5 }
];

// ==========================================
// CURATED BIOLOGICAL PATHWAYS (REACTOME)
// ==========================================
export const CURATED_REACTOME_PATHWAYS: BiologicalPathway[] = [
  {
    id: "R-HSA-5633008",
    reactomeId: "R-HSA-5633008",
    name: "Transcriptional Regulation by TP53",
    category: "Gene Expression (Transcription)",
    species: "Homo sapiens",
    eventsCount: 48,
    participatingProteins: ["TP53", "MDM2", "CDKN1A (p21)", "BAX", "PUMA (BBC3)", "GADD45A"],
    participatingMolecules: ["DNA Consensus Sequence", "Zinc Ion", "Acetylated Lysine"],
    description: "p53 acts as a sequence-specific transcription factor that activates expression of genes involved in cell cycle arrest, DNA repair, metabolic adaptation, and apoptosis.",
    diagramUrl: "https://reactome.org/PathwayBrowser/#/R-HSA-5633008"
  },
  {
    id: "R-HSA-177929",
    reactomeId: "R-HSA-177929",
    name: "Signaling by EGFR in Cancer",
    category: "Signal Transduction",
    species: "Homo sapiens",
    eventsCount: 64,
    participatingProteins: ["EGFR", "GRB2", "SOS1", "KRAS", "BRAF", "MAP2K1 (MEK1)", "MAPK1 (ERK2)"],
    participatingMolecules: ["ATP", "EGF", "TGF-alpha", "Phosphotyrosine"],
    description: "Binding of growth factors induces EGFR dimerization, tyrosine autophosphorylation, and recruitment of SH2-domain adaptors leading to Ras/MAPK and PI3K/Akt activation.",
    diagramUrl: "https://reactome.org/PathwayBrowser/#/R-HSA-177929"
  },
  {
    id: "R-HSA-8951664",
    reactomeId: "R-HSA-8951664",
    name: "Regulation of Cholesterol Biosynthesis by SREBP and PCSK9",
    category: "Metabolism",
    species: "Homo sapiens",
    eventsCount: 32,
    participatingProteins: ["PCSK9", "LDLR", "SREBF2", "SCAP", "HMGCR"],
    participatingMolecules: ["Cholesterol", "Low-Density Lipoprotein (LDL)", "Mevalonate"],
    description: "Cellular cholesterol balance is controlled by transcription factor SREBP-2 and post-translational receptor routing via PCSK9 lysosomal sorting.",
    diagramUrl: "https://reactome.org/PathwayBrowser/#/R-HSA-8951664"
  },
  {
    id: "R-HSA-5693532",
    reactomeId: "R-HSA-5693532",
    name: "Homologous Recombination Repair of Double-Strand Breaks",
    category: "DNA Repair",
    species: "Homo sapiens",
    eventsCount: 52,
    participatingProteins: ["BRCA1", "BARD1", "BRCA2", "PALB2", "RAD51", "ATM", "CHEK2"],
    participatingMolecules: ["Sister Chromatid DNA", "ssDNA-RPA Complex", "D-Loop"],
    description: "High-fidelity repair pathway for DNA double-strand breaks during S and G2 phases, using the homologous sister chromatid as a templated repair source.",
    diagramUrl: "https://reactome.org/PathwayBrowser/#/R-HSA-5693532"
  }
];

// ==========================================
// CURATED PROTEIN-PROTEIN INTERACTIONS (STRING)
// ==========================================
export const CURATED_STRING_INTERACTIONS: ProteinProteinInteraction[] = [
  { proteinA: "TP53", proteinB: "MDM2", combinedScore: 0.999, experimentalScore: 0.985, databaseScore: 0.990, textminingScore: 0.995, coexpressionScore: 0.720, interactionType: "Enzyme-Substrate" },
  { proteinA: "TP53", proteinB: "CDKN1A", combinedScore: 0.998, experimentalScore: 0.960, databaseScore: 0.990, textminingScore: 0.992, coexpressionScore: 0.810, interactionType: "Regulatory" },
  { proteinA: "TP53", proteinB: "ATM", combinedScore: 0.996, experimentalScore: 0.940, databaseScore: 0.950, textminingScore: 0.980, coexpressionScore: 0.650, interactionType: "Enzyme-Substrate" },
  { proteinA: "TP53", proteinB: "BAX", combinedScore: 0.994, experimentalScore: 0.910, databaseScore: 0.940, textminingScore: 0.975, coexpressionScore: 0.680, interactionType: "Regulatory" },
  { proteinA: "BRCA1", proteinB: "BARD1", combinedScore: 0.999, experimentalScore: 0.990, databaseScore: 0.990, textminingScore: 0.995, coexpressionScore: 0.890, interactionType: "Complex Member" },
  { proteinA: "BRCA1", proteinB: "RAD51", combinedScore: 0.997, experimentalScore: 0.970, databaseScore: 0.980, textminingScore: 0.988, coexpressionScore: 0.760, interactionType: "Direct Binding" },
  { proteinA: "BRCA1", proteinB: "PALB2", combinedScore: 0.998, experimentalScore: 0.980, databaseScore: 0.990, textminingScore: 0.990, coexpressionScore: 0.820, interactionType: "Direct Binding" },
  { proteinA: "EGFR", proteinB: "GRB2", combinedScore: 0.999, experimentalScore: 0.990, databaseScore: 0.990, textminingScore: 0.996, coexpressionScore: 0.790, interactionType: "Direct Binding" },
  { proteinA: "EGFR", proteinB: "CBL", combinedScore: 0.997, experimentalScore: 0.960, databaseScore: 0.970, textminingScore: 0.985, coexpressionScore: 0.640, interactionType: "Enzyme-Substrate" },
  { proteinA: "PCSK9", proteinB: "LDLR", combinedScore: 0.999, experimentalScore: 0.990, databaseScore: 0.990, textminingScore: 0.998, coexpressionScore: 0.580, interactionType: "Direct Binding" }
];

// ==========================================
// CURATED TISSUE EXPRESSION PROFILES (GTEx v10)
// ==========================================
export const CURATED_GTEX_TISSUES: Record<string, TissueExpressionProfile[]> = {
  TP53: [
    { tissueName: "Testis", category: "Reproductive", medianTpm: 54.2, percentileRank: 99 },
    { tissueName: "Lymphoblastoid Cells", category: "Immune", medianTpm: 38.6, percentileRank: 92 },
    { tissueName: "Esophagus (Mucosa)", category: "Digestive", medianTpm: 32.1, percentileRank: 85 },
    { tissueName: "Skin (Sun Exposed)", category: "Metabolic", medianTpm: 28.4, percentileRank: 78 },
    { tissueName: "Colon (Transverse)", category: "Digestive", medianTpm: 24.9, percentileRank: 70 },
    { tissueName: "Brain (Cerebellum)", category: "Brain", medianTpm: 21.3, percentileRank: 62 },
    { tissueName: "Lung", category: "Respiratory", medianTpm: 19.8, percentileRank: 55 },
    { tissueName: "Liver", category: "Metabolic", medianTpm: 14.2, percentileRank: 40 },
    { tissueName: "Heart (Left Ventricle)", category: "Cardiovascular", medianTpm: 12.0, percentileRank: 30 }
  ],
  PCSK9: [
    { tissueName: "Liver", category: "Metabolic", medianTpm: 248.5, percentileRank: 100 },
    { tissueName: "Small Intestine (Terminal Ileum)", category: "Digestive", medianTpm: 68.2, percentileRank: 88 },
    { tissueName: "Colon (Sigmoid)", category: "Digestive", medianTpm: 22.4, percentileRank: 65 },
    { tissueName: "Kidney (Cortex)", category: "Metabolic", medianTpm: 18.9, percentileRank: 58 },
    { tissueName: "Adrenal Gland", category: "Endocrine", medianTpm: 14.1, percentileRank: 50 },
    { tissueName: "Artery (Aorta)", category: "Cardiovascular", medianTpm: 4.8, percentileRank: 32 },
    { tissueName: "Brain (Cerebral Cortex)", category: "Brain", medianTpm: 1.2, percentileRank: 12 },
    { tissueName: "Skeletal Muscle", category: "Metabolic", medianTpm: 0.4, percentileRank: 5 }
  ],
  EGFR: [
    { tissueName: "Placenta", category: "Reproductive", medianTpm: 184.2, percentileRank: 99 },
    { tissueName: "Skin (Not Sun Exposed)", category: "Metabolic", medianTpm: 122.6, percentileRank: 94 },
    { tissueName: "Lung", category: "Respiratory", medianTpm: 88.5, percentileRank: 86 },
    { tissueName: "Breast (Mammary Tissue)", category: "Reproductive", medianTpm: 76.1, percentileRank: 80 },
    { tissueName: "Adipose (Subcutaneous)", category: "Metabolic", medianTpm: 54.3, percentileRank: 68 },
    { tissueName: "Colon (Transverse)", category: "Digestive", medianTpm: 48.0, percentileRank: 60 },
    { tissueName: "Brain (Cortex)", category: "Brain", medianTpm: 18.4, percentileRank: 35 },
    { tissueName: "Heart (Atrial Appendage)", category: "Cardiovascular", medianTpm: 12.1, percentileRank: 22 }
  ]
};
