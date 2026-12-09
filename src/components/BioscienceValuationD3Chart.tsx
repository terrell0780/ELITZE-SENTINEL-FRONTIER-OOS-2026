// src/components/BioscienceValuationD3Chart.tsx
// High-Fidelity D3.js Line Chart visualizing historical progression of system valuations
// and quantifying the impact of bioscience breakthroughs on overall deal valuation.

import React, { useEffect, useRef, useState, useMemo } from "react";
import * as d3 from "d3";
import { 
  TrendingUp, 
  Sparkles, 
  Microscope, 
  SlidersHorizontal, 
  Layers, 
  Calendar, 
  DollarSign, 
  CheckCircle2, 
  ExternalLink, 
  Zap, 
  ChevronRight,
  ShieldCheck,
  Maximize2,
  RefreshCw,
  Info
} from "lucide-react";
import { 
  VALUATION_PROGRESSION_DATA, 
  ValuationProgressionPoint,
  BIOSCIENCE_BREAKTHROUGH_SUMMARY
} from "../data/bioscienceValuationProgressionData";

interface BioscienceValuationD3ChartProps {
  theme?: "light" | "dark";
  onSelectMilestone?: (milestone: ValuationProgressionPoint) => void;
}

export default function BioscienceValuationD3Chart({ 
  theme = "dark", 
  onSelectMilestone 
}: BioscienceValuationD3ChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  // User Interactive Controls
  const [viewMode, setViewMode] = useState<"combined" | "compare" | "premium_only">("compare");
  const [filterCategory, setFilterCategory] = useState<"all" | "bioscience_only">("all");
  const [activePoint, setActivePoint] = useState<ValuationProgressionPoint | null>(
    VALUATION_PROGRESSION_DATA[VALUATION_PROGRESSION_DATA.length - 1]
  );
  const [selectedPoint, setSelectedPoint] = useState<ValuationProgressionPoint | null>(null);

  // Scenario Simulator Multiplier (1.0x to 1.5x future growth)
  const [scenarioMultiplier, setScenarioMultiplier] = useState<number>(1.0);

  // Filtered dataset
  const dataset = useMemo(() => {
    let data: ValuationProgressionPoint[] = filterCategory === "bioscience_only" 
      ? VALUATION_PROGRESSION_DATA.filter(d => d.category === "Bioscience Breakthrough" || d.id === "VAL-08")
      : VALUATION_PROGRESSION_DATA;

    if (scenarioMultiplier !== 1.0) {
      data = data.map(d => ({
        ...d,
        systemValuation: Math.round(d.systemValuation * (d.biosciencePremium > 0 ? scenarioMultiplier : 1)),
        biosciencePremium: Math.round(d.biosciencePremium * scenarioMultiplier)
      }));
    }
    return data;
  }, [filterCategory, scenarioMultiplier]);

  // Main D3 Render Effect
  useEffect(() => {
    if (!svgRef.current || !containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth || 800;
    const height = Math.min(460, Math.max(340, window.innerHeight * 0.42));
    const margin = { top: 40, right: 50, bottom: 50, left: 75 };
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    // Clear previous elements
    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    svg
      .attr("width", width)
      .attr("height", height)
      .attr("viewBox", `0 0 ${width} ${height}`)
      .attr("style", "max-width: 100%; height: auto;");

    // Definitions for gradients & glowing filters
    const defs = svg.append("defs");

    // Glow filter
    const filter = defs.append("filter")
      .attr("id", "neon-glow")
      .attr("x", "-30%")
      .attr("y", "-30%")
      .attr("width", "160%")
      .attr("height", "160%");
    filter.append("feGaussianBlur")
      .attr("stdDeviation", "4")
      .attr("result", "coloredBlur");
    const feMerge = filter.append("feMerge");
    feMerge.append("feMergeNode").attr("in", "coloredBlur");
    feMerge.append("feMergeNode").attr("in", "SourceGraphic");

    // Cyan Gradient for Total Valuation Area
    const cyanGradient = defs.append("linearGradient")
      .attr("id", "cyan-area-gradient")
      .attr("x1", "0%").attr("y1", "0%")
      .attr("x2", "0%").attr("y2", "100%");
    cyanGradient.append("stop")
      .attr("offset", "0%")
      .attr("stop-color", "#06b6d4")
      .attr("stop-opacity", 0.4);
    cyanGradient.append("stop")
      .attr("offset", "70%")
      .attr("stop-color", "#3b82f6")
      .attr("stop-opacity", 0.1);
    cyanGradient.append("stop")
      .attr("offset", "100%")
      .attr("stop-color", "#1e1b4b")
      .attr("stop-opacity", 0.0);

    // Emerald Gradient for Bioscience Premium Area
    const emeraldGradient = defs.append("linearGradient")
      .attr("id", "emerald-area-gradient")
      .attr("x1", "0%").attr("y1", "0%")
      .attr("x2", "0%").attr("y2", "100%");
    emeraldGradient.append("stop")
      .attr("offset", "0%")
      .attr("stop-color", "#10b981")
      .attr("stop-opacity", 0.45);
    emeraldGradient.append("stop")
      .attr("offset", "80%")
      .attr("stop-color", "#059669")
      .attr("stop-opacity", 0.08);
    emeraldGradient.append("stop")
      .attr("offset", "100%")
      .attr("stop-color", "#022c22")
      .attr("stop-opacity", 0.0);

    // Scales
    const xExtent = d3.extent(dataset, (d: ValuationProgressionPoint) => d.date) as [Date, Date];
    const xScale = d3.scaleTime()
      .domain(xExtent)
      .range([0, innerWidth]);

    const maxVal = d3.max(dataset, (d: ValuationProgressionPoint) => 
      viewMode === "premium_only" ? d.biosciencePremium : d.systemValuation
    ) || 1600000;

    const yScale = d3.scaleLinear()
      .domain([0, maxVal * 1.15])
      .range([innerHeight, 0])
      .nice();

    // Chart group
    const g = svg.append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    // Horizontal Grid Lines
    const yAxisTicks = yScale.ticks(6);
    g.append("g")
      .attr("class", "grid-lines")
      .selectAll("line")
      .data(yAxisTicks)
      .enter()
      .append("line")
      .attr("x1", 0)
      .attr("x2", innerWidth)
      .attr("y1", d => yScale(d))
      .attr("y2", d => yScale(d))
      .attr("stroke", theme === "dark" ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)")
      .attr("stroke-dasharray", "3,3");

    // X Axis
    const xAxis = d3.axisBottom<Date>(xScale)
      .ticks(Math.min(dataset.length, 6))
      .tickFormat(d => d3.timeFormat("%b %Y")(d as Date));

    const gx = g.append("g")
      .attr("transform", `translate(0,${innerHeight})`)
      .call(xAxis);

    gx.select(".domain")
      .attr("stroke", theme === "dark" ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.15)");
    gx.selectAll(".tick line")
      .attr("stroke", theme === "dark" ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.2)");
    gx.selectAll(".tick text")
      .attr("fill", theme === "dark" ? "#94a3b8" : "#64748b")
      .attr("font-family", "ui-monospace, monospace")
      .attr("font-size", "11px")
      .attr("dy", "12px");

    // Y Axis
    const yAxis = d3.axisLeft(yScale)
      .ticks(6)
      .tickFormat(d => `$${(Number(d) / 1000).toFixed(0)}K`);

    const gy = g.append("g")
      .call(yAxis);

    gy.select(".domain").remove();
    gy.selectAll(".tick line").remove();
    gy.selectAll(".tick text")
      .attr("fill", theme === "dark" ? "#94a3b8" : "#64748b")
      .attr("font-family", "ui-monospace, monospace")
      .attr("font-size", "11px");

    // Area & Line Generators
    const totalAreaGenerator = d3.area<ValuationProgressionPoint>()
      .x(d => xScale(d.date))
      .y0(innerHeight)
      .y1(d => yScale(d.systemValuation))
      .curve(d3.curveMonotoneX);

    const totalLineGenerator = d3.line<ValuationProgressionPoint>()
      .x(d => xScale(d.date))
      .y(d => yScale(d.systemValuation))
      .curve(d3.curveMonotoneX);

    const baselineLineGenerator = d3.line<ValuationProgressionPoint>()
      .x(d => xScale(d.date))
      .y(d => yScale(d.baselineValuation))
      .curve(d3.curveMonotoneX);

    const premiumAreaGenerator = d3.area<ValuationProgressionPoint>()
      .x(d => xScale(d.date))
      .y0(innerHeight)
      .y1(d => yScale(d.biosciencePremium))
      .curve(d3.curveMonotoneX);

    const premiumLineGenerator = d3.line<ValuationProgressionPoint>()
      .x(d => xScale(d.date))
      .y(d => yScale(d.biosciencePremium))
      .curve(d3.curveMonotoneX);

    // Render Area Paths
    if (viewMode === "combined" || viewMode === "compare") {
      // Area fill for total system valuation
      g.append("path")
        .datum(dataset)
        .attr("fill", "url(#cyan-area-gradient)")
        .attr("d", totalAreaGenerator);
    }

    if (viewMode === "compare" || viewMode === "premium_only") {
      // Area fill for bioscience premium
      g.append("path")
        .datum(dataset)
        .attr("fill", "url(#emerald-area-gradient)")
        .attr("d", premiumAreaGenerator);
    }

    // Baseline SaaS Line (Dashed) when comparing
    if (viewMode === "compare") {
      g.append("path")
        .datum(dataset)
        .attr("fill", "none")
        .attr("stroke", "#64748b")
        .attr("stroke-width", 2)
        .attr("stroke-dasharray", "6,4")
        .attr("d", baselineLineGenerator);
    }

    // Bioscience Premium Line
    if (viewMode === "compare" || viewMode === "premium_only") {
      g.append("path")
        .datum(dataset)
        .attr("fill", "none")
        .attr("stroke", "#10b981")
        .attr("stroke-width", 2.5)
        .attr("filter", "url(#neon-glow)")
        .attr("d", premiumLineGenerator);
    }

    // Total System Valuation Main Line
    if (viewMode === "combined" || viewMode === "compare") {
      g.append("path")
        .datum(dataset)
        .attr("fill", "none")
        .attr("stroke", "#06b6d4")
        .attr("stroke-width", 3)
        .attr("filter", "url(#neon-glow)")
        .attr("d", totalLineGenerator);
    }

    // Milestone Data Points Markers
    const pointsGroup = g.append("g").attr("class", "milestone-markers");

    dataset.forEach(d => {
      const cx = xScale(d.date);
      const cy = yScale(viewMode === "premium_only" ? d.biosciencePremium : d.systemValuation);
      const isBioscience = d.category === "Bioscience Breakthrough";

      const pointG = pointsGroup.append("g")
        .attr("class", "marker-node")
        .attr("cursor", "pointer")
        .on("click", () => {
          setSelectedPoint(d);
          onSelectMilestone?.(d);
        });

      if (d.isMajorBreakthrough) {
        // Outer pulsing ring for major breakthroughs
        pointG.append("circle")
          .attr("cx", cx)
          .attr("cy", cy)
          .attr("r", 10)
          .attr("fill", isBioscience ? "rgba(16, 185, 129, 0.2)" : "rgba(6, 182, 212, 0.2)")
          .attr("stroke", isBioscience ? "#10b981" : "#06b6d4")
          .attr("stroke-width", 1.5)
          .attr("stroke-dasharray", "2,2");
      }

      // Center solid node
      pointG.append("circle")
        .attr("cx", cx)
        .attr("cy", cy)
        .attr("r", d.isMajorBreakthrough ? 6 : 4)
        .attr("fill", isBioscience ? "#10b981" : "#06b6d4")
        .attr("stroke", "#ffffff")
        .attr("stroke-width", 2);

      // Milestone Tag Label at the top of breakthrough
      if (d.isMajorBreakthrough && width > 600) {
        pointG.append("text")
          .attr("x", cx)
          .attr("y", cy - 14)
          .attr("text-anchor", "middle")
          .attr("fill", isBioscience ? "#34d399" : "#38bdf8")
          .attr("font-family", "ui-monospace, monospace")
          .attr("font-weight", "bold")
          .attr("font-size", "9px")
          .text(`+$${(d.biosciencePremium / 1000).toFixed(0)}K`);
      }
    });

    // Crosshair dynamic hover guide
    const crosshair = g.append("g")
      .attr("class", "crosshair")
      .style("display", "none");

    const crosshairLine = crosshair.append("line")
      .attr("stroke", theme === "dark" ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.4)")
      .attr("stroke-width", 1)
      .attr("stroke-dasharray", "3,3")
      .attr("y1", 0)
      .attr("y2", innerHeight);

    const crosshairHighlightCircle = crosshair.append("circle")
      .attr("r", 7)
      .attr("fill", "#06b6d4")
      .attr("stroke", "#ffffff")
      .attr("stroke-width", 2.5);

    // Bisector for interactive mouse hover
    const bisectDate = d3.bisector<ValuationProgressionPoint, Date>(d => d.date).left;

    // Overlay Rect for capture
    g.append("rect")
      .attr("width", innerWidth)
      .attr("height", innerHeight)
      .attr("fill", "transparent")
      .attr("cursor", "crosshair")
      .on("mousemove", function(event) {
        const [mx] = d3.pointer(event, this);
        const xDate = xScale.invert(mx);
        const index = bisectDate(dataset, xDate, 1);
        const d0 = dataset[index - 1];
        const d1 = dataset[index];
        let d = d0;
        if (d1) {
          d = (xDate.getTime() - d0.date.getTime() > d1.date.getTime() - xDate.getTime()) ? d1 : d0;
        }

        if (d) {
          setActivePoint(d);
          const cx = xScale(d.date);
          const cy = yScale(viewMode === "premium_only" ? d.biosciencePremium : d.systemValuation);

          crosshair.style("display", null);
          crosshairLine.attr("x1", cx).attr("x2", cx);
          crosshairHighlightCircle.attr("cx", cx).attr("cy", cy);
        }
      })
      .on("mouseleave", function() {
        crosshair.style("display", "none");
      });

  }, [dataset, viewMode, theme]);

  // Window resize observer
  useEffect(() => {
    const handleResize = () => {
      // Trigger re-render
      setViewMode(prev => prev);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const pointToDisplay = selectedPoint || activePoint || dataset[dataset.length - 1];

  return (
    <div className="space-y-6 font-sans">
      {/* Top Header Card */}
      <div className="p-5 sm:p-6 rounded-3xl bg-zinc-950 border border-zinc-800 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono font-bold">
              <Microscope className="w-3.5 h-3.5 text-emerald-400" />
              <span>D3.js Bioscience Breakthrough Valuation Progression</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black font-mono tracking-tight text-white">
              Historical Valuation Trajectory & Bioscience Alpha
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Track how recent breakthroughs in 3D AlphaFold structural biology, atomistic CHARMM36m molecular dynamics, PubChem virtual screening, and DeepMind AlphaGenome foundation models elevated system acquisition value from $280K to $1.56M+.
            </p>
          </div>

          {/* Bioscience Premium Summary Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full lg:w-auto font-mono text-xs">
            <div className="p-3 rounded-2xl bg-zinc-900/80 border border-zinc-800">
              <span className="text-[10px] text-zinc-400 block">Total Bioscience Lift</span>
              <span className="text-lg font-bold text-emerald-400 mt-0.5 block">
                +${(BIOSCIENCE_BREAKTHROUGH_SUMMARY.cumulativeValuationImpact / 1000).toLocaleString()}K
              </span>
              <span className="text-[9px] text-zinc-500 block">
                {BIOSCIENCE_BREAKTHROUGH_SUMMARY.acquirerPremiumMultiplier}
              </span>
            </div>

            <div className="p-3 rounded-2xl bg-zinc-900/80 border border-zinc-800">
              <span className="text-[10px] text-zinc-400 block">Bioscience Value Share</span>
              <span className="text-lg font-bold text-cyan-400 mt-0.5 block">
                {BIOSCIENCE_BREAKTHROUGH_SUMMARY.bioscienceShareOfValuation}%
              </span>
              <span className="text-[9px] text-zinc-500 block">of Total $1.56M Deal Value</span>
            </div>

            <div className="col-span-2 sm:col-span-1 p-3 rounded-2xl bg-zinc-900/80 border border-zinc-800">
              <span className="text-[10px] text-zinc-400 block">Peak ARR Multiple</span>
              <span className="text-lg font-bold text-purple-400 mt-0.5 block">5.8x</span>
              <span className="text-[9px] text-zinc-500 block">vs 4.0x Core SaaS</span>
            </div>
          </div>
        </div>

        {/* View Mode & Filter Toolbar */}
        <div className="mt-6 pt-5 border-t border-zinc-800/80 flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
          {/* Mode Switcher */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-zinc-900 border border-zinc-800">
            <button
              onClick={() => setViewMode("compare")}
              className={`px-3 py-1.5 rounded-lg transition font-bold ${
                viewMode === "compare" 
                  ? "bg-cyan-600 text-white shadow-sm" 
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              Compare Baseline vs Bioscience
            </button>
            <button
              onClick={() => setViewMode("combined")}
              className={`px-3 py-1.5 rounded-lg transition font-bold ${
                viewMode === "combined" 
                  ? "bg-cyan-600 text-white shadow-sm" 
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              Total System Valuation
            </button>
            <button
              onClick={() => setViewMode("premium_only")}
              className={`px-3 py-1.5 rounded-lg transition font-bold ${
                viewMode === "premium_only" 
                  ? "bg-emerald-600 text-white shadow-sm" 
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              Bioscience Premium Only
            </button>
          </div>

          {/* Filters & Scenario Controls */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 p-1 rounded-xl bg-zinc-900 border border-zinc-800">
              <button
                onClick={() => setFilterCategory("all")}
                className={`px-2.5 py-1 rounded-lg text-[11px] transition ${
                  filterCategory === "all" ? "bg-zinc-800 text-white font-bold" : "text-zinc-400 hover:text-white"
                }`}
              >
                All Milestones (8)
              </button>
              <button
                onClick={() => setFilterCategory("bioscience_only")}
                className={`px-2.5 py-1 rounded-lg text-[11px] transition flex items-center gap-1 ${
                  filterCategory === "bioscience_only" ? "bg-emerald-600 text-white font-bold" : "text-zinc-400 hover:text-white"
                }`}
              >
                <Microscope className="w-3 h-3" />
                <span>Bioscience Breakthroughs Only (4)</span>
              </button>
            </div>

            {/* Scenario Growth Slider */}
            <div className="hidden sm:flex items-center gap-2 pl-3 border-l border-zinc-800">
              <span className="text-[10px] text-zinc-400">Simulation:</span>
              <input
                type="range"
                min="1.0"
                max="1.4"
                step="0.05"
                value={scenarioMultiplier}
                onChange={(e) => setScenarioMultiplier(parseFloat(e.target.value))}
                className="w-20 accent-emerald-500 cursor-pointer"
                title="Simulate additional bioscience breakthrough adoption"
              />
              <span className="text-[11px] font-bold text-emerald-400">
                {scenarioMultiplier > 1 ? `+${Math.round((scenarioMultiplier - 1) * 100)}% Lift` : "Live Base"}
              </span>
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="mt-3 flex items-center gap-6 font-mono text-[10px] text-zinc-400">
          <div className="flex items-center gap-2">
            <span className="w-3 h-1 bg-cyan-400 rounded-full"></span>
            <span>Total Deal Valuation (Cyan Curve)</span>
          </div>
          {viewMode === "compare" && (
            <div className="flex items-center gap-2">
              <span className="w-3 h-0.5 border-b border-dashed border-zinc-400"></span>
              <span>Pre-Bioscience SaaS Baseline (Dashed)</span>
            </div>
          )}
          {(viewMode === "compare" || viewMode === "premium_only") && (
            <div className="flex items-center gap-2">
              <span className="w-3 h-1 bg-emerald-400 rounded-full"></span>
              <span>Bioscience Breakthrough Increment (Emerald Area)</span>
            </div>
          )}
        </div>

        {/* The D3 SVG Container */}
        <div ref={containerRef} className="mt-4 w-full overflow-hidden">
          <svg ref={svgRef} className="w-full h-auto overflow-visible select-none" />
        </div>
      </div>

      {/* Interactive Milestone Detail Dossier */}
      {pointToDisplay && (
        <div className="p-6 rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 space-y-6 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800 pb-5">
            <div className="space-y-1">
              <div className="flex items-center gap-2.5">
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider ${
                  pointToDisplay.category === "Bioscience Breakthrough"
                    ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20"
                    : "bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20"
                }`}>
                  {pointToDisplay.category}
                </span>
                <span className="text-xs text-zinc-400 font-mono flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {pointToDisplay.dateStr}
                </span>
              </div>
              <h3 className="text-xl font-black font-mono text-zinc-900 dark:text-zinc-50">
                {pointToDisplay.milestoneTitle}
              </h3>
            </div>

            {/* Valuation Stats */}
            <div className="flex items-center gap-4 font-mono text-right">
              <div>
                <span className="text-[10px] text-zinc-400 block uppercase">Overall Deal Valuation</span>
                <span className="text-2xl font-black text-cyan-600 dark:text-cyan-400 block">
                  ${pointToDisplay.systemValuation.toLocaleString()}
                </span>
              </div>
              {pointToDisplay.biosciencePremium > 0 && (
                <div className="pl-4 border-l border-zinc-200 dark:border-zinc-800 text-left">
                  <span className="text-[10px] text-zinc-400 block uppercase">Bioscience Value Lift</span>
                  <span className="text-lg font-bold text-emerald-600 dark:text-emerald-400 block">
                    +${pointToDisplay.biosciencePremium.toLocaleString()}
                  </span>
                  <span className="text-[10px] text-zinc-500 block">
                    +{pointToDisplay.bioscienceImpactPct}% of total
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-sans">
            {/* Description & Impact */}
            <div className="md:col-span-2 space-y-4">
              <div>
                <h4 className="text-xs font-bold font-mono text-zinc-400 uppercase tracking-wider mb-1.5">
                  Breakthrough Specification & Capabilities
                </h4>
                <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  {pointToDisplay.description}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold font-mono text-zinc-400 uppercase tracking-wider mb-1.5">
                  M&A Strategic Rationale & Market Impact
                </h4>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {pointToDisplay.strategicRationale}
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/70 border border-zinc-200 dark:border-zinc-800">
                <span className="text-[11px] font-bold font-mono text-blue-600 dark:text-blue-400 block mb-1">
                  Active Buyer Reaction & Bidding Sentiment:
                </span>
                <p className="text-xs text-zinc-700 dark:text-zinc-300 font-mono">
                  "{pointToDisplay.acquirerReaction}"
                </p>
              </div>
            </div>

            {/* SaaS & ROI & Google Terms 2026 Telemetry Panel */}
            <div className="space-y-4 font-mono text-xs">
              {/* SaaS Metrics */}
              <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 space-y-2">
                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block">
                  SaaS Valuation Multiple
                </span>
                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div>
                    <span className="text-zinc-500 block">ARR Run-Rate:</span>
                    <span className="font-bold text-zinc-900 dark:text-zinc-100">
                      ${pointToDisplay.saasMetrics.arrEquivalent.toLocaleString()}
                    </span>
                  </div>
                  <div>
                    <span className="text-zinc-500 block">Exit Multiple:</span>
                    <span className="font-bold text-purple-600 dark:text-purple-400">
                      {pointToDisplay.saasMetrics.arrMultiple}
                    </span>
                  </div>
                  <div>
                    <span className="text-zinc-500 block">Rule of 40:</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">
                      {pointToDisplay.saasMetrics.ruleOf40Score}%
                    </span>
                  </div>
                  <div>
                    <span className="text-zinc-500 block">Net Retention:</span>
                    <span className="font-bold text-cyan-600 dark:text-cyan-400">
                      {pointToDisplay.saasMetrics.nrrPct}%
                    </span>
                  </div>
                </div>
              </div>

              {/* ROI Metrics */}
              <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 space-y-2">
                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block">
                  Acquirer ROI Projections
                </span>
                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div>
                    <span className="text-zinc-500 block">24-Mo ROI:</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">
                      {pointToDisplay.roiMetrics.acquirer24MoRoi}
                    </span>
                  </div>
                  <div>
                    <span className="text-zinc-500 block">Dev Hours Saved:</span>
                    <span className="font-bold text-zinc-900 dark:text-zinc-100">
                      {pointToDisplay.roiMetrics.engineeringHoursSaved.toLocaleString()}h
                    </span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-zinc-500 block">Time to Market Speedup:</span>
                    <span className="font-bold text-blue-600 dark:text-blue-400">
                      +{pointToDisplay.roiMetrics.timeToMarketMonthsAccelerated} Months Ahead
                    </span>
                  </div>
                </div>
              </div>

              {/* Google Terms 2026 Alignment */}
              <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
                    Google Terms 2026
                  </span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-500 font-bold border border-emerald-500/20">
                    {pointToDisplay.googleTerms2026.gcpMarketplaceStatus}
                  </span>
                </div>
                <div className="text-[11px] text-zinc-600 dark:text-zinc-400">
                  {pointToDisplay.googleTerms2026.geminiEnterpriseTerms}
                </div>
                <div className="text-[9px] text-zinc-500">
                  {pointToDisplay.googleTerms2026.sovereignDataAttestation}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
