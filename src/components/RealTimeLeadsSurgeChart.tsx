// src/components/RealTimeLeadsSurgeChart.tsx
// High-tech 3D perspective neon surge visualization matching the user's uploaded reference image
// Features multi-density vertical histogram neon bars, double glowing electric curves,
// a bright glowing ascending arrow marker at the peak, and 3D isometric wireframe perspective.

import React, { useState, useEffect, useRef } from "react";
import { TrendingUp, Activity, Zap, Maximize2, RefreshCw, Play, Pause } from "lucide-react";

interface RealTimeLeadsSurgeChartProps {
  theme?: "light" | "dark";
  isLiveStreaming?: boolean;
  velocityPerMin?: number;
}

export default function RealTimeLeadsSurgeChart({
  theme = "dark",
  isLiveStreaming = true,
  velocityPerMin = 1420
}: RealTimeLeadsSurgeChartProps) {
  const [timeframe, setTimeframe] = useState<"1H" | "24H" | "7D" | "30D">("1H");
  const [hoveredPoint, setHoveredPoint] = useState<{ x: number; y: number; val: number; label: string } | null>(null);
  
  // Dynamic stream data points: represents lead volume histogram bars
  const [barData, setBarData] = useState<number[]>([
    22, 28, 18, 35, 42, 38, 25, 48, 52, 45, 
    30, 60, 55, 68, 74, 58, 65, 78, 85, 70, 
    82, 88, 76, 92, 98, 86, 94, 105, 115, 110,
    98, 122, 130, 125, 140, 155, 148, 165, 180, 175,
    192, 210, 205, 225, 240, 235, 255, 270, 290, 310
  ]);

  // Real-time tick effect to update and surge the rightmost bars
  useEffect(() => {
    if (!isLiveStreaming) return;
    const interval = setInterval(() => {
      setBarData(prev => {
        const last = prev[prev.length - 1];
        // Organic fluctuation with an upward surge bias matching the reference chart
        const delta = Math.floor((Math.random() - 0.35) * 12);
        const nextVal = Math.max(180, Math.min(340, last + delta));
        const newArr = [...prev.slice(1), nextVal];
        return newArr;
      });
    }, 1200);
    return () => clearInterval(interval);
  }, [isLiveStreaming]);

  // Dimensions of SVG coordinate space
  const svgWidth = 720;
  const svgHeight = 360;
  const margin = { top: 40, right: 70, bottom: 45, left: 30 };
  const chartW = svgWidth - margin.left - margin.right;
  const chartH = svgHeight - margin.top - margin.bottom;

  const barCount = barData.length;
  const barWidth = (chartW / barCount) * 0.68;
  const barGap = (chartW / barCount) * 0.32;
  const maxVal = Math.max(...barData, 320) * 1.1;

  // Compute coordinates for bars and lines
  const points = barData.map((val, idx) => {
    const x = margin.left + idx * (barWidth + barGap) + barWidth / 2;
    const y = margin.top + chartH - (val / maxVal) * chartH;
    return { x, y, val, idx };
  });

  // Secondary smoother baseline curve
  const secondaryPoints = barData.map((val, idx) => {
    const smoothedVal = val * (0.75 + Math.sin(idx * 0.4) * 0.12);
    const x = margin.left + idx * (barWidth + barGap) + barWidth / 2;
    const y = margin.top + chartH - (smoothedVal / maxVal) * chartH;
    return { x, y };
  });

  // Build SVG path strings
  const primaryLinePath = points.reduce((acc, p, i) => {
    return i === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`;
  }, "");

  const secondaryLinePath = secondaryPoints.reduce((acc, p, i) => {
    return i === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`;
  }, "");

  // Area under primary line for gradient fill
  const areaPath = `${primaryLinePath} L ${points[points.length - 1].x} ${margin.top + chartH} L ${points[0].x} ${margin.top + chartH} Z`;

  // Highest/Peak point on the far right
  const peakPoint = points[points.length - 1];
  const prevPeakPoint = points[points.length - 3] || points[points.length - 2];
  
  // Calculate slope angle for arrow
  const dx = peakPoint.x - prevPeakPoint.x;
  const dy = peakPoint.y - prevPeakPoint.y;
  const angleRad = Math.atan2(dy, dx);
  const angleDeg = (angleRad * 180) / Math.PI;

  return (
    <div className="relative rounded-2xl overflow-hidden bg-[#070d19] border border-[#1e3a5f]/60 shadow-2xl p-4 sm:p-6 text-white font-sans select-none">
      {/* Top Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 z-10 relative">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-blue-500/10 border border-blue-400/30 text-cyan-400 shadow-lg shadow-cyan-500/20">
            <TrendingUp className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base sm:text-lg font-bold tracking-tight text-white flex items-center gap-2 font-mono">
                <span>Real-Time Lead Velocity & Surge Index</span>
                <span className="flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                  LIVE STREAMING
                </span>
              </h3>
            </div>
            <p className="text-xs text-blue-200/60 font-mono mt-0.5">
              Multi-source intent surge detection (Google Top 5, Apollo, ZoomInfo, Diamond Phone)
            </p>
          </div>
        </div>

        {/* Live Metrics & Timeframe Switcher */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex flex-col text-right font-mono">
            <span className="text-[10px] text-blue-300/60 uppercase">Stream Velocity</span>
            <span className="text-sm font-bold text-cyan-300">
              +{velocityPerMin.toLocaleString()} leads/min
            </span>
          </div>

          <div className="flex items-center gap-1 bg-[#0b172a] border border-[#1e3a5f] p-1 rounded-xl text-xs font-mono">
            {(["1H", "24H", "7D", "30D"] as const).map(tf => (
              <button
                key={tf}
                onClick={() => setTimeframe(tf)}
                className={`px-2.5 py-1 rounded-lg font-bold transition ${
                  timeframe === tf
                    ? "bg-cyan-500 text-zinc-950 shadow-sm shadow-cyan-500/40"
                    : "text-blue-300/70 hover:text-white"
                }`}
              >
                {tf}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Holographic Chart Stage */}
      <div className="relative w-full overflow-hidden flex items-center justify-center">
        {/* Ambient neon radial glows */}
        <div className="absolute top-1/4 right-1/4 w-[350px] h-[220px] bg-cyan-500/15 blur-[90px] pointer-events-none rounded-full" />
        <div className="absolute bottom-1/4 left-1/3 w-[300px] h-[180px] bg-blue-600/10 blur-[80px] pointer-events-none rounded-full" />

        <svg 
          viewBox={`0 0 ${svgWidth} ${svgHeight}`} 
          className="w-full h-auto max-h-[380px] overflow-visible drop-shadow-[0_0_25px_rgba(56,189,248,0.15)]"
        >
          <defs>
            {/* Neon Glow Filters */}
            <filter id="neon-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur1" />
              <feGaussianBlur in="SourceGraphic" stdDeviation="9" result="blur2" />
              <feMerge>
                <feMergeNode in="blur2" />
                <feMergeNode in="blur1" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <filter id="arrow-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Vertical Bar Neon Gradient */}
            <linearGradient id="neonBarGrad" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#0284c7" stopOpacity="0.25" />
              <stop offset="60%" stopColor="#0ea5e9" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="1" />
            </linearGradient>

            {/* Bar Top Cap Highlight */}
            <linearGradient id="barTopHighlight" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#7dd3fc" />
              <stop offset="50%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>

            {/* Area Fill Gradient under Curve */}
            <linearGradient id="curveAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.30" />
              <stop offset="70%" stopColor="#0284c7" stopOpacity="0.05" />
              <stop offset="100%" stopColor="#0284c7" stopOpacity="0.0" />
            </linearGradient>

            {/* Wireframe Grid Stroke */}
            <linearGradient id="gridGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#1e3a5f" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.7" />
            </linearGradient>
          </defs>

          {/* 3D Wireframe Perspective Box (Right/Back Wall) */}
          <g className="wireframe-3d-box" opacity="0.85">
            {/* Outer Perspective Boundary */}
            <rect 
              x={margin.left} 
              y={margin.top} 
              width={chartW} 
              height={chartH} 
              fill="none" 
              stroke="#1e3a5f" 
              strokeWidth="1.2" 
              strokeDasharray="4 4"
            />

            {/* Right isometric graduation frame matching reference image */}
            <path
              d={`
                M ${margin.left + chartW} ${margin.top}
                L ${margin.left + chartW + 35} ${margin.top - 15}
                L ${margin.left + chartW + 35} ${margin.top + chartH - 15}
                L ${margin.left + chartW} ${margin.top + chartH}
                Z
              `}
              fill="#0b172a"
              fillOpacity="0.5"
              stroke="#0284c7"
              strokeWidth="1.2"
            />

            {/* Right wall depth graduation lines */}
            {[0.2, 0.4, 0.6, 0.8].map((ratio, idx) => {
              const yBase = margin.top + chartH * ratio;
              return (
                <line
                  key={idx}
                  x1={margin.left + chartW}
                  y1={yBase}
                  x2={margin.left + chartW + 35}
                  y2={yBase - 15}
                  stroke="#38bdf8"
                  strokeWidth="0.8"
                  strokeOpacity="0.6"
                />
              );
            })}

            {/* Right Ticks Labels */}
            {[0.2, 0.4, 0.6, 0.8].map((ratio, idx) => {
              const yBase = margin.top + chartH * ratio;
              const val = Math.round((1 - ratio) * maxVal);
              return (
                <text
                  key={`t-${idx}`}
                  x={margin.left + chartW + 40}
                  y={yBase - 12}
                  fill="#7dd3fc"
                  fontSize="9"
                  fontFamily="monospace"
                  textAnchor="start"
                  opacity="0.8"
                >
                  {val}k
                </text>
              );
            })}

            {/* Horizontal Grid Lines */}
            {[0.2, 0.4, 0.6, 0.8].map((ratio, idx) => {
              const y = margin.top + chartH * ratio;
              return (
                <line
                  key={idx}
                  x1={margin.left}
                  y1={y}
                  x2={margin.left + chartW}
                  y2={y}
                  stroke="#122543"
                  strokeWidth="1"
                />
              );
            })}

            {/* Bottom Graduation Marks */}
            {[0.1, 0.3, 0.5, 0.7, 0.9].map((ratio, idx) => {
              const x = margin.left + chartW * ratio;
              return (
                <line
                  key={idx}
                  x1={x}
                  y1={margin.top + chartH}
                  x2={x}
                  y2={margin.top + chartH + 5}
                  stroke="#38bdf8"
                  strokeWidth="1"
                  strokeOpacity="0.7"
                />
              );
            })}
          </g>

          {/* Area Fill Under Curve */}
          <path d={areaPath} fill="url(#curveAreaGrad)" />

          {/* Vertical Neon Histogram Bars */}
          <g className="neon-bars">
            {points.map((p, idx) => {
              const bH = margin.top + chartH - p.y;
              return (
                <g key={idx} className="transition-all duration-300">
                  {/* Vertical bar body */}
                  <rect
                    x={p.x - barWidth / 2}
                    y={p.y}
                    width={barWidth}
                    height={bH}
                    fill="url(#neonBarGrad)"
                    rx="1.5"
                    className="hover:opacity-100 opacity-90 transition-opacity"
                    onMouseEnter={() => setHoveredPoint({ x: p.x, y: p.y, val: p.val, label: `Stream Point #${idx + 1}` })}
                    onMouseLeave={() => setHoveredPoint(null)}
                  />

                  {/* Bright glowing top cap of each bar */}
                  <rect
                    x={p.x - barWidth / 2}
                    y={p.y - 1}
                    width={barWidth}
                    height={2.2}
                    fill="url(#barTopHighlight)"
                    rx="1"
                  />
                </g>
              );
            })}
          </g>

          {/* Secondary Ambient Trend Curve */}
          <path
            d={secondaryLinePath}
            fill="none"
            stroke="#0284c7"
            strokeWidth="1.8"
            strokeOpacity="0.65"
            strokeDasharray="4 2"
          />

          {/* Primary High-Voltage Electric Cyan Surge Line */}
          <path
            d={primaryLinePath}
            fill="none"
            stroke="#38bdf8"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#neon-glow)"
          />

          {/* Core White Highlight on the Electric Line */}
          <path
            d={primaryLinePath}
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.95"
          />

          {/* Glowing Arrow at the Peak (Top Right) Matching Image */}
          <g 
            transform={`translate(${peakPoint.x}, ${peakPoint.y})`}
            filter="url(#arrow-glow)"
          >
            {/* Pulsing halo rings around the peak */}
            <circle r="14" fill="#38bdf8" fillOpacity="0.25" className="animate-ping" />
            <circle r="8" fill="#38bdf8" fillOpacity="0.5" />
            <circle r="4" fill="#ffffff" />

            {/* The Bold Glowing Ascending Arrow (Pointing 45° Up & Right) */}
            <path
              d="M -2, 6 L 14, -10 L 5, -12 L 18, -14 L 16, -1 L 10, -5 L -2, 6 Z"
              fill="#ffffff"
              stroke="#38bdf8"
              strokeWidth="2"
              className="drop-shadow-[0_0_12px_#38bdf8]"
            />
          </g>

          {/* Hover Tooltip Overlay */}
          {hoveredPoint && (
            <g transform={`translate(${hoveredPoint.x}, ${hoveredPoint.y - 30})`}>
              <rect
                x="-45"
                y="-18"
                width="90"
                height="24"
                rx="6"
                fill="#0f172a"
                stroke="#38bdf8"
                strokeWidth="1"
              />
              <text
                x="0"
                y="-2"
                fill="#ffffff"
                fontSize="10"
                fontFamily="monospace"
                fontWeight="bold"
                textAnchor="middle"
              >
                {hoveredPoint.val} Intent
              </text>
            </g>
          )}

          {/* Bottom X-Axis Time Ticks */}
          <g className="x-axis-labels" opacity="0.6">
            <text x={margin.left} y={margin.top + chartH + 20} fill="#7dd3fc" fontSize="9" fontFamily="monospace">
              T - 60m
            </text>
            <text x={margin.left + chartW * 0.25} y={margin.top + chartH + 20} fill="#7dd3fc" fontSize="9" fontFamily="monospace">
              T - 45m
            </text>
            <text x={margin.left + chartW * 0.50} y={margin.top + chartH + 20} fill="#7dd3fc" fontSize="9" fontFamily="monospace">
              T - 30m
            </text>
            <text x={margin.left + chartW * 0.75} y={margin.top + chartH + 20} fill="#7dd3fc" fontSize="9" fontFamily="monospace">
              T - 15m
            </text>
            <text x={margin.left + chartW} y={margin.top + chartH + 20} fill="#38bdf8" fontSize="10" fontFamily="monospace" fontWeight="bold">
              NOW (PEAK SURGE)
            </text>
          </g>
        </svg>
      </div>

      {/* Bottom Quantitative Telemetry Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4 pt-4 border-t border-[#1e3a5f]/80 text-xs font-mono">
        <div className="p-2.5 rounded-xl bg-[#0b172a] border border-[#1e3a5f]/60">
          <div className="text-[10px] text-blue-300/60 uppercase">Peak Intent Score</div>
          <div className="text-base font-bold text-cyan-400 mt-0.5">98.4 / 100</div>
          <div className="text-[10px] text-emerald-400">Surge Threshold Exceeded</div>
        </div>

        <div className="p-2.5 rounded-xl bg-[#0b172a] border border-[#1e3a5f]/60">
          <div className="text-[10px] text-blue-300/60 uppercase">Discovery Acceleration</div>
          <div className="text-base font-bold text-cyan-300 mt-0.5">+342% vs Avg</div>
          <div className="text-[10px] text-blue-300/60">Exponential trajectory</div>
        </div>

        <div className="p-2.5 rounded-xl bg-[#0b172a] border border-[#1e3a5f]/60">
          <div className="text-[10px] text-blue-300/60 uppercase">Verified Mail (MX/DKIM)</div>
          <div className="text-base font-bold text-emerald-400 mt-0.5">99.4% Deliverable</div>
          <div className="text-[10px] text-zinc-400">Zero bounce guarantee</div>
        </div>

        <div className="p-2.5 rounded-xl bg-[#0b172a] border border-[#1e3a5f]/60">
          <div className="text-[10px] text-blue-300/60 uppercase">Diamond Direct Phone</div>
          <div className="text-base font-bold text-purple-400 mt-0.5">91.8% Valid Dial</div>
          <div className="text-[10px] text-zinc-400">Cognism Diamond Data®</div>
        </div>
      </div>
    </div>
  );
}
