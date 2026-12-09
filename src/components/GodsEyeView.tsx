import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Globe2, 
  Crosshair, 
  ShieldAlert, 
  Zap, 
  Radio, 
  Layers, 
  MapPin, 
  Maximize2, 
  Minimize2, 
  Eye, 
  Activity, 
  Search, 
  RefreshCw, 
  AlertTriangle, 
  CheckCircle2, 
  Target, 
  Sliders, 
  ExternalLink,
  Bot,
  Terminal,
  Cpu,
  Lock,
  Compass,
  ArrowUpRight,
  TrendingUp,
  Volume2,
  VolumeX,
  Video,
  Download,
  Share2,
  Filter,
  Flame,
  ShieldCheck,
  Play,
  RotateCcw,
  Sparkles,
  Info,
  X,
  Scan,
  Radar
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/Card";
import { Button } from "./ui/Button";
import { Badge } from "./ui/Badge";
import { recordAuditEvent } from "../data/auditTrailData";

// --- TYPES ---
export interface AgentNode {
  id: string;
  name: string;
  region: string;
  lat: number; // 0 to 100 percentage for responsive projection
  lng: number; // 0 to 100 percentage for responsive projection
  status: "active" | "surveillance" | "interception" | "standby";
  agentsDeployed: number;
  leadsTracked: number;
  throughput: string;
  latencyMs: number;
  ip: string;
  bandwidthUsage: string;
  encryptionCipher: string;
}

export interface TargetEntity {
  id: string;
  company: string;
  industry: string;
  headquarters: string;
  coordinates: string;
  lat: number;
  lng: number;
  revenue: string;
  employees: string;
  intentScore: number;
  assignedNodeId: string;
  assignedAgent: string;
  stage: "Probing" | "Infiltrated" | "Meeting Set" | "Closing" | "Secured";
  lastPing: string;
  decisionMaker: string;
  decisionMakerTitle: string;
  biometricConfidence: number;
  techStack: string[];
  securityPosture: "Low" | "Medium" | "High" | "Military-Grade Zero Trust";
  annualBudget: string;
  leadScoreFactors: string[];
}

export interface SatelliteOrbital {
  id: string;
  code: string;
  name: string;
  type: "OPTICAL" | "SAR_RADAR" | "SIGINT" | "COMM_MESH";
  altitudeKm: number;
  velocityKms: number;
  inclinationDeg: number;
  lat: number;
  lng: number;
  footprintRadius: number;
  sensorResolution: string;
  status: "ONLINE" | "TRACKING" | "RE-TASKING";
}

export interface SurveillanceFeed {
  id: string;
  title: string;
  type: "ORBITAL_OPTICAL" | "DRONE_FLIR" | "FACILITY_INGRESS" | "METRO_BIOMETRIC";
  resolution: string;
  fps: number;
  targetRef: string;
  location: string;
  statusText: string;
  encryption: string;
}

export interface GodsEyeSkill {
  id: string;
  code: string;
  name: string;
  category: "Orbital" | "Signals" | "Biometrics" | "Cyber" | "Outreach" | "Zero-Trust";
  description: string;
  cooldownSeconds: number;
  successRate: number;
  requiresClearance: "Level 1" | "Level 3" | "Level 5 Sovereign";
  icon: any;
}

export interface InterceptEvent {
  id: string;
  timestamp: string;
  severity: "CRITICAL" | "INTEL" | "VECTOR" | "RECON";
  source: string;
  target: string;
  message: string;
}

// --- DATA CONSTANTS ---
const GLOBAL_NODES: AgentNode[] = [
  { 
    id: "node-us-east", 
    name: "US-East (Virginia Sovereign)", 
    region: "North America", 
    lat: 38, 
    lng: 28, 
    status: "active", 
    agentsDeployed: 16, 
    leadsTracked: 2410, 
    throughput: "5.4 MB/s", 
    latencyMs: 14, 
    ip: "198.51.100.24",
    bandwidthUsage: "78%",
    encryptionCipher: "AES-256-GCM / Quantum Post-Kyber"
  },
  { 
    id: "node-us-west", 
    name: "US-West (Silicon Valley Matrix)", 
    region: "North America", 
    lat: 37, 
    lng: 18, 
    status: "active", 
    agentsDeployed: 14, 
    leadsTracked: 1890, 
    throughput: "4.2 MB/s", 
    latencyMs: 19, 
    ip: "198.51.100.89",
    bandwidthUsage: "64%",
    encryptionCipher: "ChaCha20-Poly1305"
  },
  { 
    id: "node-eu-central", 
    name: "EU-Central (Frankfurt Hub)", 
    region: "Europe", 
    lat: 30, 
    lng: 52, 
    status: "active", 
    agentsDeployed: 11, 
    leadsTracked: 1420, 
    throughput: "3.7 MB/s", 
    latencyMs: 27, 
    ip: "198.51.100.105",
    bandwidthUsage: "59%",
    encryptionCipher: "AES-256-GCM"
  },
  { 
    id: "node-uk-london", 
    name: "UK-North (London Financial)", 
    region: "Europe", 
    lat: 28, 
    lng: 48, 
    status: "active", 
    agentsDeployed: 9, 
    leadsTracked: 1140, 
    throughput: "2.8 MB/s", 
    latencyMs: 23, 
    ip: "198.51.100.112",
    bandwidthUsage: "52%",
    encryptionCipher: "RSA-4096 / ECC-521"
  },
  { 
    id: "node-apac-tokyo", 
    name: "APAC-East (Tokyo Nexus)", 
    region: "Asia Pacific", 
    lat: 36, 
    lng: 84, 
    status: "interception", 
    agentsDeployed: 15, 
    leadsTracked: 1980, 
    throughput: "4.9 MB/s", 
    latencyMs: 58, 
    ip: "198.51.100.201",
    bandwidthUsage: "89%",
    encryptionCipher: "Quantum Kyber-1024"
  },
  { 
    id: "node-apac-sg", 
    name: "APAC-South (Singapore Grid)", 
    region: "Southeast Asia", 
    lat: 52, 
    lng: 76, 
    status: "active", 
    agentsDeployed: 8, 
    leadsTracked: 1040, 
    throughput: "2.3 MB/s", 
    latencyMs: 64, 
    ip: "198.51.100.215",
    bandwidthUsage: "46%",
    encryptionCipher: "AES-256-GCM"
  },
  { 
    id: "node-latam-sp", 
    name: "LATAM-South (São Paulo Core)", 
    region: "South America", 
    lat: 72, 
    lng: 34, 
    status: "surveillance", 
    agentsDeployed: 6, 
    leadsTracked: 780, 
    throughput: "1.8 MB/s", 
    latencyMs: 98, 
    ip: "198.51.100.144",
    bandwidthUsage: "41%",
    encryptionCipher: "ChaCha20-Poly1305"
  },
  { 
    id: "node-au-syd", 
    name: "AU-East (Sydney Perimeter)", 
    region: "Oceania", 
    lat: 76, 
    lng: 88, 
    status: "active", 
    agentsDeployed: 7, 
    leadsTracked: 890, 
    throughput: "2.1 MB/s", 
    latencyMs: 122, 
    ip: "198.51.100.180",
    bandwidthUsage: "39%",
    encryptionCipher: "AES-256-GCM"
  }
];

const GLOBAL_TARGETS: TargetEntity[] = [
  { 
    id: "tgt-1", 
    company: "Aegis Financial Services", 
    industry: "Fintech & Banking", 
    headquarters: "New York, NY", 
    coordinates: "40.7128° N, 74.0060° W",
    lat: 36, 
    lng: 29, 
    revenue: "$140M", 
    employees: "1,200", 
    intentScore: 97, 
    assignedNodeId: "node-us-east", 
    assignedAgent: "AGT-LEAD-01 (Apex Scout)", 
    stage: "Closing", 
    lastPing: "Just now", 
    decisionMaker: "Marcus Vance", 
    decisionMakerTitle: "Chief Information Officer",
    biometricConfidence: 99.2,
    techStack: ["AWS GovCloud", "Snowflake", "React", "Salesforce Financial", "Kafka"],
    securityPosture: "Military-Grade Zero Trust",
    annualBudget: "$3.8M",
    leadScoreFactors: ["Active RFQ for AI automation", "4 senior AI hire postings", "Budget approved Q4"]
  },
  { 
    id: "tgt-2", 
    company: "Stripe Infrastructure Partner", 
    industry: "Cloud & AI Infrastructure", 
    headquarters: "San Francisco, CA", 
    coordinates: "37.7749° N, 122.4194° W",
    lat: 35, 
    lng: 19, 
    revenue: "$85M", 
    employees: "450", 
    intentScore: 92, 
    assignedNodeId: "node-us-west", 
    assignedAgent: "AGT-OUTREACH-02 (Velox Closer)", 
    stage: "Meeting Set", 
    lastPing: "1m ago", 
    decisionMaker: "Elena Rostova", 
    decisionMakerTitle: "VP Cloud & Distributed Systems",
    biometricConfidence: 96.8,
    techStack: ["Kubernetes", "GCP", "Go", "HubSpot Enterprise", "PostgreSQL"],
    securityPosture: "High",
    annualBudget: "$1.9M",
    leadScoreFactors: ["High outbound webhook traffic", "Evaluating autonomous agents"]
  },
  { 
    id: "tgt-3", 
    company: "Siemens Healthineers Unit", 
    industry: "Healthcare & BioTech", 
    headquarters: "Frankfurt, Germany", 
    coordinates: "50.1109° N, 8.6821° E",
    lat: 31, 
    lng: 53, 
    revenue: "$420M", 
    employees: "4,800", 
    intentScore: 94, 
    assignedNodeId: "node-eu-central", 
    assignedAgent: "AGT-REA-DECOMPILER", 
    stage: "Infiltrated", 
    lastPing: "2m ago", 
    decisionMaker: "Dr. Klaus Mueller", 
    decisionMakerTitle: "Chief Technology Officer",
    biometricConfidence: 98.4,
    techStack: ["SAP HANA", "Azure Cloud", "Docker", "D3.js", "Python FastApi"],
    securityPosture: "High",
    annualBudget: "$6.2M",
    leadScoreFactors: ["HIPAA/GDPR compliance review", "Expanding European telemetry"]
  },
  { 
    id: "tgt-4", 
    company: "Vanguard Asset Partners", 
    industry: "Institutional Wealth & Asset Mgmt", 
    headquarters: "London, UK", 
    coordinates: "51.5074° N, 0.1278° W",
    lat: 27, 
    lng: 47, 
    revenue: "$290M", 
    employees: "2,400", 
    intentScore: 88, 
    assignedNodeId: "node-uk-london", 
    assignedAgent: "AGT-CLOSER-03 (Sovereign Negotiator)", 
    stage: "Meeting Set", 
    lastPing: "4m ago", 
    decisionMaker: "Alexander Thorne", 
    decisionMakerTitle: "Managing Director of Innovation",
    biometricConfidence: 95.1,
    techStack: ["Bloomberg Terminal API", "Oracle Cloud", "Python SciPy", "GraphQL"],
    securityPosture: "High",
    annualBudget: "$4.1M",
    leadScoreFactors: ["Exploring automated portfolio summarization", "Inbound demo request"]
  },
  { 
    id: "tgt-5", 
    company: "Rakuten FinTech Lab", 
    industry: "E-Commerce & Digital Banking", 
    headquarters: "Tokyo, Japan", 
    coordinates: "35.6762° N, 139.6503° E",
    lat: 35, 
    lng: 85, 
    revenue: "$610M", 
    employees: "8,900", 
    intentScore: 98, 
    assignedNodeId: "node-apac-tokyo", 
    assignedAgent: "AGT-EGO-BROWSER (Deep Recon)", 
    stage: "Closing", 
    lastPing: "30s ago", 
    decisionMaker: "Kenji Sato", 
    decisionMakerTitle: "VP Global Architecture",
    biometricConfidence: 99.7,
    techStack: ["Next.js", "GraphQL", "AWS Lambda", "Kubernetes", "Redis Enterprise"],
    securityPosture: "Military-Grade Zero Trust",
    annualBudget: "$8.5M",
    leadScoreFactors: ["Board approval for Sovereign AI agents", "Multi-region failover requirement"]
  },
  { 
    id: "tgt-6", 
    company: "Grab Holdings Data Hub", 
    industry: "Mobility & Regional SuperApp", 
    headquarters: "Singapore", 
    coordinates: "1.3521° N, 103.8198° E",
    lat: 53, 
    lng: 77, 
    revenue: "$1.2B", 
    employees: "9,500", 
    intentScore: 91, 
    assignedNodeId: "node-apac-sg", 
    assignedAgent: "AGT-LEAD-01 (Apex Scout)", 
    stage: "Probing", 
    lastPing: "3m ago", 
    decisionMaker: "Mei-Ling Tan", 
    decisionMakerTitle: "Chief Data & AI Officer",
    biometricConfidence: 97.3,
    techStack: ["Apache Kafka", "Terraform", "Google BigQuery", "Go", "PyTorch"],
    securityPosture: "High",
    annualBudget: "$5.4M",
    leadScoreFactors: ["Real-time driver lead routing expansion", "Seeking zero-trust mesh"]
  },
  { 
    id: "tgt-7", 
    company: "Nubank Enterprise Sec", 
    industry: "Digital Banking & Payments", 
    headquarters: "São Paulo, Brazil", 
    coordinates: "23.5505° S, 46.6333° W",
    lat: 73, 
    lng: 34, 
    revenue: "$380M", 
    employees: "5,100", 
    intentScore: 89, 
    assignedNodeId: "node-latam-sp", 
    assignedAgent: "AGT-OUTREACH-02 (Velox Closer)", 
    stage: "Infiltrated", 
    lastPing: "6m ago", 
    decisionMaker: "Rodrigo Silva", 
    decisionMakerTitle: "Head of SecOps & Cloud Defence",
    biometricConfidence: 94.6,
    techStack: ["Clojure", "AWS Security Hub", "Datadog", "HashiCorp Vault"],
    securityPosture: "Military-Grade Zero Trust",
    annualBudget: "$2.9M",
    leadScoreFactors: ["PCI-DSS Level 1 compliance upgrade", "Evaluating AI orchestrators"]
  },
  { 
    id: "tgt-8", 
    company: "Atlassian Enterprise Core", 
    industry: "SaaS DevTools & Work Management", 
    headquarters: "Sydney, Australia", 
    coordinates: "33.8688° S, 151.2093° E",
    lat: 77, 
    lng: 89, 
    revenue: "$950M", 
    employees: "7,200", 
    intentScore: 95, 
    assignedNodeId: "node-au-syd", 
    assignedAgent: "AGT-CLOSER-03 (Sovereign Negotiator)", 
    stage: "Secured", 
    lastPing: "9m ago", 
    decisionMaker: "Brendan Cole", 
    decisionMakerTitle: "EVP Global Enterprise SalesOps",
    biometricConfidence: 98.9,
    techStack: ["Jira Cloud Fabric", "React", "AWS Aurora", "Microservices", "Kafka"],
    securityPosture: "High",
    annualBudget: "$7.1M",
    leadScoreFactors: ["Enterprise contract finalized", "Expansion to 400 seats pending"]
  }
];

const ORBITAL_SATELLITES: SatelliteOrbital[] = [
  { 
    id: "sat-geo-884", 
    code: "GEO-SYNC-884", 
    name: "TrueElitze Sentinel Eye-1", 
    type: "SAR_RADAR", 
    altitudeKm: 35786, 
    velocityKms: 3.07, 
    inclinationDeg: 0.1, 
    lat: 42, 
    lng: 32, 
    footprintRadius: 180, 
    sensorResolution: "0.15m X-Band Radar", 
    status: "ONLINE" 
  },
  { 
    id: "sat-lacrosse-x4", 
    code: "LACROSSE-X4", 
    name: "Orbital Recon Alpha", 
    type: "OPTICAL", 
    altitudeKm: 650, 
    velocityKms: 7.54, 
    inclinationDeg: 57.0, 
    lat: 28, 
    lng: 78, 
    footprintRadius: 120, 
    sensorResolution: "0.08m Multispectral", 
    status: "TRACKING" 
  },
  { 
    id: "sat-sigint-mesh", 
    code: "SIGINT-HORIZON-9", 
    name: "Echelon Deep Listener", 
    type: "SIGINT", 
    altitudeKm: 820, 
    velocityKms: 7.42, 
    inclinationDeg: 98.2, 
    lat: 68, 
    lng: 45, 
    footprintRadius: 210, 
    sensorResolution: "Wideband 20MHz-40GHz", 
    status: "ONLINE" 
  },
  { 
    id: "sat-star-cyber", 
    code: "STARLINK-CYBER-31", 
    name: "Low-Earth Sovereign Relay", 
    type: "COMM_MESH", 
    altitudeKm: 550, 
    velocityKms: 7.61, 
    inclinationDeg: 53.2, 
    lat: 34, 
    lng: 15, 
    footprintRadius: 95, 
    sensorResolution: "Laser Inter-Satellite Mesh", 
    status: "RE-TASKING" 
  }
];

const SURVEILLANCE_FEEDS: SurveillanceFeed[] = [
  {
    id: "feed-1",
    title: "SAT-KH11 ORBITAL RETICLE",
    type: "ORBITAL_OPTICAL",
    resolution: "3840x2160 4K UHD",
    fps: 60,
    targetRef: "Aegis Financial — Wall St, NYC",
    location: "40.7128° N, 74.0060° W",
    statusText: "OPTICAL ZOOM 64X — LIVE GEO-LOCK",
    encryption: "AES-256 QUANTUM"
  },
  {
    id: "feed-2",
    title: "MQ-9 REAPER FLIR THERMAL IR",
    type: "DRONE_FLIR",
    resolution: "1920x1080 FLIR V3",
    fps: 30,
    targetRef: "Silicon Valley Tech Campus",
    location: "37.7749° N, 122.4194° W",
    statusText: "INFRARED HEAT SIGNATURE: NORMAL",
    encryption: "CHACHA20-POLY1305"
  },
  {
    id: "feed-3",
    title: "FRANKFURT DC INGRESS FIBER",
    type: "FACILITY_INGRESS",
    resolution: "2560x1440 QHD",
    fps: 60,
    targetRef: "EU-Central Server Core Vault",
    location: "50.1109° N, 8.6821° E",
    statusText: "EGRESS FIREWALL SECURED — 0 ROGUE PACKETS",
    encryption: "POST-KYBER QUANTUM"
  },
  {
    id: "feed-4",
    title: "TOKYO METRO BIOMETRIC SCANNER",
    type: "METRO_BIOMETRIC",
    resolution: "1920x1080 60FPS",
    fps: 60,
    targetRef: "Rakuten Tower HQ Executive Gate",
    location: "35.6762° N, 139.6503° E",
    statusText: "FACIAL RECON: KENJI SATO (99.7% MATCH)",
    encryption: "ZERO-TRUST LEDGER"
  }
];

const GODS_EYE_SKILLS: GodsEyeSkill[] = [
  {
    id: "skill-sar-sweep",
    code: "SKILL-SAR-01",
    name: "Orbital SAR Radar Penetration",
    category: "Orbital",
    description: "Retask X-band Synthetic Aperture Radar satellites to penetrate cloud cover, foliage, and structural obstacles, returning high-fidelity topological and RF telemetry.",
    cooldownSeconds: 4,
    successRate: 99.4,
    requiresClearance: "Level 3",
    icon: Radar
  },
  {
    id: "skill-sigint-sniff",
    code: "SKILL-SIG-02",
    name: "Global SIGINT Packet Intercept",
    category: "Signals",
    description: "Deep packet inspection across transatlantic fiber lines and public DNS waterfalls to extract buying signals, active vendor RFPs, and hiring velocity.",
    cooldownSeconds: 5,
    successRate: 97.8,
    requiresClearance: "Level 3",
    icon: Radio
  },
  {
    id: "skill-facial-biometric",
    code: "SKILL-BIO-03",
    name: "Facial & Biometric Target ID",
    category: "Biometrics",
    description: "Scan public conference feeds, news streams, and corporate portals using high-definition neural facial mapping to identify key decision makers with 99%+ accuracy.",
    cooldownSeconds: 6,
    successRate: 98.9,
    requiresClearance: "Level 5 Sovereign",
    icon: Scan
  },
  {
    id: "skill-tech-decompile",
    code: "SKILL-CYBER-04",
    name: "Enterprise Tech Stack Decompile",
    category: "Cyber",
    description: "Perform non-intrusive SSL cipher fingerprinting, HTTP/3 header analysis, and cloud provider IP routing to map target architecture and vulnerability to migration.",
    cooldownSeconds: 3,
    successRate: 99.1,
    requiresClearance: "Level 1",
    icon: Cpu
  },
  {
    id: "skill-auto-intercept",
    code: "SKILL-VEC-05",
    name: "Autonomous Intercept Dispatch",
    category: "Outreach",
    description: "Dispatch closest sovereign AI sales agent to initiate hyper-personalized, multi-channel outreach through verified corporate email, LinkedIn, and phone backbones.",
    cooldownSeconds: 7,
    successRate: 95.6,
    requiresClearance: "Level 3",
    icon: Zap
  },
  {
    id: "skill-zero-trust-purge",
    code: "SKILL-SEC-06",
    name: "Zero-Trust Airgap Vector Purge",
    category: "Zero-Trust",
    description: "Purge unauthenticated listeners, renew quantum cryptographic handshakes across all 8 nodes, and verify statutory copyright attestation under TrueElitze Digital 2026.",
    cooldownSeconds: 8,
    successRate: 100.0,
    requiresClearance: "Level 5 Sovereign",
    icon: ShieldCheck
  }
];

interface GodsEyeViewProps {
  theme?: "light" | "dark";
  onNavigate?: (tab: string) => void;
}

export default function GodsEyeView({ theme = "dark", onNavigate }: GodsEyeViewProps) {
  // --- STATE ---
  const [selectedEntity, setSelectedEntity] = useState<TargetEntity | null>(GLOBAL_TARGETS[0]);
  const [selectedNode, setSelectedNode] = useState<AgentNode | null>(GLOBAL_NODES[0]);
  const [selectedSatellite, setSelectedSatellite] = useState<SatelliteOrbital | null>(ORBITAL_SATELLITES[0]);
  const [selectedFeed, setSelectedFeed] = useState<SurveillanceFeed | null>(null);
  const [activeTabSub, setActiveTabSub] = useState<"map" | "feeds" | "skills" | "satellites">("map");

  const [viewMode, setViewMode] = useState<"tactical" | "sar" | "sigint" | "thermal">("tactical");
  const [zoomLevel, setZoomLevel] = useState<number>(1); // 1x, 2x, 4x
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [radarPulse, setRadarPulse] = useState(0);
  const [filterRegion, setFilterRegion] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [audioEnabled, setAudioEnabled] = useState(false);

  // Mouse HUD coordinates tracker
  const [mouseCoord, setMouseCoord] = useState<{ x: number; y: number; lat: string; lng: string; mgrs: string }>({
    x: 50,
    y: 50,
    lat: "38.8951° N",
    lng: "77.0364° W",
    mgrs: "18S UJ 2341 0891"
  });

  // Action status message notification banner
  const [toastMessage, setToastMessage] = useState<{ text: string; type: "success" | "info" | "warning" } | null>(null);

  // Skill Execution State
  const [executingSkill, setExecutingSkill] = useState<GodsEyeSkill | null>(null);
  const [skillProgress, setSkillProgress] = useState(0);
  const [skillLogs, setSkillLogs] = useState<string[]>([]);

  // Intercept Stream State
  const [interceptFilter, setInterceptFilter] = useState<"ALL" | "CRITICAL" | "INTEL" | "VECTOR">("ALL");
  const [intercepts, setIntercepts] = useState<InterceptEvent[]>([
    {
      id: "int-1",
      timestamp: "14:24:08Z",
      severity: "CRITICAL",
      source: "Tokyo Nexus (node-apac-tokyo)",
      target: "Rakuten FinTech Lab",
      message: "Locked onto VP Kenji Sato. Board approved $8.5M Sovereign AI deployment. Intent upgraded to 98%."
    },
    {
      id: "int-2",
      timestamp: "14:22:45Z",
      severity: "INTEL",
      source: "US-East Sovereign (node-us-east)",
      target: "Aegis Financial Services",
      message: "Biometric facial recon verified Marcus Vance at Wall Street HQ. RFQ document intercepted."
    },
    {
      id: "int-3",
      timestamp: "14:19:12Z",
      severity: "VECTOR",
      source: "Frankfurt Hub (node-eu-central)",
      target: "Siemens Healthineers",
      message: "Autonomous outreach agent AGT-REA-DECOMPILER initiated encrypted outbound handshake."
    },
    {
      id: "int-4",
      timestamp: "14:15:30Z",
      severity: "RECON",
      source: "LACROSSE-X4 Satellite",
      target: "Stripe Infrastructure Partner",
      message: "Multispectral optical sweep complete over San Francisco. 450 enterprise endpoints active."
    },
    {
      id: "int-5",
      timestamp: "14:11:04Z",
      severity: "INTEL",
      source: "São Paulo Core (node-latam-sp)",
      target: "Nubank Enterprise Sec",
      message: "Zero-Trust quantum tunnel established. Port scan confirmed AWS Vault & Clojure microservices."
    }
  ]);

  // Audio Context Ref for tactical synthesized blips & radar sonar
  const audioCtxRef = useRef<AudioContext | null>(null);

  const playTacticalSound = (type: "blip" | "ping" | "alert" | "scan") => {
    if (!audioEnabled) return;
    try {
      if (!audioCtxRef.current) {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        ctx.resume();
      }
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      if (type === "blip") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(880, now);
        osc.frequency.exponentialRampToValueAtTime(1760, now + 0.08);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.08);
      } else if (type === "ping") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(260, now + 0.25);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.25);
      } else if (type === "scan") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(300, now);
        osc.frequency.linearRampToValueAtTime(1200, now + 0.3);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.linearRampToValueAtTime(0.001, now + 0.3);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.3);
      } else if (type === "alert") {
        osc.type = "square";
        osc.frequency.setValueAtTime(659.25, now);
        osc.frequency.setValueAtTime(880, now + 0.1);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.25);
      }
    } catch {
      // Audio not permitted or supported in iframe, fail silently
    }
  };

  // Radar Animation Loop
  useEffect(() => {
    const interval = setInterval(() => {
      setRadarPulse(p => {
        const next = (p + 1) % 100;
        if (next === 50 && audioEnabled) {
          playTacticalSound("ping");
        }
        return next;
      });
    }, 1200);
    return () => clearInterval(interval);
  }, [audioEnabled]);

  // Periodic Telemetry Simulator
  useEffect(() => {
    const simInterval = setInterval(() => {
      // Random satellite slight drift
      setSelectedSatellite(prev => {
        if (!prev) return prev;
        return {
          ...prev,
          lat: Math.min(85, Math.max(15, prev.lat + (Math.random() * 0.4 - 0.2))),
          lng: (prev.lng + 0.3) % 100
        };
      });
    }, 3000);
    return () => clearInterval(simInterval);
  }, []);

  // Global Deep Scan Trigger
  const triggerDeepScan = () => {
    if (isScanning) return;
    setIsScanning(true);
    setScanProgress(0);
    playTacticalSound("scan");

    const interval = setInterval(() => {
      setScanProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          setIsScanning(false);
          playTacticalSound("alert");

          const newEvent: InterceptEvent = {
            id: `int-${Date.now()}`,
            timestamp: new Date().toISOString().substring(11, 19) + "Z",
            severity: "CRITICAL",
            source: "GOD'S EYE 360° PLANETARY SWEEP",
            target: "GLOBAL SOVEREIGN MESH",
            message: `Comprehensive sweep completed across 8 nodes and 4 orbital satellites. Synchronized 9,170 enterprise targets with zero packet drop.`
          };

          setIntercepts(prev => [newEvent, ...prev.slice(0, 9)]);
          showToast("Orbital God's Eye sweep complete. All targets locked.", "success");

          // Automatically record sensitive planetary sweep in Zero-Trust Audit Trail
          recordAuditEvent({
            action: "PLANETARY_HUD_SWEEP_EXECUTED",
            category: "AGENT_OPERATIONS",
            target: "Global 8-Node Orbital Constellation",
            details: "360-degree orbital radar sweep executed. Synchronized 9,170 prospective targets with zero packet drop.",
            severity: "INFO",
            zeroTrustDecision: "ALLOW"
          });

          return 100;
        }
        return p + 20;
      });
    }, 350);
  };

  // Execute a God's Eye Skill
  const handleExecuteSkill = (skill: GodsEyeSkill) => {
    setExecutingSkill(skill);
    setSkillProgress(0);
    setSkillLogs([
      `[00:00.00] Operator clearance verified: ${skill.requiresClearance}.`,
      `[00:00.08] Initializing ${skill.name} (${skill.code})...`,
      `[00:00.20] Targeting entity: ${selectedEntity ? selectedEntity.company : "Global Mesh"}...`
    ]);
    playTacticalSound("scan");

    let step = 0;
    const interval = setInterval(() => {
      step++;
      setSkillProgress(step * 25);

      if (step === 1) {
        setSkillLogs(prev => [
          ...prev,
          `[00:00.65] Establishing quantum TLS handshake via ${selectedNode?.name || "US-East"}...`
        ]);
        playTacticalSound("blip");
      } else if (step === 2) {
        setSkillLogs(prev => [
          ...prev,
          `[00:01.20] Synthetic Aperture Radar beam locked onto coordinates [${selectedEntity?.lat}%, ${selectedEntity?.lng}%]...`
        ]);
        playTacticalSound("ping");
      } else if (step === 3) {
        setSkillLogs(prev => [
          ...prev,
          `[00:01.85] Output validated with ${skill.successRate}% confidence. Attestation signed by TrueElitze Digital 2026.`
        ]);
        playTacticalSound("blip");
      } else if (step >= 4) {
        clearInterval(interval);
        playTacticalSound("alert");
        setSkillLogs(prev => [
          ...prev,
          `[00:02.40] SKILL EXECUTION COMPLETE: Intercept payload active.`
        ]);
        showToast(`Skill ${skill.name} executed successfully!`, "success");

        // Automatically record skill execution in Zero-Trust Audit Trail
        recordAuditEvent({
          action: `GODS_EYE_SKILL_${skill.code.replace(/-/g, "_")}`,
          category: "AGENT_OPERATIONS",
          target: selectedEntity ? `${selectedEntity.company} (${selectedEntity.decisionMaker})` : "Global Orbital Mesh",
          details: `Executed ${skill.name} (${skill.code}) with ${skill.successRate}% confidence. Clearance required: ${skill.requiresClearance}.`,
          severity: "HIGH",
          zeroTrustDecision: "ALLOW",
          complianceStandards: ["NIST SP 800-207", "SOC 2 CC6.1"]
        });

        // Add to live intercepts
        setIntercepts(prev => [
          {
            id: `int-${Date.now()}`,
            timestamp: new Date().toISOString().substring(11, 19) + "Z",
            severity: "VECTOR",
            source: skill.code,
            target: selectedEntity ? selectedEntity.company : "Global Mesh",
            message: `Executed ${skill.name} against ${selectedEntity?.decisionMaker || "Target Network"}. Telemetry confirmed.`
          },
          ...prev.slice(0, 9)
        ]);
      }
    }, 550);
  };

  // Helper toast notification
  const showToast = (text: string, type: "success" | "info" | "warning" = "info") => {
    setToastMessage({ text, type });
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Download Target Recon Dossier as JSON
  const handleDownloadDossier = (target: TargetEntity) => {
    const report = {
      project: "ELITZE SENTINEL FRONTIER OOS - GOD'S EYE RECONNAISSANCE DOSSIER",
      classification: "TOP SECRET // SOVEREIGN ZERO-TRUST // EYES ONLY",
      statutoryCopyright: "Copyright (c) 2026 Terrell Hall TrueElitze Digital. All Rights Reserved.",
      officialContact: "tsh_cook@hotmail.com",
      generatedAt: new Date().toISOString(),
      targetEntity: {
        id: target.id,
        company: target.company,
        industry: target.industry,
        headquarters: target.headquarters,
        coordinates: target.coordinates,
        revenue: target.revenue,
        employees: target.employees,
        buyingIntentScore: `${target.intentScore}%`,
        pipelineStage: target.stage,
        assignedAgent: target.assignedAgent,
        assignedNode: target.assignedNodeId,
        decisionMaker: {
          name: target.decisionMaker,
          title: target.decisionMakerTitle,
          biometricConfidence: `${target.biometricConfidence}%`
        },
        annualEstimatedBudget: target.annualBudget,
        techStackDetected: target.techStack,
        securityPosture: target.securityPosture,
        leadScoreFactors: target.leadScoreFactors
      },
      cryptographicAttestation: {
        hash: "8f7e2c94a1b5d6e3f890123456789abcdef0123456789abcdef0123456789abc",
        cipher: "Quantum Post-Kyber Dilithium Level 5",
        status: "VERIFIED_AUTHENTIC"
      }
    };

    const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `GODS_EYE_DOSSIER_${target.company.replace(/\s+/g, "_")}_2026.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Dossier for ${target.company} downloaded.`, "success");

    // Automatically record sensitive intelligence export in Zero-Trust Audit Trail
    recordAuditEvent({
      action: "SENSITIVE_DOSSIER_EXPORT",
      category: "DATA_EXPORT",
      target: `Intelligence Dossier: ${target.company}`,
      details: `Exported JSON reconnaissance intelligence dossier for ${target.company} (Decision Maker: ${target.decisionMaker}). Attested under TrueElitze Digital 2026.`,
      severity: "MEDIUM",
      zeroTrustDecision: "ALLOW",
      complianceStandards: ["NIST SP 800-207", "SOC 2 CC6.8"]
    });
  };

  // SVG Mouse Movement Handler to calculate LAT / LNG / MGRS
  const handleMapMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    // Convert percentage to pseudo-latitude and longitude
    const latNum = (50 - y) * 1.8;
    const lngNum = (x - 50) * 3.6;

    const latStr = `${Math.abs(latNum).toFixed(4)}° ${latNum >= 0 ? "N" : "S"}`;
    const lngStr = `${Math.abs(lngNum).toFixed(4)}° ${lngNum >= 0 ? "E" : "W"}`;
    const mgrsStr = `ZONE ${Math.floor(x / 6) + 1}${String.fromCharCode(65 + Math.floor(y / 5))} ${(Math.floor(x * 123) % 9000 + 1000)} ${(Math.floor(y * 456) % 9000 + 1000)}`;

    setMouseCoord({
      x,
      y,
      lat: latStr,
      lng: lngStr,
      mgrs: mgrsStr
    });
  };

  // Filter Targets
  const filteredTargets = GLOBAL_TARGETS.filter(t => {
    const matchesRegion = filterRegion === "All" || 
      (filterRegion === "North America" && (t.assignedNodeId === "node-us-east" || t.assignedNodeId === "node-us-west")) ||
      (filterRegion === "Europe" && (t.assignedNodeId === "node-eu-central" || t.assignedNodeId === "node-uk-london")) ||
      (filterRegion === "Asia Pacific" && (t.assignedNodeId === "node-apac-tokyo" || t.assignedNodeId === "node-apac-sg" || t.assignedNodeId === "node-au-syd")) ||
      (filterRegion === "Latin America" && t.assignedNodeId === "node-latam-sp");

    const matchesSearch = !searchQuery || 
      t.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.decisionMaker.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.headquarters.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.industry.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesRegion && matchesSearch;
  });

  const filteredIntercepts = intercepts.filter(i => {
    if (interceptFilter === "ALL") return true;
    return i.severity === interceptFilter;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-20 select-none">
      {/* Toast Notification Banner */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`fixed top-4 right-4 z-50 p-4 rounded-xl border backdrop-blur-xl shadow-2xl flex items-center gap-3 text-xs font-mono ${
              toastMessage.type === "success" 
                ? "bg-emerald-950/90 border-emerald-500/50 text-emerald-300"
                : toastMessage.type === "warning"
                ? "bg-amber-950/90 border-amber-500/50 text-amber-300"
                : "bg-blue-950/90 border-blue-500/50 text-blue-300"
            }`}
          >
            <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-400" />
            <span>{toastMessage.text}</span>
            <button 
              onClick={() => setToastMessage(null)} 
              className="ml-2 text-zinc-400 hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Banner / Tactical HUD Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-zinc-900/90 dark:bg-zinc-950/95 p-4 sm:p-6 rounded-2xl border border-blue-500/30 shadow-2xl relative overflow-hidden backdrop-blur-md">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <Badge variant="outline" className="bg-blue-500/10 border-blue-500/40 text-blue-400 text-xs font-mono uppercase tracking-wider flex items-center gap-1.5">
              <Crosshair className="w-3.5 h-3.5 text-blue-400 animate-spin" style={{ animationDuration: "14s" }} />
              God's Eye Planetary Reconnaissance HUD
            </Badge>
            <span className="text-zinc-400 text-xs font-mono bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800">
              ORBITAL: GEO-SYNC-884
            </span>
            <span className="text-emerald-400 text-xs font-mono bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-500/30 flex items-center gap-1">
              <Lock className="w-3 h-3" /> ZERO-TRUST CLEARANCE LEVEL 5
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white flex items-center gap-2">
            GOD'S EYE VIEW 
            <span className="text-blue-400 font-mono text-xs font-normal border border-blue-500/30 px-2.5 py-0.5 rounded-full bg-blue-950/60 uppercase tracking-widest">
              AUTONOMOUS C4ISR SUITE
            </span>
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1 max-w-3xl">
            Live planetary reconnaissance command system tracking sovereign AI agent vectors, optical orbital feeds, Synthetic Aperture Radar (SAR), SIGINT packet waterfalls, and autonomous target acquisition.
          </p>
        </div>

        {/* Global HUD Controls */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 relative z-10">
          {/* Audio Synthesizer Toggle */}
          <Button
            variant="outline"
            onClick={() => {
              const next = !audioEnabled;
              setAudioEnabled(next);
              if (next) playTacticalSound("blip");
            }}
            className={`h-10 px-3 font-mono text-xs border-zinc-800 flex items-center gap-2 ${
              audioEnabled ? "bg-blue-600/20 border-blue-500 text-blue-400" : "text-zinc-400 hover:text-white"
            }`}
            title="Toggle Tactical Audio Feedback"
          >
            {audioEnabled ? <Volume2 className="w-4 h-4 text-blue-400" /> : <VolumeX className="w-4 h-4" />}
            <span className="hidden sm:inline">{audioEnabled ? "AUDIO ON" : "MUTED"}</span>
          </Button>

          {/* Planetary Sweep Button */}
          <Button 
            onClick={triggerDeepScan}
            disabled={isScanning}
            className="bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs shadow-lg shadow-blue-600/30 flex items-center gap-2 h-10 px-4 transition-all"
          >
            <RefreshCw className={`w-4 h-4 ${isScanning ? "animate-spin text-white" : ""}`} />
            {isScanning ? `ORBITAL SWEEP (${scanProgress}%)` : "EXECUTE 360° SWEEP"}
          </Button>

          {/* Quick Sub-View Switcher */}
          <div className="flex items-center bg-zinc-900 border border-zinc-800 rounded-lg p-1 text-xs">
            <button 
              onClick={() => setActiveTabSub("map")}
              className={`px-3 py-1.5 rounded font-mono transition-all flex items-center gap-1.5 ${activeTabSub === "map" ? "bg-blue-600 text-white shadow" : "text-zinc-400 hover:text-white"}`}
            >
              <Globe2 className="w-3.5 h-3.5" />
              <span>Map HUD</span>
            </button>
            <button 
              onClick={() => setActiveTabSub("feeds")}
              className={`px-3 py-1.5 rounded font-mono transition-all flex items-center gap-1.5 ${activeTabSub === "feeds" ? "bg-blue-600 text-white shadow" : "text-zinc-400 hover:text-white"}`}
            >
              <Video className="w-3.5 h-3.5" />
              <span>Feeds (4)</span>
            </button>
            <button 
              onClick={() => setActiveTabSub("skills")}
              className={`px-3 py-1.5 rounded font-mono transition-all flex items-center gap-1.5 ${activeTabSub === "skills" ? "bg-blue-600 text-white shadow" : "text-zinc-400 hover:text-white"}`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Skills (6)</span>
            </button>
            <button 
              onClick={() => setActiveTabSub("satellites")}
              className={`px-3 py-1.5 rounded font-mono transition-all flex items-center gap-1.5 ${activeTabSub === "satellites" ? "bg-blue-600 text-white shadow" : "text-zinc-400 hover:text-white"}`}
            >
              <Radio className="w-3.5 h-3.5" />
              <span>Orbits</span>
            </button>
          </div>
        </div>
      </div>

      {/* Planetary Key Metrics Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <Card className="bg-zinc-900/80 dark:bg-zinc-950/80 border-zinc-800 p-4 hover:border-blue-500/40 transition-colors">
          <div className="flex items-center justify-between text-zinc-400 text-xs mb-1">
            <span className="font-mono uppercase tracking-wider">Sovereign Agent Nodes</span>
            <Globe2 className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono flex items-baseline gap-2">
            8 / 8
            <span className="text-xs text-emerald-400 font-normal">Active</span>
          </div>
          <div className="text-[11px] text-emerald-400 mt-1 flex items-center gap-1 font-mono">
            <CheckCircle2 className="w-3 h-3" /> 100% Global Mesh Uptime
          </div>
        </Card>

        <Card className="bg-zinc-900/80 dark:bg-zinc-950/80 border-zinc-800 p-4 hover:border-blue-500/40 transition-colors">
          <div className="flex items-center justify-between text-zinc-400 text-xs mb-1">
            <span className="font-mono uppercase tracking-wider">Active Deployed Agents</span>
            <Bot className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono flex items-baseline gap-2">
            86 Units
            <span className="text-xs text-blue-400 font-normal">Autonomous</span>
          </div>
          <div className="text-[11px] text-blue-400 mt-1 flex items-center gap-1 font-mono">
            <Activity className="w-3 h-3" /> 28.4 MB/s Egress Telemetry
          </div>
        </Card>

        <Card className="bg-zinc-900/80 dark:bg-zinc-950/80 border-zinc-800 p-4 hover:border-blue-500/40 transition-colors">
          <div className="flex items-center justify-between text-zinc-400 text-xs mb-1">
            <span className="font-mono uppercase tracking-wider">Planetary Targets Locked</span>
            <Target className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono flex items-baseline gap-2">
            9,170
            <span className="text-xs text-purple-400 font-normal">Tracked</span>
          </div>
          <div className="text-[11px] text-purple-400 mt-1 flex items-center gap-1 font-mono">
            <TrendingUp className="w-3 h-3" /> +380 Intercepts Today
          </div>
        </Card>

        <Card className="bg-zinc-900/80 dark:bg-zinc-950/80 border-zinc-800 p-4 hover:border-blue-500/40 transition-colors">
          <div className="flex items-center justify-between text-zinc-400 text-xs mb-1">
            <span className="font-mono uppercase tracking-wider">Global Deal Pipeline</span>
            <Zap className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-amber-400 font-mono flex items-baseline gap-2">
            $24.8M
            <span className="text-xs text-amber-400/80 font-normal">Pipeline</span>
          </div>
          <div className="text-[11px] text-amber-400/80 mt-1 font-mono">
            Avg Velocity: 3.8 Days to Close
          </div>
        </Card>
      </div>

      {/* SUB-VIEW 1: PRIMARY MAP HUD */}
      {activeTabSub === "map" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Geospatial HUD Canvas */}
          <div className="lg:col-span-2 flex flex-col space-y-4">
            <Card className="bg-zinc-950 border-zinc-800 relative overflow-hidden shadow-2xl rounded-2xl flex-1 min-h-[480px] sm:min-h-[560px]">
              {/* Tactical Top Overlay Controls */}
              <div className="absolute top-3 left-3 right-3 z-30 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
                <div className="flex flex-wrap items-center gap-2 pointer-events-auto">
                  <div className="flex items-center gap-2 bg-zinc-900/90 border border-zinc-800 rounded-lg px-3 py-1.5 backdrop-blur-md">
                    <Compass className="w-4 h-4 text-blue-400 animate-spin" style={{ animationDuration: "25s" }} />
                    <span className="text-xs font-mono text-zinc-200">RADAR ACTIVE: 360°</span>
                  </div>

                  {/* Mode Selector */}
                  <div className="flex items-center bg-zinc-900/90 border border-zinc-800 rounded-lg p-0.5 backdrop-blur-md text-xs font-mono">
                    <button
                      onClick={() => setViewMode("tactical")}
                      className={`px-2.5 py-1 rounded transition-colors ${viewMode === "tactical" ? "bg-blue-600 text-white" : "text-zinc-400 hover:text-white"}`}
                    >
                      Tactical
                    </button>
                    <button
                      onClick={() => setViewMode("sar")}
                      className={`px-2.5 py-1 rounded transition-colors ${viewMode === "sar" ? "bg-amber-600 text-white" : "text-zinc-400 hover:text-white"}`}
                    >
                      SAR Radar
                    </button>
                    <button
                      onClick={() => setViewMode("sigint")}
                      className={`px-2.5 py-1 rounded transition-colors ${viewMode === "sigint" ? "bg-emerald-600 text-white" : "text-zinc-400 hover:text-white"}`}
                    >
                      SIGINT
                    </button>
                    <button
                      onClick={() => setViewMode("thermal")}
                      className={`px-2.5 py-1 rounded transition-colors ${viewMode === "thermal" ? "bg-purple-600 text-white" : "text-zinc-400 hover:text-white"}`}
                    >
                      Thermal
                    </button>
                  </div>
                </div>

                {/* Zoom & Region Controls */}
                <div className="flex items-center gap-2 pointer-events-auto">
                  <div className="flex items-center bg-zinc-900/90 border border-zinc-800 rounded-lg p-0.5 backdrop-blur-md text-xs font-mono">
                    <button
                      onClick={() => setZoomLevel(1)}
                      className={`px-2 py-1 rounded ${zoomLevel === 1 ? "bg-zinc-700 text-white font-bold" : "text-zinc-400 hover:text-white"}`}
                    >
                      1X
                    </button>
                    <button
                      onClick={() => setZoomLevel(1.5)}
                      className={`px-2 py-1 rounded ${zoomLevel === 1.5 ? "bg-zinc-700 text-white font-bold" : "text-zinc-400 hover:text-white"}`}
                    >
                      2X
                    </button>
                    <button
                      onClick={() => setZoomLevel(2)}
                      className={`px-2 py-1 rounded ${zoomLevel === 2 ? "bg-zinc-700 text-white font-bold" : "text-zinc-400 hover:text-white"}`}
                    >
                      4X
                    </button>
                  </div>

                  <div className="hidden sm:flex items-center gap-1 bg-zinc-900/90 border border-zinc-800 rounded-lg px-2 py-1 backdrop-blur-md text-[11px] font-mono">
                    {["All", "North America", "Europe", "Asia Pacific"].map(r => (
                      <button
                        key={r}
                        onClick={() => setFilterRegion(r)}
                        className={`px-2 py-0.5 rounded transition-colors ${filterRegion === r ? "bg-blue-600 text-white" : "text-zinc-400 hover:text-white"}`}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Dynamic Tactical Background based on ViewMode */}
              <div 
                className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ${
                  viewMode === "sar" 
                    ? "bg-amber-950/20 opacity-40" 
                    : viewMode === "sigint"
                    ? "bg-emerald-950/20 opacity-40"
                    : viewMode === "thermal"
                    ? "bg-purple-950/30 opacity-50"
                    : "opacity-20"
                }`}
                style={{
                  backgroundImage: viewMode === "sar" 
                    ? "radial-gradient(circle at 1px 1px, #f59e0b 1px, transparent 0)"
                    : viewMode === "sigint"
                    ? "radial-gradient(circle at 1px 1px, #10b981 1px, transparent 0)"
                    : "radial-gradient(circle at 1px 1px, #3b82f6 1px, transparent 0)",
                  backgroundSize: "28px 28px"
                }}
              />

              {/* Scanline CRT overlay effect */}
              <div 
                className="absolute inset-0 pointer-events-none opacity-10"
                style={{
                  backgroundImage: "linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.4) 50%)",
                  backgroundSize: "100% 4px"
                }}
              />

              {/* Real World SVG Vector Map Projection */}
              <div className="relative w-full h-full min-h-[480px] sm:min-h-[560px] flex items-center justify-center p-2 sm:p-4 overflow-hidden">
                <svg 
                  viewBox="0 0 1000 550" 
                  className="w-full h-full select-none cursor-crosshair transition-transform duration-300"
                  style={{ 
                    transform: `scale(${zoomLevel})`,
                    filter: viewMode === "sar" 
                      ? "drop-shadow(0 0 12px rgba(245, 158, 11, 0.25))"
                      : viewMode === "sigint"
                      ? "drop-shadow(0 0 12px rgba(16, 185, 129, 0.25))"
                      : "drop-shadow(0 0 12px rgba(59, 130, 246, 0.25))" 
                  }}
                  onMouseMove={handleMapMouseMove}
                >
                  <defs>
                    <linearGradient id="orbitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.1" />
                    </linearGradient>
                    <radialGradient id="thermalGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#ec4899" stopOpacity="0.8" />
                      <stop offset="60%" stopColor="#8b5cf6" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="transparent" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  {/* Latitude / Longitude Graticule Lines */}
                  <g stroke="#334155" strokeWidth="0.5" strokeDasharray="3 3" opacity="0.35">
                    {/* Meridians */}
                    <line x1="166" y1="0" x2="166" y2="550" />
                    <line x1="333" y1="0" x2="333" y2="550" />
                    <line x1="500" y1="0" x2="500" y2="550" strokeWidth="0.8" opacity="0.6" /> {/* Prime Meridian */}
                    <line x1="666" y1="0" x2="666" y2="550" />
                    <line x1="833" y1="0" x2="833" y2="550" />
                    {/* Parallels */}
                    <line x1="0" y1="137" x2="1000" y2="137" />
                    <line x1="0" y1="275" x2="1000" y2="275" strokeWidth="0.8" opacity="0.6" /> {/* Equator */}
                    <line x1="0" y1="412" x2="1000" y2="412" />
                  </g>

                  {/* World Continental Outlines */}
                  <g 
                    fill={viewMode === "sar" ? "#292524" : viewMode === "sigint" ? "#064e3b" : "#1e293b"} 
                    opacity="0.5" 
                    stroke={viewMode === "sar" ? "#d97706" : viewMode === "sigint" ? "#059669" : "#334155"} 
                    strokeWidth="1"
                  >
                    {/* North America */}
                    <path d="M 120,80 Q 200,60 280,100 Q 320,160 260,240 Q 180,260 140,200 Q 90,140 120,80 Z" />
                    {/* Central America */}
                    <path d="M 230,240 Q 260,260 280,310 Q 250,330 220,280 Z" />
                    {/* South America */}
                    <path d="M 260,310 Q 380,340 370,440 Q 320,520 280,480 Q 240,400 260,310 Z" />
                    {/* Europe */}
                    <path d="M 450,90 Q 560,70 580,150 Q 520,200 460,190 Q 420,140 450,90 Z" />
                    {/* Africa */}
                    <path d="M 460,210 Q 580,210 590,320 Q 560,450 510,460 Q 450,360 460,210 Z" />
                    {/* Asia / Eurasia */}
                    <path d="M 580,80 Q 820,70 860,170 Q 820,280 700,280 Q 640,240 580,150 Z" />
                    {/* Southeast Asia & Islands */}
                    <path d="M 720,290 Q 790,300 780,360 Q 720,360 720,290 Z" />
                    {/* Australia */}
                    <path d="M 780,390 Q 900,380 910,480 Q 830,510 770,460 Q 750,420 780,390 Z" />
                  </g>

                  {/* Thermal Heatmap Clusters (when Thermal mode active) */}
                  {viewMode === "thermal" && (
                    <g>
                      {/* US East cluster */}
                      <circle cx="290" cy="198" r="45" fill="url(#thermalGlow)" />
                      {/* US West cluster */}
                      <circle cx="190" cy="192" r="40" fill="url(#thermalGlow)" />
                      {/* Western Europe cluster */}
                      <circle cx="510" cy="165" r="42" fill="url(#thermalGlow)" />
                      {/* Tokyo cluster */}
                      <circle cx="850" cy="192" r="50" fill="url(#thermalGlow)" />
                      {/* Singapore cluster */}
                      <circle cx="770" cy="290" r="35" fill="url(#thermalGlow)" />
                    </g>
                  )}

                  {/* Satellite Orbital Trajectories & Cones */}
                  {ORBITAL_SATELLITES.map((sat) => {
                    const cx = sat.lng * 10;
                    const cy = sat.lat * 5.5;
                    const isSatSelected = selectedSatellite?.id === sat.id;

                    return (
                      <g key={sat.id} className="cursor-pointer" onClick={() => setSelectedSatellite(sat)}>
                        {/* Elliptical Orbital Track Line */}
                        <ellipse 
                          cx="500" 
                          cy="275" 
                          rx={300 + (sat.altitudeKm / 150)} 
                          ry={160 + (sat.altitudeKm / 300)} 
                          fill="none" 
                          stroke="#38bdf8" 
                          strokeWidth="0.8" 
                          strokeDasharray="5 5" 
                          opacity="0.3"
                          transform={`rotate(${sat.inclinationDeg} 500 275)`}
                        />
                        {/* Satellite Footprint Cone on ground */}
                        <circle 
                          cx={cx} 
                          cy={cy} 
                          r={sat.footprintRadius / 4} 
                          fill="rgba(56, 189, 248, 0.05)" 
                          stroke="#38bdf8" 
                          strokeWidth="1" 
                          strokeDasharray="2 2"
                          opacity={isSatSelected ? "0.9" : "0.4"}
                        />
                        {/* Satellite Body Pin */}
                        <polygon 
                          points={`${cx},${cy - 8} ${cx + 7},${cy + 5} ${cx - 7},${cy + 5}`}
                          fill={isSatSelected ? "#38bdf8" : "#60a5fa"}
                          stroke="#ffffff"
                          strokeWidth="1"
                        />
                        <text 
                          x={cx + 9} 
                          y={cy - 4} 
                          fill="#38bdf8" 
                          fontSize="9" 
                          fontFamily="monospace"
                          fontWeight="bold"
                        >
                          {sat.code}
                        </text>
                      </g>
                    );
                  })}

                  {/* Radar Pulse Sweep Ring */}
                  <circle 
                    cx="500" 
                    cy="275" 
                    r={`${(radarPulse * 5) + 40}`} 
                    fill="none" 
                    stroke={viewMode === "sar" ? "#f59e0b" : viewMode === "sigint" ? "#10b981" : "#3b82f6"} 
                    strokeWidth="1.5" 
                    opacity={`${1 - radarPulse / 100}`} 
                    strokeDasharray="6 4"
                  />

                  {/* Trajectory Vector Beams between Nodes and Targets */}
                  {GLOBAL_TARGETS.map((target) => {
                    const node = GLOBAL_NODES.find(n => n.id === target.assignedNodeId);
                    if (!node) return null;
                    const x1 = node.lng * 10;
                    const y1 = node.lat * 5.5;
                    const x2 = target.lng * 10;
                    const y2 = target.lat * 5.5;
                    const isSelected = selectedEntity?.id === target.id;

                    return (
                      <g key={`vector-${target.id}`}>
                        <path 
                          d={`M ${x1},${y1} Q ${(x1 + x2) / 2},${(y1 + y2) / 2 - 25} ${x2},${y2}`}
                          fill="none" 
                          stroke={isSelected ? "#38bdf8" : target.intentScore >= 95 ? "#10b981" : "#6366f1"} 
                          strokeWidth={isSelected ? "2.5" : "1.2"}
                          strokeDasharray={isSelected ? "none" : "4 3"}
                          opacity={isSelected ? "0.95" : "0.45"}
                        />
                        {/* Animated signal particle along path */}
                        <circle 
                          cx={(x1 + x2) / 2} 
                          cy={(y1 + y2) / 2 - 12} 
                          r={isSelected ? "3.5" : "2"} 
                          fill={isSelected ? "#38bdf8" : "#10b981"}
                          className="animate-pulse" 
                        />
                      </g>
                    );
                  })}

                  {/* Global Agent Nodes (Sovereign Outposts) */}
                  {GLOBAL_NODES.map((node) => {
                    const cx = node.lng * 10;
                    const cy = node.lat * 5.5;
                    const isNodeSelected = selectedNode?.id === node.id;

                    return (
                      <g 
                        key={node.id} 
                        className="cursor-pointer group"
                        onClick={() => {
                          setSelectedNode(node);
                          playTacticalSound("blip");
                          const matching = GLOBAL_TARGETS.find(t => t.assignedNodeId === node.id);
                          if (matching) setSelectedEntity(matching);
                        }}
                      >
                        <circle 
                          cx={cx} 
                          cy={cy} 
                          r="15" 
                          fill="rgba(59, 130, 246, 0.15)" 
                          stroke="#3b82f6" 
                          strokeWidth="1.2" 
                          className="animate-pulse"
                        />
                        <circle 
                          cx={cx} 
                          cy={cy} 
                          r="6" 
                          fill={isNodeSelected ? "#60a5fa" : "#2563eb"} 
                          stroke="#ffffff" 
                          strokeWidth="1.5" 
                        />
                        <text 
                          x={cx + 10} 
                          y={cy - 8} 
                          fill="#93c5fd" 
                          fontSize="9" 
                          fontFamily="monospace" 
                          fontWeight="bold"
                        >
                          {node.name.split(" ")[0]}
                        </text>
                      </g>
                    );
                  })}

                  {/* Global Targets (High Value Entities) */}
                  {filteredTargets.map((target) => {
                    const cx = target.lng * 10;
                    const cy = target.lat * 5.5;
                    const isSelected = selectedEntity?.id === target.id;
                    const pinColor = target.intentScore >= 95 ? "#10b981" : target.intentScore >= 90 ? "#3b82f6" : "#f59e0b";

                    return (
                      <g 
                        key={target.id}
                        className="cursor-pointer"
                        onClick={() => {
                          setSelectedEntity(target);
                          setSelectedNode(GLOBAL_NODES.find(n => n.id === target.assignedNodeId) || null);
                          playTacticalSound("blip");
                        }}
                      >
                        {isSelected && (
                          <circle 
                            cx={cx} 
                            cy={cy} 
                            r="20" 
                            fill="none" 
                            stroke="#38bdf8" 
                            strokeWidth="2" 
                            className="animate-ping" 
                          />
                        )}
                        <rect 
                          x={cx - 6} 
                          y={cy - 6} 
                          width="12" 
                          height="12" 
                          transform={`rotate(45 ${cx} ${cy})`}
                          fill={pinColor}
                          stroke="#ffffff"
                          strokeWidth="1.5"
                        />
                        {isSelected && (
                          <g>
                            <rect 
                              x={cx - 70} 
                              y={cy + 14} 
                              width="140" 
                              height="26" 
                              rx="4" 
                              fill="#09090b" 
                              stroke="#38bdf8" 
                              strokeWidth="1.2" 
                            />
                            <text 
                              x={cx} 
                              y={cy + 31} 
                              textAnchor="middle" 
                              fill="#ffffff" 
                              fontSize="9.5" 
                              fontFamily="monospace" 
                              fontWeight="bold"
                            >
                              {target.company.slice(0, 18)} [{target.intentScore}%]
                            </text>
                          </g>
                        )}
                      </g>
                    );
                  })}
                </svg>

                {/* Mouse Cursor HUD Readout Bar */}
                <div className="absolute bottom-3 right-3 bg-zinc-900/90 border border-zinc-800 rounded-lg px-3 py-1.5 backdrop-blur-md hidden sm:flex items-center gap-3 text-[10px] font-mono text-zinc-300">
                  <div className="flex items-center gap-1.5">
                    <Crosshair className="w-3.5 h-3.5 text-blue-400" />
                    <span>LAT: <strong className="text-white">{mouseCoord.lat}</strong></span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span>LNG: <strong className="text-white">{mouseCoord.lng}</strong></span>
                  </div>
                  <div className="hidden md:flex items-center gap-1.5 text-zinc-400 border-l border-zinc-800 pl-3">
                    <span>MGRS: <strong className="text-zinc-200">{mouseCoord.mgrs}</strong></span>
                  </div>
                </div>

                {/* HUD Legend */}
                <div className="absolute bottom-3 left-3 bg-zinc-900/90 border border-zinc-800 rounded-lg p-2.5 backdrop-blur-md hidden sm:flex items-center gap-3 text-[10px] font-mono text-zinc-300">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block"></span>
                    <span>Node Hub</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rotate-45 bg-emerald-500 inline-block"></span>
                    <span>95%+ Intent</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rotate-45 bg-blue-500 inline-block"></span>
                    <span>90%+ Infiltration</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 bg-sky-400 inline-block"></span>
                    <span>Satellite Orbit</span>
                  </div>
                </div>
              </div>
            </Card>

            {/* Live Intercept Ticker */}
            <Card className="bg-zinc-950/90 border-zinc-800 p-3 sm:p-4 rounded-xl">
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <Radio className="w-4 h-4 text-emerald-400 animate-pulse" />
                  <span className="text-xs font-mono font-bold text-zinc-200 uppercase tracking-wider">Live Geospatial Intercept Feed</span>
                </div>
                <div className="flex items-center gap-1 text-[10px] font-mono">
                  {(["ALL", "CRITICAL", "INTEL", "VECTOR"] as const).map(f => (
                    <button
                      key={f}
                      onClick={() => setInterceptFilter(f)}
                      className={`px-2 py-0.5 rounded transition-colors ${interceptFilter === f ? "bg-zinc-700 text-white" : "text-zinc-400 hover:text-white"}`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-1.5 max-h-40 overflow-y-auto custom-scrollbar pr-1">
                {filteredIntercepts.map((int) => (
                  <div key={int.id} className="flex items-start gap-2 text-xs font-mono text-zinc-400 bg-zinc-900/50 p-2 rounded border border-zinc-800/60">
                    <Badge variant="outline" className={`text-[9px] shrink-0 font-mono uppercase ${
                      int.severity === "CRITICAL" ? "border-red-500/50 text-red-400 bg-red-950/30" :
                      int.severity === "INTEL" ? "border-blue-500/50 text-blue-400 bg-blue-950/30" :
                      int.severity === "VECTOR" ? "border-emerald-500/50 text-emerald-400 bg-emerald-950/30" :
                      "border-zinc-600 text-zinc-400"
                    }`}>
                      {int.severity}
                    </Badge>
                    <span className="text-zinc-500 shrink-0">[{int.timestamp}]</span>
                    <span className="text-zinc-300 font-bold shrink-0">{int.source}:</span>
                    <span className="text-zinc-400 line-clamp-1">{int.message}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Right Column: Tactical Dossier & Target Telemetry */}
          <div className="lg:col-span-1 space-y-4">
            {selectedEntity ? (
              <Card className="bg-zinc-950/95 border-zinc-800 shadow-xl rounded-2xl overflow-hidden sticky top-4">
                <CardHeader className="bg-gradient-to-br from-blue-950/50 via-zinc-900/70 to-zinc-950 border-b border-zinc-800 pb-4">
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="bg-emerald-500/10 border-emerald-500/40 text-emerald-400 font-mono text-[10px] uppercase">
                      Stage: {selectedEntity.stage}
                    </Badge>
                    <span className="text-xs font-mono text-zinc-400">ID: {selectedEntity.id}</span>
                  </div>
                  <CardTitle className="text-lg font-bold text-white mt-2 flex items-center justify-between">
                    <span>{selectedEntity.company}</span>
                    <span className="text-sm font-mono text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/40">
                      {selectedEntity.intentScore}% ICP
                    </span>
                  </CardTitle>
                  <div className="flex items-center gap-1.5 text-xs text-zinc-400">
                    <MapPin className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                    <span>{selectedEntity.headquarters}</span>
                    <span className="text-zinc-600">•</span>
                    <span>{selectedEntity.industry}</span>
                  </div>
                  <div className="text-[10px] font-mono text-zinc-500 mt-1">
                    COORDINATES: {selectedEntity.coordinates}
                  </div>
                </CardHeader>

                <CardContent className="p-4 sm:p-5 space-y-4 text-xs font-mono">
                  {/* Executive Target Profile */}
                  <div className="bg-zinc-900/60 border border-zinc-800 p-3 rounded-xl space-y-2">
                    <div className="text-[10px] uppercase tracking-wider text-zinc-400 font-bold flex items-center justify-between">
                      <span>Executive Decision Maker</span>
                      <span className="text-emerald-400 text-[10px] font-mono">BIOMETRIC: {selectedEntity.biometricConfidence}%</span>
                    </div>
                    <div className="text-sm font-bold text-white">{selectedEntity.decisionMaker}</div>
                    <div className="text-xs text-blue-300">{selectedEntity.decisionMakerTitle}</div>
                    <div className="grid grid-cols-2 gap-2 text-[11px] text-zinc-300 pt-2 border-t border-zinc-800">
                      <div>
                        <span className="text-zinc-500 block">Annual Revenue</span>
                        <span className="font-bold text-white">{selectedEntity.revenue}</span>
                      </div>
                      <div>
                        <span className="text-zinc-500 block">Estimated AI Budget</span>
                        <span className="font-bold text-emerald-400">{selectedEntity.annualBudget}</span>
                      </div>
                    </div>
                  </div>

                  {/* Assigned Sovereign Agent */}
                  <div className="bg-blue-950/30 border border-blue-500/30 p-3 rounded-xl space-y-2">
                    <div className="text-[10px] uppercase tracking-wider text-blue-400 font-bold flex items-center justify-between">
                      <span className="flex items-center gap-1.5">
                        <Bot className="w-3.5 h-3.5" />
                        Assigned Sovereign Agent
                      </span>
                      <span className="text-emerald-400">{selectedEntity.lastPing}</span>
                    </div>
                    <div className="text-xs font-bold text-white">{selectedEntity.assignedAgent}</div>
                    <div className="flex items-center justify-between text-[11px] text-zinc-400">
                      <span>Gateway Node:</span>
                      <span className="text-blue-300 font-semibold">{selectedEntity.assignedNodeId}</span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-zinc-400">
                      <span>Security Posture:</span>
                      <span className="text-zinc-300 font-semibold">{selectedEntity.securityPosture}</span>
                    </div>
                  </div>

                  {/* Detected Enterprise Tech Stack */}
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-zinc-400 mb-1.5 font-bold">
                      Enterprise Tech Stack Detected
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedEntity.techStack.map(tech => (
                        <span 
                          key={tech} 
                          className="bg-zinc-900 border border-zinc-700/80 text-zinc-200 px-2 py-0.5 rounded text-[10px] font-mono"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Buying Intent Signals */}
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-zinc-400 mb-1 font-bold">
                      Buying Signal Indicators
                    </div>
                    <ul className="space-y-1 text-[11px] text-zinc-300">
                      {selectedEntity.leadScoreFactors.map((factor, idx) => (
                        <li key={idx} className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                          <span>{factor}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tactical Actions Matrix */}
                  <div className="pt-2 space-y-2">
                    <Button 
                      className="w-full bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs flex items-center justify-center gap-2 h-9 shadow-md shadow-blue-600/30"
                      onClick={() => {
                        playTacticalSound("scan");
                        showToast(`Outreach vector dispatched to ${selectedEntity.decisionMaker} via ${selectedEntity.assignedAgent}.`, "success");
                        if (onNavigate) {
                          setTimeout(() => onNavigate("Agent Reach"), 1200);
                        }
                      }}
                    >
                      <Zap className="w-3.5 h-3.5" /> LAUNCH AUTONOMOUS VECTOR
                    </Button>

                    <div className="grid grid-cols-2 gap-2">
                      <Button 
                        variant="outline" 
                        className="border-zinc-800 hover:bg-zinc-900 text-zinc-300 font-mono text-xs flex items-center justify-center gap-1.5 h-8.5"
                        onClick={() => {
                          showToast(`Synchronized ${selectedEntity.company} with CRM pipeline.`, "success");
                          if (onNavigate) {
                            setTimeout(() => onNavigate("CRM / Pipeline"), 800);
                          }
                        }}
                      >
                        <ShieldAlert className="w-3.5 h-3.5 text-emerald-400" /> SYNC TO CRM
                      </Button>

                      <Button 
                        variant="outline" 
                        className="border-zinc-800 hover:bg-zinc-900 text-zinc-300 font-mono text-xs flex items-center justify-center gap-1.5 h-8.5"
                        onClick={() => handleDownloadDossier(selectedEntity)}
                      >
                        <Download className="w-3.5 h-3.5 text-blue-400" /> EXPORT INTEL
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card className="bg-zinc-950/60 border-zinc-800 p-8 text-center text-zinc-500 font-mono text-xs">
                Select any global target crosshair or deployment node on the orbital map to inspect full tactical telemetry.
              </Card>
            )}

            {/* Quick Planetary Target Filter & Search */}
            <Card className="bg-zinc-950/90 border-zinc-800 p-4 rounded-xl">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold text-zinc-300 uppercase tracking-wider">Planetary Target Roll</span>
                <span className="text-[10px] font-mono text-zinc-500">{filteredTargets.length} entities</span>
              </div>

              {/* Quick Search Input */}
              <div className="relative mb-2">
                <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-2.5 top-2.5" />
                <input
                  type="text"
                  placeholder="Filter targets, tech, decision makers..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder-zinc-500 font-mono focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="space-y-1.5 max-h-52 overflow-y-auto custom-scrollbar pr-1">
                {filteredTargets.map(target => (
                  <button
                    key={target.id}
                    onClick={() => {
                      setSelectedEntity(target);
                      setSelectedNode(GLOBAL_NODES.find(n => n.id === target.assignedNodeId) || null);
                      playTacticalSound("blip");
                    }}
                    className={`w-full text-left p-2 rounded-lg border text-xs font-mono transition-all flex items-center justify-between ${
                      selectedEntity?.id === target.id 
                        ? "bg-blue-950/50 border-blue-500 text-white" 
                        : "bg-zinc-900/40 border-zinc-800/80 text-zinc-400 hover:text-white hover:bg-zinc-900"
                    }`}
                  >
                    <div className="truncate">
                      <div className="font-bold truncate text-white">{target.company}</div>
                      <div className="text-[10px] text-zinc-500 truncate">{target.headquarters}</div>
                    </div>
                    <Badge variant="outline" className={`text-[10px] shrink-0 font-mono ${target.intentScore >= 95 ? "border-emerald-500/60 text-emerald-400" : "border-blue-500/60 text-blue-400"}`}>
                      {target.intentScore}%
                    </Badge>
                  </button>
                ))}
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* SUB-VIEW 2: GOD'S EYE OPTICAL & SURVEILLANCE FEEDS */}
      {activeTabSub === "feeds" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between bg-zinc-900/90 border border-zinc-800 p-4 rounded-xl">
            <div>
              <h2 className="text-base font-bold text-white font-mono flex items-center gap-2">
                <Video className="w-4 h-4 text-emerald-400" />
                C4ISR OPTICAL & THERMAL SURVEILLANCE FEED MATRIX
              </h2>
              <p className="text-xs text-zinc-400 mt-0.5">
                Multi-spectral orbital optics, drone infrared cameras, and perimeter facial identification streams.
              </p>
            </div>
            <Badge variant="outline" className="border-emerald-500/40 text-emerald-400 font-mono text-xs">
              ALL FEEDS ENCRYPTED
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SURVEILLANCE_FEEDS.map((feed) => (
              <Card 
                key={feed.id} 
                className="bg-zinc-950 border-zinc-800 rounded-2xl overflow-hidden relative group cursor-pointer hover:border-blue-500/50 transition-all shadow-xl"
                onClick={() => setSelectedFeed(feed)}
              >
                {/* Camera Top HUD Header */}
                <div className="bg-zinc-900/90 border-b border-zinc-800 px-4 py-2.5 flex items-center justify-between text-xs font-mono">
                  <div className="flex items-center gap-2 text-white font-bold">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping inline-block"></span>
                    <span>{feed.title}</span>
                  </div>
                  <div className="flex items-center gap-2 text-zinc-400 text-[11px]">
                    <span className="text-emerald-400">{feed.fps} FPS</span>
                    <span>•</span>
                    <span>{feed.resolution}</span>
                  </div>
                </div>

                {/* Simulated Camera Viewfinder with Tactical Reticle */}
                <div className="relative h-64 sm:h-72 bg-gradient-to-br from-zinc-900 via-zinc-950 to-black flex items-center justify-center overflow-hidden">
                  {/* Grid Lines */}
                  <div 
                    className="absolute inset-0 opacity-20 pointer-events-none"
                    style={{
                      backgroundImage: "linear-gradient(#38bdf8 1px, transparent 1px), linear-gradient(90deg, #38bdf8 1px, transparent 1px)",
                      backgroundSize: "40px 40px"
                    }}
                  />

                  {/* Central Crosshair & Reticle */}
                  <div className="relative flex items-center justify-center">
                    <div className="w-28 h-28 border border-blue-500/40 rounded-full animate-spin" style={{ animationDuration: "20s" }} />
                    <div className="w-36 h-36 border border-dashed border-emerald-500/30 rounded-full absolute" />
                    <Crosshair className="w-10 h-10 text-emerald-400 absolute" />
                    
                    {/* Simulated Target Detection Box */}
                    <motion.div 
                      animate={{ scale: [1, 1.05, 1] }} 
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute -top-12 -left-16 w-32 h-24 border-2 border-emerald-400 rounded bg-emerald-500/5 flex flex-col justify-between p-1 text-[9px] font-mono text-emerald-400"
                    >
                      <div className="flex justify-between">
                        <span>TARGET ACQUIRED</span>
                        <span>99.2%</span>
                      </div>
                      <div className="truncate text-white font-bold">{feed.targetRef}</div>
                    </motion.div>
                  </div>

                  {/* Corner Viewfinder brackets */}
                  <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-emerald-400" />
                  <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-emerald-400" />
                  <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-emerald-400" />
                  <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-emerald-400" />

                  {/* Camera Status Ticker at bottom */}
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[10px] font-mono text-zinc-300 bg-zinc-950/80 px-2 py-1 rounded border border-zinc-800">
                    <span className="text-emerald-400 font-bold">{feed.statusText}</span>
                    <span className="text-zinc-500">{feed.encryption}</span>
                  </div>
                </div>

                {/* Feed Info Footer */}
                <div className="p-3 bg-zinc-900/60 border-t border-zinc-800 flex items-center justify-between text-xs font-mono">
                  <div className="text-zinc-400 truncate">
                    LOC: <span className="text-white">{feed.location}</span>
                  </div>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="border-zinc-700 text-xs text-blue-400 hover:text-white font-mono h-7"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedFeed(feed);
                    }}
                  >
                    <Maximize2 className="w-3.5 h-3.5 mr-1" /> EXPAND
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          {/* Expanded Camera Modal */}
          {selectedFeed && (
            <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-zinc-950 border border-blue-500/40 rounded-2xl w-full max-w-4xl overflow-hidden shadow-2xl"
              >
                <div className="bg-zinc-900 px-6 py-3 border-b border-zinc-800 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="w-3 h-3 rounded-full bg-red-500 animate-ping"></span>
                    <span className="font-mono font-bold text-white text-sm">{selectedFeed.title}</span>
                    <Badge variant="outline" className="border-blue-500/50 text-blue-400 font-mono text-xs">
                      {selectedFeed.resolution}
                    </Badge>
                  </div>
                  <button 
                    onClick={() => setSelectedFeed(null)}
                    className="text-zinc-400 hover:text-white p-1 rounded-lg"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="relative h-[420px] bg-black flex items-center justify-center p-6">
                  {/* Detailed Optics Simulation */}
                  <div className="w-full h-full border border-zinc-800 relative flex items-center justify-center bg-zinc-950">
                    <Crosshair className="w-20 h-20 text-emerald-400 animate-pulse" />
                    
                    <div className="absolute top-6 left-6 font-mono text-xs text-emerald-400 space-y-1">
                      <div>TARGET: {selectedFeed.targetRef}</div>
                      <div>COORDINATES: {selectedFeed.location}</div>
                      <div>SECURITY: {selectedFeed.encryption}</div>
                      <div>STATUS: {selectedFeed.statusText}</div>
                    </div>

                    <div className="absolute bottom-6 right-6 font-mono text-xs text-blue-400 space-y-1 text-right">
                      <div>AZIMUTH: 184.2°</div>
                      <div>ELEVATION: 62.4°</div>
                      <div>OPTICAL FILTER: POLARIZED IR</div>
                      <div>SYSTEM: TRUEELITZE GOD'S EYE C4ISR</div>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-zinc-900 border-t border-zinc-800 flex items-center justify-between font-mono text-xs">
                  <span className="text-zinc-400">Statutory Attestation © 2026 Terrell Hall TrueElitze Digital</span>
                  <Button 
                    className="bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs"
                    onClick={() => {
                      showToast(`Snapshot captured and archived to Zero-Trust ledger.`, "success");
                      setSelectedFeed(null);
                    }}
                  >
                    CAPTURE INTEL SNAPSHOT
                  </Button>
                </div>
              </motion.div>
            </div>
          )}
        </div>
      )}

      {/* SUB-VIEW 3: GOD'S EYE SKILLS ENGINE */}
      {activeTabSub === "skills" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between bg-zinc-900/90 border border-zinc-800 p-4 rounded-xl">
            <div>
              <h2 className="text-base font-bold text-white font-mono flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-blue-400" />
                GOD'S EYE RECONNAISSANCE & ACTIONABLE SKILLS SUITE
              </h2>
              <p className="text-xs text-zinc-400 mt-0.5">
                Specialized sovereign capabilities executable against selected global targets or enterprise infrastructure.
              </p>
            </div>
            <div className="text-xs font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-500/30 px-3 py-1 rounded-lg">
              OPERATOR CLEARANCE: LEVEL 5 SOVEREIGN
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {GODS_EYE_SKILLS.map((skill) => {
              const IconComponent = skill.icon;
              return (
                <Card 
                  key={skill.id} 
                  className="bg-zinc-950 border-zinc-800 hover:border-blue-500/50 transition-all rounded-2xl p-5 flex flex-col justify-between shadow-xl"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-blue-950/50 border border-blue-500/40 flex items-center justify-center text-blue-400">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <Badge variant="outline" className="border-zinc-700 text-zinc-400 font-mono text-[10px]">
                        {skill.category}
                      </Badge>
                    </div>

                    <div>
                      <div className="text-xs font-mono text-blue-400 font-bold">{skill.code}</div>
                      <h3 className="text-sm font-bold text-white mt-0.5">{skill.name}</h3>
                      <p className="text-xs text-zinc-400 mt-2 line-clamp-3 font-mono leading-relaxed">
                        {skill.description}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-zinc-800 text-[11px] font-mono text-zinc-400">
                      <div>
                        <span>Confidence:</span>{" "}
                        <strong className="text-emerald-400">{skill.successRate}%</strong>
                      </div>
                      <div>
                        <span>Clearance:</span>{" "}
                        <strong className="text-zinc-200">{skill.requiresClearance}</strong>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 mt-2">
                    <Button
                      onClick={() => handleExecuteSkill(skill)}
                      className="w-full bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs flex items-center justify-center gap-2 h-9"
                    >
                      <Play className="w-3.5 h-3.5" />
                      EXECUTE ON {selectedEntity ? selectedEntity.company.split(" ")[0].toUpperCase() : "TARGET"}
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Skill Execution Live Console Modal */}
          {executingSkill && (
            <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-zinc-950 border border-blue-500/40 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl"
              >
                <div className="bg-zinc-900 px-6 py-4 border-b border-zinc-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-blue-400" />
                    <span className="font-mono font-bold text-white text-sm">
                      EXECUTING: {executingSkill.name}
                    </span>
                  </div>
                  <Badge variant="outline" className="border-blue-500/40 text-blue-400 font-mono text-xs">
                    PROGRESS: {skillProgress}%
                  </Badge>
                </div>

                <div className="p-6 space-y-4">
                  {/* Progress Bar */}
                  <div className="w-full bg-zinc-900 rounded-full h-2 overflow-hidden border border-zinc-800">
                    <motion.div 
                      className="bg-blue-500 h-full"
                      style={{ width: `${skillProgress}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>

                  {/* Terminal Log Output */}
                  <div className="bg-black/90 rounded-xl p-4 border border-zinc-800 font-mono text-xs text-emerald-400 h-52 overflow-y-auto custom-scrollbar space-y-1">
                    {skillLogs.map((log, index) => (
                      <div key={index}>{log}</div>
                    ))}
                    {skillProgress < 100 && (
                      <div className="text-zinc-500 animate-pulse">&gt; Processing quantum telemetry vectors...</div>
                    )}
                  </div>
                </div>

                <div className="p-4 bg-zinc-900 border-t border-zinc-800 flex items-center justify-between font-mono text-xs">
                  <span className="text-zinc-400">Authenticated via TrueElitze Digital 2026</span>
                  <Button 
                    disabled={skillProgress < 100}
                    className="bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs"
                    onClick={() => setExecutingSkill(null)}
                  >
                    CLOSE CONSOLE
                  </Button>
                </div>
              </motion.div>
            </div>
          )}
        </div>
      )}

      {/* SUB-VIEW 4: SATELLITE ORBITAL FLEET */}
      {activeTabSub === "satellites" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between bg-zinc-900/90 border border-zinc-800 p-4 rounded-xl">
            <div>
              <h2 className="text-base font-bold text-white font-mono flex items-center gap-2">
                <Radio className="w-4 h-4 text-purple-400" />
                ORBITAL CONSTELLATION & SATELLITE TELEMETRY
              </h2>
              <p className="text-xs text-zinc-400 mt-0.5">
                Low-Earth & Geostationary reconnaissance satellites providing continuous real-time orbital coverage.
              </p>
            </div>
            <Button
              size="sm"
              onClick={triggerDeepScan}
              className="bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs"
            >
              SYNCHRONIZE FLEET
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ORBITAL_SATELLITES.map((sat) => (
              <Card 
                key={sat.id} 
                className={`bg-zinc-950 border p-5 rounded-2xl transition-all shadow-xl cursor-pointer ${
                  selectedSatellite?.id === sat.id ? "border-blue-500 bg-blue-950/20" : "border-zinc-800 hover:border-zinc-700"
                }`}
                onClick={() => {
                  setSelectedSatellite(sat);
                  playTacticalSound("blip");
                }}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <Badge variant="outline" className="border-purple-500/40 text-purple-400 font-mono text-[10px] mb-1">
                      {sat.type}
                    </Badge>
                    <h3 className="text-base font-bold text-white">{sat.name}</h3>
                    <div className="text-xs font-mono text-blue-400">{sat.code}</div>
                  </div>
                  <Badge variant="outline" className={`font-mono text-xs ${
                    sat.status === "ONLINE" ? "border-emerald-500/50 text-emerald-400 bg-emerald-950/30" : "border-amber-500/50 text-amber-400 bg-amber-950/30"
                  }`}>
                    {sat.status}
                  </Badge>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4 pt-4 border-t border-zinc-800 text-xs font-mono">
                  <div>
                    <span className="text-zinc-500 block text-[10px] uppercase">Altitude</span>
                    <span className="text-white font-bold">{sat.altitudeKm.toLocaleString()} km</span>
                  </div>
                  <div>
                    <span className="text-zinc-500 block text-[10px] uppercase">Velocity</span>
                    <span className="text-white font-bold">{sat.velocityKms} km/s</span>
                  </div>
                  <div>
                    <span className="text-zinc-500 block text-[10px] uppercase">Inclination</span>
                    <span className="text-white font-bold">{sat.inclinationDeg}°</span>
                  </div>
                  <div>
                    <span className="text-zinc-500 block text-[10px] uppercase">Resolution</span>
                    <span className="text-emerald-400 font-bold">{sat.sensorResolution.split(" ")[0]}</span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-zinc-800/60 flex items-center justify-between text-xs font-mono">
                  <span className="text-zinc-400">Footprint Swath: {sat.footprintRadius} km radius</span>
                  <span className="text-blue-400 font-bold">SUB-ORBITAL PASS: ACTIVE</span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Statutory Legal & Zero-Trust Footer Attribution */}
      <div className="p-4 sm:p-5 rounded-2xl bg-zinc-950/80 border border-zinc-800 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-zinc-400 gap-3">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>
            Copyright © 2026 <strong className="text-white">Terrell Hall TrueElitze Digital</strong>. All Rights Reserved.
          </span>
        </div>
        <div className="flex items-center gap-4 text-zinc-400">
          <span>Sole Official Contact: <strong className="text-blue-400">tsh_cook@hotmail.com</strong></span>
          <span className="hidden md:inline">•</span>
          <span className="hidden md:inline text-emerald-400">e-Transfer: terrell0780@gmail.com</span>
        </div>
      </div>
    </div>
  );
}
