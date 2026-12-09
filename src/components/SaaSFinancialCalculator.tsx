// src/components/SaaSFinancialCalculator.tsx
// Interactive ROI & SaaS Financial Projection Calculator for the Commercialization Hub
// Models 2026 revenue, subscription yields, customer lifetime value (LTV), CAC, churn, Rule of 40, and exit valuation.

import React, { useState, useMemo } from "react";
import { motion } from "motion/react";
import { 
  Calculator, 
  TrendingUp, 
  DollarSign, 
  Users, 
  ShieldCheck, 
  Download, 
  RefreshCw, 
  CheckCircle2, 
  Sliders, 
  PieChart, 
  ArrowUpRight, 
  Sparkles,
  Info,
  Layers,
  Copy,
  Check
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/Card";
import { Button } from "./ui/Button";
import { Badge } from "./ui/Badge";
import { OFFICIAL_CONTACT_EMAIL, OFFICIAL_COPYRIGHT } from "../data/authSecurityData";

interface SaaSFinancialCalculatorProps {
  theme?: "light" | "dark";
}

export default function SaaSFinancialCalculator({ theme = "dark" }: SaaSFinancialCalculatorProps) {
  // Input Model Parameters (2026 SaaS Projections)
  const [enterpriseSeats, setEnterpriseSeats] = useState<number>(45);
  const [avgSeatPriceMonthly, setAvgSeatPriceMonthly] = useState<number>(499); // $499/mo per enterprise seat
  const [bioscienceAddonLicenses, setBioscienceAddonLicenses] = useState<number>(24);
  const [bioscienceAddonPriceMonthly, setBioscienceAddonPriceMonthly] = useState<number>(850); // $850/mo for 3D/MD lab
  const [monthlyChurnRatePct, setMonthlyChurnRatePct] = useState<number>(1.2); // 1.2% monthly churn
  const [cacPerCustomer, setCacPerCustomer] = useState<number>(1450); // Customer Acquisition Cost
  const [grossMarginPct, setGrossMarginPct] = useState<number>(89); // 89% cloud gross margin
  const [ebitdaMarginPct, setEbitdaMarginPct] = useState<number>(32); // 32% EBITDA margin
  const [valuationExitMultiple, setValuationExitMultiple] = useState<number>(6.5); // 6.5x ARR exit multiple

  const [copiedSummary, setCopiedSummary] = useState(false);

  // Financial Calculations
  const calculations = useMemo(() => {
    const mrrEnterprise = enterpriseSeats * avgSeatPriceMonthly;
    const mrrBioscience = bioscienceAddonLicenses * bioscienceAddonPriceMonthly;
    const totalMRR = mrrEnterprise + mrrBioscience;
    const totalARR = totalMRR * 12;

    const annualChurnDecimal = monthlyChurnRatePct / 100;
    const averageCustomerLifetimeMonths = annualChurnDecimal > 0 ? 1 / (annualChurnDecimal) : 60;
    const avgRevenuePerUserMonthly = (enterpriseSeats + bioscienceAddonLicenses) > 0 
      ? totalMRR / (enterpriseSeats + bioscienceAddonLicenses) 
      : 500;

    // Customer Lifetime Value (LTV) = (ARPU * Gross Margin) / Churn Rate
    const ltvPerCustomer = annualChurnDecimal > 0 
      ? (avgRevenuePerUserMonthly * (grossMarginPct / 100)) / (annualChurnDecimal) 
      : avgRevenuePerUserMonthly * 60;

    // LTV:CAC Ratio
    const ltvCacRatio = cacPerCustomer > 0 ? ltvPerCustomer / cacPerCustomer : 0;

    // Rule of 40 = Growth Rate (%) + EBITDA Margin (%)
    // Assuming 45% annual ARR growth rate for sovereign deeptech
    const assumedAnnualGrowthRate = 54; 
    const ruleOf40Score = assumedAnnualGrowthRate + ebitdaMarginPct;

    // Implied Enterprise Valuation = ARR * Exit Multiple
    const enterpriseValuation = totalARR * valuationExitMultiple;

    // 24-Month Projected Revenue Curve
    const months = Array.from({ length: 24 }, (_, i) => {
      const monthNum = i + 1;
      const growthFactor = Math.pow(1 + 0.035, i); // 3.5% monthly compound growth
      const mrr = Math.round(totalMRR * growthFactor);
      const arr = mrr * 12;
      return {
        month: `Mo ${monthNum}`,
        mrr,
        arr,
        valuation: Math.round(arr * valuationExitMultiple)
      };
    });

    return {
      totalMRR,
      totalARR,
      ltvPerCustomer: Math.round(ltvPerCustomer),
      ltvCacRatio: Number(ltvCacRatio.toFixed(1)),
      ruleOf40Score,
      enterpriseValuation: Math.round(enterpriseValuation),
      averageCustomerLifetimeMonths: Math.round(averageCustomerLifetimeMonths),
      months
    };
  }, [
    enterpriseSeats, 
    avgSeatPriceMonthly, 
    bioscienceAddonLicenses, 
    bioscienceAddonPriceMonthly, 
    monthlyChurnRatePct, 
    cacPerCustomer, 
    grossMarginPct, 
    ebitdaMarginPct, 
    valuationExitMultiple
  ]);

  const handleCopyReport = () => {
    const reportText = `ELITZE SENTINEL 2026 SaaS FINANCIAL PROJECTION MODEL
==================================================
- Total ARR: $${calculations.totalARR.toLocaleString()} ($${calculations.totalMRR.toLocaleString()}/mo)
- Customer Lifetime Value (LTV): $${calculations.ltvPerCustomer.toLocaleString()}
- LTV : CAC Ratio: ${calculations.ltvCacRatio}x
- Rule of 40 Score: ${calculations.ruleOf40Score}%
- Implied Exit Valuation (${valuationExitMultiple}x ARR): $${calculations.enterpriseValuation.toLocaleString()}
- Gross Margin: ${grossMarginPct}% | Churn: ${monthlyChurnRatePct}% monthly

Generated via ELITZE SENTINEL FRONTIER OOS Commercialization Hub.
Contact: ${OFFICIAL_CONTACT_EMAIL}`;

    navigator.clipboard.writeText(reportText);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2000);
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-zinc-950 border border-zinc-800 text-white relative overflow-hidden shadow-xl">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-mono font-bold">
              <Calculator className="w-3.5 h-3.5 text-amber-400" />
              <span>Interactive ROI & SaaS Financial Projection Calculator 2026</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black font-mono tracking-tight text-white">
              Model 2026 Revenue Yields, LTV, CAC & Exit Valuation
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-sans">
              Tune enterprise seat adoption, bioscience laboratory license yields, churn thresholds, and exit multiples in real time. Automatically calculates ARR, LTV:CAC unit economics, Rule of 40 score, and projected enterprise buyout valuation.
            </p>
          </div>

          {/* Key Output Metric Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full lg:w-auto font-mono text-xs">
            <div className="p-3.5 rounded-2xl bg-zinc-900 border border-zinc-800">
              <span className="text-[10px] text-zinc-400 block uppercase">Projected ARR</span>
              <span className="text-lg font-bold text-emerald-400 mt-0.5 block">
                ${calculations.totalARR.toLocaleString()}
              </span>
              <span className="text-[9px] text-zinc-500 block">
                ${calculations.totalMRR.toLocaleString()}/mo MRR
              </span>
            </div>

            <div className="p-3.5 rounded-2xl bg-zinc-900 border border-zinc-800">
              <span className="text-[10px] text-zinc-400 block uppercase">Implied Valuation</span>
              <span className="text-lg font-bold text-cyan-400 mt-0.5 block">
                ${calculations.enterpriseValuation.toLocaleString()}
              </span>
              <span className="text-[9px] text-zinc-500 block">at {valuationExitMultiple}x ARR Multiple</span>
            </div>

            <div className="col-span-2 sm:col-span-1 p-3.5 rounded-2xl bg-zinc-900 border border-zinc-800">
              <span className="text-[10px] text-zinc-400 block uppercase">LTV : CAC Ratio</span>
              <span className={`text-lg font-bold mt-0.5 block ${calculations.ltvCacRatio >= 3 ? "text-emerald-400" : "text-amber-400"}`}>
                {calculations.ltvCacRatio}x
              </span>
              <span className="text-[9px] text-zinc-500 block">
                {calculations.ltvCacRatio >= 3 ? "Healthy (>3.0x)" : "Needs Optimization"}
              </span>
            </div>
          </div>
        </div>

        {/* Action Header Bar */}
        <div className="mt-6 pt-5 border-t border-zinc-800 flex items-center justify-between gap-4 font-mono text-xs">
          <div className="flex items-center gap-2 text-zinc-400 text-xs">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>SaaS Metrics aligned with Bessemer Venture Partners & SaaS Capital 2026 Benchmarks</span>
          </div>

          <Button
            onClick={handleCopyReport}
            className="h-9 px-4 bg-amber-600 hover:bg-amber-500 text-white font-mono text-xs shadow-lg flex items-center gap-2"
          >
            {copiedSummary ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedSummary ? "Copied Projections!" : "Copy Financial Summary"}</span>
          </Button>
        </div>
      </div>

      {/* Main Calculator Grid: Controls & Outputs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 font-sans">
        {/* Left Column: Interactive Sliders & Inputs (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="p-6 rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 space-y-6 shadow-sm">
            <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-4">
              <div className="flex items-center gap-2">
                <Sliders className="w-5 h-5 text-amber-500" />
                <h3 className="text-base font-bold font-mono text-zinc-900 dark:text-zinc-100">
                  Subscription Yield & Unit Economics Sliders
                </h3>
              </div>
              <span className="text-xs font-mono text-zinc-400">2026 Model Parameters</span>
            </div>

            <div className="space-y-5 font-mono text-xs">
              {/* 1. Enterprise Seats */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-zinc-700 dark:text-zinc-300 font-bold">Active Enterprise Seats (Sovereign OS)</span>
                  <span className="text-blue-600 dark:text-blue-400 font-extrabold text-sm">{enterpriseSeats} Seats</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="250"
                  step="5"
                  value={enterpriseSeats}
                  onChange={(e) => setEnterpriseSeats(parseInt(e.target.value))}
                  className="w-full accent-blue-600 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-zinc-400">
                  <span>5 Seats (Early Pilot)</span>
                  <span>100 Seats (Mid-Market)</span>
                  <span>250 Seats (Enterprise)</span>
                </div>
              </div>

              {/* 2. Seat Monthly Price */}
              <div className="space-y-2 pt-2 border-t border-zinc-100 dark:border-zinc-900">
                <div className="flex justify-between items-center">
                  <span className="text-zinc-700 dark:text-zinc-300 font-bold">Average Enterprise Seat Yield (Monthly)</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-extrabold text-sm">${avgSeatPriceMonthly} / mo</span>
                </div>
                <input
                  type="range"
                  min="199"
                  max="1499"
                  step="50"
                  value={avgSeatPriceMonthly}
                  onChange={(e) => setAvgSeatPriceMonthly(parseInt(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-zinc-400">
                  <span>$199 / mo</span>
                  <span>$750 / mo</span>
                  <span>$1,499 / mo</span>
                </div>
              </div>

              {/* 3. Bioscience Add-on Licenses */}
              <div className="space-y-2 pt-2 border-t border-zinc-100 dark:border-zinc-900">
                <div className="flex justify-between items-center">
                  <span className="text-zinc-700 dark:text-zinc-300 font-bold">Bioscience Lab Add-on Licenses (3D/MD/Genomics)</span>
                  <span className="text-purple-600 dark:text-purple-400 font-extrabold text-sm">{bioscienceAddonLicenses} Labs</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="2"
                  value={bioscienceAddonLicenses}
                  onChange={(e) => setBioscienceAddonLicenses(parseInt(e.target.value))}
                  className="w-full accent-purple-500 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-zinc-400">
                  <span>0 Labs</span>
                  <span>50 Labs</span>
                  <span>100 Labs</span>
                </div>
              </div>

              {/* 4. Bioscience Monthly Price */}
              <div className="space-y-2 pt-2 border-t border-zinc-100 dark:border-zinc-900">
                <div className="flex justify-between items-center">
                  <span className="text-zinc-700 dark:text-zinc-300 font-bold">Bioscience Add-on Yield (Monthly)</span>
                  <span className="text-purple-600 dark:text-purple-400 font-extrabold text-sm">${bioscienceAddonPriceMonthly} / mo</span>
                </div>
                <input
                  type="range"
                  min="350"
                  max="2500"
                  step="50"
                  value={bioscienceAddonPriceMonthly}
                  onChange={(e) => setBioscienceAddonPriceMonthly(parseInt(e.target.value))}
                  className="w-full accent-purple-500 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-zinc-400">
                  <span>$350 / mo</span>
                  <span>$1,250 / mo</span>
                  <span>$2,500 / mo</span>
                </div>
              </div>

              {/* 5. Churn Rate */}
              <div className="space-y-2 pt-2 border-t border-zinc-100 dark:border-zinc-900">
                <div className="flex justify-between items-center">
                  <span className="text-zinc-700 dark:text-zinc-300 font-bold">Monthly Customer Churn Rate</span>
                  <span className="text-rose-600 dark:text-rose-400 font-extrabold text-sm">{monthlyChurnRatePct}% / mo</span>
                </div>
                <input
                  type="range"
                  min="0.2"
                  max="5.0"
                  step="0.2"
                  value={monthlyChurnRatePct}
                  onChange={(e) => setMonthlyChurnRatePct(parseFloat(e.target.value))}
                  className="w-full accent-rose-500 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-zinc-400">
                  <span>0.2% (Elite Retention)</span>
                  <span>2.0% (Average B2B)</span>
                  <span>5.0% (High Churn)</span>
                </div>
              </div>

              {/* 6. Customer Acquisition Cost (CAC) */}
              <div className="space-y-2 pt-2 border-t border-zinc-100 dark:border-zinc-900">
                <div className="flex justify-between items-center">
                  <span className="text-zinc-700 dark:text-zinc-300 font-bold">Customer Acquisition Cost (CAC)</span>
                  <span className="text-amber-600 dark:text-amber-400 font-extrabold text-sm">${cacPerCustomer.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min="250"
                  max="5000"
                  step="250"
                  value={cacPerCustomer}
                  onChange={(e) => setCacPerCustomer(parseInt(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-zinc-400">
                  <span>$250 (PLG Growth)</span>
                  <span>$2,500 (Enterprise Sales)</span>
                  <span>$5,000 (Defense/Gov)</span>
                </div>
              </div>

              {/* 7. Exit Multiple */}
              <div className="space-y-2 pt-2 border-t border-zinc-100 dark:border-zinc-900">
                <div className="flex justify-between items-center">
                  <span className="text-zinc-700 dark:text-zinc-300 font-bold">Target Exit / Buyout ARR Multiple</span>
                  <span className="text-cyan-600 dark:text-cyan-400 font-extrabold text-sm">{valuationExitMultiple}x ARR</span>
                </div>
                <input
                  type="range"
                  min="3.0"
                  max="12.0"
                  step="0.5"
                  value={valuationExitMultiple}
                  onChange={(e) => setValuationExitMultiple(parseFloat(e.target.value))}
                  className="w-full accent-cyan-500 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-zinc-400">
                  <span>3.0x (Conservative)</span>
                  <span>6.5x (Median Tech)</span>
                  <span>12.0x (Strategic AI Premium)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Deep SaaS Unit Economics & Exit Valuation Outputs (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Unit Economics Breakdown Card */}
          <div className="p-6 rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 space-y-6 shadow-sm">
            <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-4">
              <div className="flex items-center gap-2">
                <PieChart className="w-5 h-5 text-emerald-500" />
                <h3 className="text-base font-bold font-mono text-zinc-900 dark:text-zinc-100">
                  SaaS Unit Economics & LTV Analysis
                </h3>
              </div>
              <Badge variant="success" className="font-mono text-[10px]">Model Live</Badge>
            </div>

            <div className="space-y-4 font-mono text-xs">
              <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
                <div>
                  <span className="text-zinc-400 text-[10px] uppercase block">Annual Recurring Revenue (ARR)</span>
                  <span className="text-base font-bold text-zinc-900 dark:text-zinc-100">
                    ${calculations.totalARR.toLocaleString()}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-zinc-400 text-[10px] uppercase block">Monthly Recurring (MRR)</span>
                  <span className="text-base font-bold text-emerald-600 dark:text-emerald-400">
                    ${calculations.totalMRR.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
                <div>
                  <span className="text-zinc-400 text-[10px] uppercase block">Customer Lifetime Value (LTV)</span>
                  <span className="text-base font-bold text-cyan-600 dark:text-cyan-400">
                    ${calculations.ltvPerCustomer.toLocaleString()}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-zinc-400 text-[10px] uppercase block">Average Retention</span>
                  <span className="text-base font-bold text-zinc-900 dark:text-zinc-100">
                    {calculations.averageCustomerLifetimeMonths} Months
                  </span>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
                <div>
                  <span className="text-zinc-400 text-[10px] uppercase block">LTV : CAC Health Ratio</span>
                  <span className={`text-base font-bold ${calculations.ltvCacRatio >= 3 ? "text-emerald-600 dark:text-emerald-400" : "text-amber-500"}`}>
                    {calculations.ltvCacRatio}x Multiple
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-zinc-400 text-[10px] uppercase block">Acquisition Cost</span>
                  <span className="text-base font-bold text-zinc-900 dark:text-zinc-100">
                    ${cacPerCustomer.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
                <div>
                  <span className="text-zinc-400 text-[10px] uppercase block">Rule of 40 Score</span>
                  <span className="text-base font-bold text-purple-600 dark:text-purple-400">
                    {calculations.ruleOf40Score}% (Growth + EBITDA)
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-zinc-400 text-[10px] uppercase block">Gross Margin</span>
                  <span className="text-base font-bold text-zinc-900 dark:text-zinc-100">
                    {grossMarginPct}% Cloud
                  </span>
                </div>
              </div>
            </div>

            {/* Implied Exit Valuation Summary Box */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-blue-900/40 via-indigo-900/30 to-zinc-900 border border-blue-500/30 text-white space-y-3 font-mono">
              <div className="flex items-center justify-between">
                <span className="text-xs text-blue-300 font-bold uppercase tracking-wider">
                  Implied Buyout Valuation ({valuationExitMultiple}x ARR)
                </span>
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              </div>
              <div className="text-3xl font-black text-cyan-400">
                ${calculations.enterpriseValuation.toLocaleString()}
              </div>
              <p className="text-[11px] text-zinc-300 font-sans leading-relaxed">
                Based on projected ARR of ${calculations.totalARR.toLocaleString()} and a {valuationExitMultiple}x exit multiple, this software asset positions for a tier-1 M&A valuation exceeding ${(calculations.enterpriseValuation / 1000000).toFixed(2)}M.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
