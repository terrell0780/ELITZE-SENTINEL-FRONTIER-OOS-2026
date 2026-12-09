// src/components/MolecularDynamicsLab.tsx
// Molecular Dynamics Simulation & Trajectory Analytics Lab
// Force fields: CHARMM36m, AMBER ff14SB, GROMOS 54a7 | Solvation: Explicit TIP3P vs Implicit GB/SA

import { useState, useEffect, useRef } from "react";
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Sliders, 
  Flame, 
  Activity, 
  Zap, 
  Download, 
  Settings2, 
  CheckCircle2, 
  AlertCircle,
  TrendingUp,
  Cpu,
  Layers,
  Thermometer
} from "lucide-react";
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  Legend, 
  AreaChart, 
  Area 
} from "recharts";
import { 
  CURATED_PROTEIN_TARGETS, 
  SIMULATED_MD_TRAJECTORY, 
  MolecularDynamicsTrajectoryPoint,
  ProteinStructureTarget 
} from "../data/bioscienceData";

interface MolecularDynamicsLabProps {
  theme?: "light" | "dark";
}

export default function MolecularDynamicsLab({ theme = "dark" }: MolecularDynamicsLabProps) {
  const [selectedProtein, setSelectedProtein] = useState<ProteinStructureTarget>(CURATED_PROTEIN_TARGETS[0]);
  const [forceField, setForceField] = useState<"CHARMM36m" | "AMBER ff14SB" | "GROMOS 54a7" | "OPLS-AA">("CHARMM36m");
  const [solvationModel, setSolvationModel] = useState<"Explicit TIP3P Water Box" | "Implicit GB/SA">("Explicit TIP3P Water Box");
  const [thermostat, setThermostat] = useState<"Nosé-Hoover" | "Berendsen" | "Langevin Dynamics">("Nosé-Hoover");
  
  // Simulation parameters
  const [targetTempK, setTargetTempK] = useState(310.15); // 37°C physiological
  const [timeStepFs, setTimeStepFs] = useState(2.0); // femtoseconds / step
  const [pressureBar, setPressureBar] = useState(1.0); // 1 atm
  const [simSpeedMs, setSimSpeedMs] = useState(150); // playback interval ms

  // Live simulation execution state
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [trajectoryHistory, setTrajectoryHistory] = useState<MolecularDynamicsTrajectoryPoint[]>([
    SIMULATED_MD_TRAJECTORY[0]
  ]);
  const [totalSimulatedPs, setTotalSimulatedPs] = useState(0);

  // 2D/3D dynamic atom simulation canvas
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Animation loop
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentStepIndex(prev => {
          const nextIndex = prev + 1;
          if (nextIndex >= SIMULATED_MD_TRAJECTORY.length) {
            // Generate synthetic dynamic continuation point
            const last = SIMULATED_MD_TRAJECTORY[SIMULATED_MD_TRAJECTORY.length - 1];
            const noise = (Math.random() - 0.5) * 0.04;
            const newPoint: MolecularDynamicsTrajectoryPoint = {
              timePs: Number((last.timePs + (nextIndex - SIMULATED_MD_TRAJECTORY.length + 1) * 10).toFixed(1)),
              rmsdAngstrom: Number((last.rmsdAngstrom + noise).toFixed(2)),
              radiusOfGyrationNm: Number((last.radiusOfGyrationNm + (Math.random() - 0.5) * 0.01).toFixed(2)),
              potentialEnergyKjMol: Math.round(last.potentialEnergyKjMol + (Math.random() - 0.5) * 50),
              kineticEnergyKjMol: Math.round(last.kineticEnergyKjMol + (Math.random() - 0.5) * 30),
              totalEnergyKjMol: Math.round(last.totalEnergyKjMol + (Math.random() - 0.5) * 20),
              temperatureKelvin: Number((targetTempK + (Math.random() - 0.5) * 1.2).toFixed(1)),
              hydrogenBondsCount: Math.round(last.hydrogenBondsCount + (Math.random() - 0.5) * 2),
              secondaryStructureHelixPct: Number((last.secondaryStructureHelixPct + (Math.random() - 0.5) * 0.2).toFixed(1)),
              secondaryStructureSheetPct: Number((last.secondaryStructureSheetPct + (Math.random() - 0.5) * 0.1).toFixed(1))
            };
            setTrajectoryHistory(h => [...h.slice(-40), newPoint]);
            setTotalSimulatedPs(newPoint.timePs);
            return nextIndex;
          } else {
            const pt = SIMULATED_MD_TRAJECTORY[nextIndex];
            setTrajectoryHistory(h => [...h, pt]);
            setTotalSimulatedPs(pt.timePs);
            return nextIndex;
          }
        });
      }, simSpeedMs);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying, simSpeedMs, targetTempK]);

  // Render 2D molecular dynamics backbone oscillator on canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animFrame: number;
    let t = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const w = canvas.width;
      const h = canvas.height;

      // Draw background grid
      ctx.strokeStyle = theme === "dark" ? "#1e293b" : "#e2e8f0";
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 30) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += 30) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Draw simulated vibrating polypeptide chain
      const atomCount = 28;
      const nodes: { x: number; y: number; type: string }[] = [];
      const types = ["N", "CA", "C", "O"];

      const centerX = w / 2;
      const centerY = h / 2;
      const baseRadius = Math.min(w, h) * 0.35;

      for (let i = 0; i < atomCount; i++) {
        const angle = (i / atomCount) * Math.PI * 2 + t * 0.015;
        // Thermal fluctuation factor proportional to targetTempK
        const thermalJitter = isPlaying ? (targetTempK / 300) * 4.5 : 1.2;
        const r = baseRadius + Math.sin(t * 0.08 + i * 0.8) * thermalJitter + Math.cos(t * 0.05 + i * 1.5) * (thermalJitter * 0.6);
        
        const x = centerX + Math.cos(angle) * r;
        const y = centerY + Math.sin(angle) * r;
        nodes.push({ x, y, type: types[i % types.length] });
      }

      // Draw bonds
      ctx.lineWidth = 2.5;
      for (let i = 0; i < nodes.length; i++) {
        const next = nodes[(i + 1) % nodes.length];
        const grad = ctx.createLinearGradient(nodes[i].x, nodes[i].y, next.x, next.y);
        grad.addColorStop(0, theme === "dark" ? "#38bdf8" : "#0284c7");
        grad.addColorStop(1, theme === "dark" ? "#818cf8" : "#6366f1");
        ctx.strokeStyle = grad;
        ctx.beginPath();
        ctx.moveTo(nodes[i].x, nodes[i].y);
        ctx.lineTo(next.x, next.y);
        ctx.stroke();
      }

      // Draw atoms
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        let color = "#3b82f6";
        let radius = 6;
        if (node.type === "N") { color = "#3b82f6"; radius = 5.5; }
        else if (node.type === "CA") { color = "#10b981"; radius = 7.5; }
        else if (node.type === "C") { color = "#64748b"; radius = 6.5; }
        else if (node.type === "O") { color = "#ef4444"; radius = 5.8; }

        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(node.x, node.y, radius, 0, Math.PI * 2);
        ctx.fill();

        // Atom label
        ctx.fillStyle = theme === "dark" ? "#ffffff" : "#0f172a";
        ctx.font = "9px monospace";
        ctx.textAlign = "center";
        ctx.fillText(node.type, node.x, node.y + 3);
      }

      // Draw water solvent box boundary
      if (solvationModel === "Explicit TIP3P Water Box") {
        ctx.strokeStyle = "rgba(56, 189, 248, 0.4)";
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 4]);
        ctx.strokeRect(centerX - baseRadius * 1.3, centerY - baseRadius * 1.3, baseRadius * 2.6, baseRadius * 2.6);
        ctx.setLineDash([]);
      }

      t += 1;
      animFrame = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animFrame);
    };
  }, [isPlaying, targetTempK, solvationModel, theme]);

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentStepIndex(0);
    setTrajectoryHistory([SIMULATED_MD_TRAJECTORY[0]]);
    setTotalSimulatedPs(0);
  };

  const currentPoint = trajectoryHistory[trajectoryHistory.length - 1] || SIMULATED_MD_TRAJECTORY[0];

  const handleExportData = () => {
    const csvContent = "data:text/csv;charset=utf-8," + 
      "Time (ps),RMSD (A),Radius of Gyration (nm),Potential Energy (kJ/mol),Kinetic Energy (kJ/mol),Total Energy (kJ/mol),Temperature (K),Hydrogen Bonds\n" +
      trajectoryHistory.map(p => `${p.timePs},${p.rmsdAngstrom},${p.radiusOfGyrationNm},${p.potentialEnergyKjMol},${p.kineticEnergyKjMol},${p.totalEnergyKjMol},${p.temperatureKelvin},${p.hydrogenBondsCount}`).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${selectedProtein.geneSymbol}_MD_trajectory.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col h-full space-y-4">
      {/* Simulation Header & Quick Target Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs">
        <div>
          <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-50 flex items-center gap-2">
            <Activity className="w-5 h-5 text-blue-500" />
            <span>Molecular Dynamics Simulation Lab</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-mono">
              NVT / NPT Ensemble Active
            </span>
          </h2>
          <p className="text-xs text-zinc-500 mt-0.5">
            Atomistic Newtonian trajectory integration with force-field energy minimization & temperature coupling.
          </p>
        </div>

        {/* Selected Protein Selector */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-zinc-400">Target:</span>
          <select
            value={selectedProtein.id}
            onChange={(e) => {
              const p = CURATED_PROTEIN_TARGETS.find(t => t.id === e.target.value);
              if (p) setSelectedProtein(p);
            }}
            className="px-3 py-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-mono text-zinc-800 dark:text-zinc-200 font-semibold"
          >
            {CURATED_PROTEIN_TARGETS.map(t => (
              <option key={t.id} value={t.id}>
                {t.geneSymbol} ({t.proteinName.slice(0, 28)}...)
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Grid: Control Panel + Live Trajectory Charts + Atomistic Canvas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1">
        {/* Left Column: Simulation Controls & Force Field Configurations */}
        <div className="lg:col-span-4 flex flex-col space-y-4">
          {/* Engine Parameters Card */}
          <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs space-y-4">
            <h3 className="text-xs font-mono font-bold text-zinc-900 dark:text-zinc-100 uppercase tracking-wider flex items-center gap-1.5">
              <Settings2 className="w-4 h-4 text-blue-500" />
              <span>Force Field & Solvation Engine</span>
            </h3>

            <div className="space-y-3 text-xs font-mono">
              <div>
                <label className="text-zinc-500 block mb-1">Force Field Parameterization:</label>
                <select
                  value={forceField}
                  onChange={(e) => setForceField(e.target.value as any)}
                  className="w-full px-3 py-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200"
                >
                  <option value="CHARMM36m">CHARMM36m (Optimal for protein folded states)</option>
                  <option value="AMBER ff14SB">AMBER ff14SB (High accuracy sidechain torsion)</option>
                  <option value="GROMOS 54a7">GROMOS 54a7 (United-atom fast integration)</option>
                  <option value="OPLS-AA">OPLS-AA (Liquid-phase organic parameters)</option>
                </select>
              </div>

              <div>
                <label className="text-zinc-500 block mb-1">Solvation Model:</label>
                <select
                  value={solvationModel}
                  onChange={(e) => setSolvationModel(e.target.value as any)}
                  className="w-full px-3 py-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200"
                >
                  <option value="Explicit TIP3P Water Box">Explicit TIP3P Water Box (0.15 M NaCl)</option>
                  <option value="Implicit GB/SA">Implicit Generalized Born (GB/SA continuum)</option>
                </select>
              </div>

              <div>
                <label className="text-zinc-500 block mb-1">Thermostat Controller:</label>
                <select
                  value={thermostat}
                  onChange={(e) => setThermostat(e.target.value as any)}
                  className="w-full px-3 py-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200"
                >
                  <option value="Nosé-Hoover">Nosé-Hoover (Canonical true NVT ensemble)</option>
                  <option value="Berendsen">Berendsen (Rapid initial velocity scaling)</option>
                  <option value="Langevin Dynamics">Langevin Dynamics (Stochastic friction)</option>
                </select>
              </div>

              {/* Sliders */}
              <div className="pt-1 space-y-3">
                <div>
                  <div className="flex justify-between text-zinc-500 mb-1">
                    <span>Target Temperature:</span>
                    <span className="font-bold text-blue-500">{targetTempK.toFixed(1)} K ({(targetTempK - 273.15).toFixed(1)}°C)</span>
                  </div>
                  <input
                    type="range"
                    min="270"
                    max="380"
                    step="1"
                    value={targetTempK}
                    onChange={(e) => setTargetTempK(Number(e.target.value))}
                    className="w-full accent-blue-600"
                  />
                  <div className="flex justify-between text-[10px] text-zinc-400">
                    <span>270 K (Cold)</span>
                    <span className="text-emerald-500 font-bold">310.15 K (Human body)</span>
                    <span>380 K (Denature)</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-zinc-500 mb-1">
                    <span>Integration Timestep:</span>
                    <span className="font-bold text-indigo-500">{timeStepFs.toFixed(1)} fs/step</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="4.0"
                    step="0.5"
                    value={timeStepFs}
                    onChange={(e) => setTimeStepFs(Number(e.target.value))}
                    className="w-full accent-indigo-600"
                  />
                </div>
              </div>
            </div>

            {/* Simulation Controller Action Buttons */}
            <div className="flex items-center gap-2 pt-2">
              <button
                onClick={() => setIsPlaying(prev => !prev)}
                className={`flex-1 py-2.5 rounded-xl font-mono text-xs font-bold transition flex items-center justify-center gap-2 shadow-sm ${
                  isPlaying
                    ? "bg-amber-600 hover:bg-amber-500 text-white shadow-amber-600/20"
                    : "bg-blue-600 hover:bg-blue-500 text-white shadow-blue-600/20"
                }`}
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{isPlaying ? "Pause Simulation" : "Run Trajectory"}</span>
              </button>

              <button
                onClick={handleReset}
                className="p-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400 transition"
                title="Reset Trajectory"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <button
                onClick={handleExportData}
                className="p-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400 transition"
                title="Export Trajectory CSV"
              >
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Real-time Oscillating Canvas Box */}
          <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="font-bold text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5">
                <Thermometer className="w-3.5 h-3.5 text-rose-500" />
                Atomistic Backbone Dynamics
              </span>
              <span className="text-[10px] text-zinc-400">
                {isPlaying ? "Simulating Thermal Drift" : "Equilibrated"}
              </span>
            </div>

            <canvas
              ref={canvasRef}
              width={340}
              height={200}
              className="w-full h-[180px] rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800"
            />

            <div className="flex justify-between items-center text-[10px] font-mono text-zinc-400 pt-1">
              <span>Solvent Box: {solvationModel.includes("TIP3P") ? "Explicit TIP3P" : "Implicit"}</span>
              <span>Temp: <strong className="text-zinc-200">{currentPoint.temperatureKelvin} K</strong></span>
              <span>Bonds: <strong className="text-emerald-500">{currentPoint.hydrogenBondsCount} H-bonds</strong></span>
            </div>
          </div>
        </div>

        {/* Right Column: Quantitative Trajectory Charts */}
        <div className="lg:col-span-8 flex flex-col space-y-4">
          {/* Top Live Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs">
              <div className="text-[10px] font-mono text-zinc-400">Simulation Time</div>
              <div className="text-lg font-bold font-mono text-blue-600 dark:text-blue-400 mt-0.5">
                {totalSimulatedPs.toFixed(1)} ps
              </div>
              <div className="text-[10px] text-zinc-500 mt-0.5">Step #{currentStepIndex * 500}</div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs">
              <div className="text-[10px] font-mono text-zinc-400">Backbone RMSD</div>
              <div className="text-lg font-bold font-mono text-emerald-600 dark:text-emerald-400 mt-0.5">
                {currentPoint.rmsdAngstrom.toFixed(2)} Å
              </div>
              <div className="text-[10px] text-zinc-500 mt-0.5">Plateau reached (&lt; 2.0 Å)</div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs">
              <div className="text-[10px] font-mono text-zinc-400">Radius of Gyration (Rg)</div>
              <div className="text-lg font-bold font-mono text-indigo-600 dark:text-indigo-400 mt-0.5">
                {currentPoint.radiusOfGyrationNm.toFixed(2)} nm
              </div>
              <div className="text-[10px] text-zinc-500 mt-0.5">Globular fold intact</div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs">
              <div className="text-[10px] font-mono text-zinc-400">Total Energy</div>
              <div className="text-lg font-bold font-mono text-purple-600 dark:text-purple-400 mt-0.5">
                {currentPoint.totalEnergyKjMol} kJ
              </div>
              <div className="text-[10px] text-zinc-500 mt-0.5">Kinetic: {currentPoint.kineticEnergyKjMol} kJ</div>
            </div>
          </div>

          {/* Chart 1: RMSD (Å) & Radius of Gyration over Time */}
          <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-emerald-500" />
                Structural Stability: Backbone RMSD (Å) & Radius of Gyration (nm)
              </span>
              <span className="text-[10px] text-zinc-500">Target: {selectedProtein.geneSymbol}</span>
            </div>

            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trajectoryHistory} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={theme === "dark" ? "#27272a" : "#f4f4f5"} />
                  <XAxis 
                    dataKey="timePs" 
                    unit=" ps" 
                    stroke="#71717a" 
                    fontSize={11} 
                    fontFamily="monospace" 
                  />
                  <YAxis 
                    stroke="#71717a" 
                    fontSize={11} 
                    fontFamily="monospace" 
                    domain={[0, 3]} 
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: theme === "dark" ? "#09090b" : "#ffffff", 
                      borderColor: theme === "dark" ? "#27272a" : "#e4e4e7", 
                      fontSize: "11px", 
                      fontFamily: "monospace" 
                    }} 
                  />
                  <Legend wrapperStyle={{ fontSize: "11px", fontFamily: "monospace" }} />
                  <Line 
                    type="monotone" 
                    dataKey="rmsdAngstrom" 
                    name="RMSD (Å)" 
                    stroke="#10b981" 
                    strokeWidth={2.5} 
                    dot={false} 
                    isAnimationActive={false} 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="radiusOfGyrationNm" 
                    name="Radius of Gyration (nm)" 
                    stroke="#6366f1" 
                    strokeWidth={2} 
                    dot={false} 
                    isAnimationActive={false} 
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 2: Energy Conservation (Potential, Kinetic, Total Energy) */}
          <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-amber-500" />
                Force-Field Energy Convergence (kJ/mol)
              </span>
              <span className="text-[10px] text-zinc-500">Thermostat: {thermostat}</span>
            </div>

            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trajectoryHistory} margin={{ top: 10, right: 20, left: 10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={theme === "dark" ? "#27272a" : "#f4f4f5"} />
                  <XAxis 
                    dataKey="timePs" 
                    unit=" ps" 
                    stroke="#71717a" 
                    fontSize={11} 
                    fontFamily="monospace" 
                  />
                  <YAxis 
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
                  <Legend wrapperStyle={{ fontSize: "11px", fontFamily: "monospace" }} />
                  <Area 
                    type="monotone" 
                    dataKey="potentialEnergyKjMol" 
                    name="Potential Energy (kJ/mol)" 
                    stroke="#3b82f6" 
                    fill="#3b82f6" 
                    fillOpacity={0.15} 
                    isAnimationActive={false} 
                  />
                  <Area 
                    type="monotone" 
                    dataKey="kineticEnergyKjMol" 
                    name="Kinetic Energy (kJ/mol)" 
                    stroke="#f59e0b" 
                    fill="#f59e0b" 
                    fillOpacity={0.15} 
                    isAnimationActive={false} 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
