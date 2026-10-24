import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Camera,
  Scan,
  ScanLine,
  Sparkles,
  Check,
  CheckCircle2,
  ArrowRight,
  ArrowRightLeft,
  Users,
  Receipt,
  Zap,
  RefreshCw,
  Sliders,
  ShieldCheck,
  Smartphone,
  CreditCard,
  CheckCheck
} from 'lucide-react';

export default function HowItWorksInteractive() {
  // Step 1: Capture State
  const [isScanning, setIsScanning] = useState(false);
  const [scanStep, setScanStep] = useState(3); // 3 items scanned

  // Step 2: Split State
  const [assigned, setAssigned] = useState(['C', 'K']); // Default: Chinthani & Kayoothini
  const pizzaPrice = 1800;
  const perPersonPizza = assigned.length > 0 ? Math.round(pizzaPrice / assigned.length) : 0;

  // Step 3: Settle State
  const [isOptimized, setIsOptimized] = useState(true);
  const [settledStep, setSettledStep] = useState(false);

  // Active step highlighter
  const [activeTab, setActiveTab] = useState(null);

  // Trigger scan animation
  const handleTriggerScan = () => {
    setIsScanning(true);
    setScanStep(0);
    setTimeout(() => setScanStep(1), 500);
    setTimeout(() => setScanStep(2), 1100);
    setTimeout(() => {
      setScanStep(3);
      setIsScanning(false);
    }, 1800);
  };

  // Toggle member assignment for pizza
  const toggleMember = (code) => {
    if (assigned.includes(code)) {
      if (assigned.length > 1) {
        setAssigned(assigned.filter((c) => c !== code));
      }
    } else {
      setAssigned([...assigned, code]);
    }
  };

  return (
    <div className="space-y-10 select-none">
      {/* Header with Live Interactive Pill */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-bold">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-600"></span>
            </span>
            <span>HOW IT WORKS · INTERACTIVE DEMO</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Three steps. Zero guesswork.
          </h2>
          <p className="text-sm text-slate-500 max-w-xl">
            Interact with any card below to see live scanning, item assigning, and debt minimization in action.
          </p>
        </div>

        {/* Progress Connector Indicator */}
        <div className="hidden lg:flex items-center gap-2 bg-slate-50 border border-slate-200/80 p-1.5 rounded-2xl shadow-2xs self-start md:self-auto">
          <button
            onClick={() => setActiveTab(activeTab === 1 ? null : 1)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 1
                ? 'bg-indigo-600 text-white shadow-2xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white'
            }`}
          >
            <span>01 Capture</span>
          </button>
          <ArrowRight className="w-3 h-3 text-slate-300" />
          <button
            onClick={() => setActiveTab(activeTab === 2 ? null : 2)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 2
                ? 'bg-indigo-600 text-white shadow-2xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white'
            }`}
          >
            <span>02 Split</span>
          </button>
          <ArrowRight className="w-3 h-3 text-slate-300" />
          <button
            onClick={() => setActiveTab(activeTab === 3 ? null : 3)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 3
                ? 'bg-indigo-600 text-white shadow-2xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white'
            }`}
          >
            <span>03 Settle</span>
          </button>
        </div>
      </div>

      {/* 3 Step Interactive Animated Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* ========================================================
            STEP 01 — CAPTURE IT (Interactive OCR Scanner Demo)
            ======================================================== */}
        <div
          onMouseEnter={() => setActiveTab(1)}
          className={`p-6 rounded-3xl bg-white border transition-all duration-300 flex flex-col justify-between space-y-5 relative overflow-hidden group hover:-translate-y-1.5 ${
            activeTab === 1
              ? 'border-indigo-500 shadow-xl ring-2 ring-indigo-500/10'
              : 'border-slate-200/90 shadow-2xs hover:shadow-lg hover:border-indigo-300'
          }`}
        >
          {/* Subtle background glow */}
          <div className="absolute -top-12 -right-12 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none group-hover:bg-indigo-500/20 transition-all" />

          {/* Top Row: Number & Icon */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-700 font-black text-xs flex items-center justify-center">
                01
              </span>
              <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
                Step 1
              </span>
            </div>
            <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-2xs group-hover:scale-110 transition-transform">
              <Camera className="w-4 h-4" />
            </div>
          </div>

          {/* Headline & Description */}
          <div className="space-y-1.5 text-left">
            <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
              Capture it
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed font-normal">
              Snap a photo of the paper receipt or upload an invoice. AI detects items in under a second.
            </p>
          </div>

          {/* Interactive Micro Visual: Animated Receipt Scanner */}
          <div className="p-3.5 rounded-2xl bg-slate-50/90 border border-slate-200/80 space-y-3 relative overflow-hidden">
            {/* Animated Laser Scanning Line */}
            {isScanning && (
              <div className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-indigo-500 to-transparent shadow-[0_0_8px_#6366f1] animate-laser-scan z-20 pointer-events-none" />
            )}

            {/* Receipt Header */}
            <div className="flex items-center justify-between pb-2 border-b border-slate-200/60 text-xs">
              <div className="flex items-center gap-1.5 font-bold text-slate-800">
                <Receipt className="w-3.5 h-3.5 text-indigo-600" />
                <span className="text-[11px]">Passara Café · Ella</span>
              </div>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full transition-all ${
                isScanning
                  ? 'bg-amber-100 text-amber-700 animate-pulse'
                  : 'bg-emerald-100 text-emerald-800'
              }`}>
                {isScanning ? '⚡ Scanning...' : '✓ 99.4% OCR'}
              </span>
            </div>

            {/* Receipt Scanned Lines with progressive reveal */}
            <div className="space-y-2 text-xs">
              <div className={`flex justify-between items-center transition-all duration-300 ${
                scanStep >= 1 ? 'opacity-100 translate-x-0' : 'opacity-30 -translate-x-1'
              }`}>
                <span className="text-slate-600 font-medium">Wood-fired Pizza</span>
                <span className="font-bold text-slate-900">LKR 1,800</span>
              </div>
              <div className={`flex justify-between items-center transition-all duration-300 ${
                scanStep >= 2 ? 'opacity-100 translate-x-0' : 'opacity-30 -translate-x-1'
              }`}>
                <span className="text-slate-600 font-medium">Lion Beer & Softs</span>
                <span className="font-bold text-slate-900">LKR 1,200</span>
              </div>
              <div className={`flex justify-between items-center transition-all duration-300 ${
                scanStep >= 3 ? 'opacity-100 translate-x-0' : 'opacity-30 -translate-x-1'
              }`}>
                <span className="text-slate-600 font-medium">Pasta Carbonara</span>
                <span className="font-bold text-slate-900">LKR 2,600</span>
              </div>
            </div>

            {/* Interactive Test Trigger Button */}
            <button
              type="button"
              onClick={handleTriggerScan}
              disabled={isScanning}
              className="w-full mt-1 py-1.5 px-3 rounded-xl bg-white hover:bg-indigo-50 border border-slate-200 hover:border-indigo-200 text-indigo-700 text-[11px] font-bold transition-all flex items-center justify-center gap-1.5 shadow-2xs active:scale-95 cursor-pointer"
            >
              <RefreshCw className={`w-3 h-3 ${isScanning ? 'animate-spin text-indigo-600' : ''}`} />
              <span>{isScanning ? 'Scanning receipt...' : 'Simulate Camera Scan'}</span>
            </button>
          </div>
        </div>

        {/* ========================================================
            STEP 02 — SPLIT IT (Interactive Item Assignment Demo)
            ======================================================== */}
        <div
          onMouseEnter={() => setActiveTab(2)}
          className={`p-6 rounded-3xl bg-white border transition-all duration-300 flex flex-col justify-between space-y-5 relative overflow-hidden group hover:-translate-y-1.5 ${
            activeTab === 2
              ? 'border-indigo-500 shadow-xl ring-2 ring-indigo-500/10'
              : 'border-slate-200/90 shadow-2xs hover:shadow-lg hover:border-indigo-300'
          }`}
        >
          {/* Subtle background glow */}
          <div className="absolute -top-12 -right-12 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none group-hover:bg-emerald-500/20 transition-all" />

          {/* Top Row: Number & Icon */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-700 font-black text-xs flex items-center justify-center">
                02
              </span>
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600">
                Step 2
              </span>
            </div>
            <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-2xs group-hover:scale-110 transition-transform">
              <Users className="w-4 h-4" />
            </div>
          </div>

          {/* Headline & Description */}
          <div className="space-y-1.5 text-left">
            <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">
              Split it
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed font-normal">
              Assign items to who actually ordered them. Tax & tip calculate automatically with zero friction.
            </p>
          </div>

          {/* Interactive Micro Visual: Item Assignment Simulation */}
          <div className="p-3.5 rounded-2xl bg-slate-50/90 border border-slate-200/80 space-y-3">
            {/* Dish Info Header */}
            <div className="flex items-center justify-between text-xs pb-2 border-b border-slate-200/60">
              <span className="font-bold text-slate-800 text-[11px]">Wood-fired Pizza</span>
              <span className="font-extrabold text-slate-900">LKR {pizzaPrice.toLocaleString()}</span>
            </div>

            {/* Clickable Avatars Row */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[10px] text-slate-400 font-semibold">
                <span>TAP TO ASSIGN MEMBERS</span>
                <span className="text-emerald-600 font-bold">{assigned.length} shared</span>
              </div>
              <div className="flex items-center gap-2">
                {/* Member C: Chinthani */}
                <button
                  type="button"
                  onClick={() => toggleMember('C')}
                  className={`w-7 h-7 rounded-full text-[10px] font-bold flex items-center justify-center transition-all transform cursor-pointer ${
                    assigned.includes('C')
                      ? 'bg-indigo-600 text-white scale-110 ring-2 ring-indigo-400 shadow-2xs'
                      : 'bg-slate-200 text-slate-500 opacity-60 hover:opacity-100'
                  }`}
                  title="Chinthani"
                >
                  C
                </button>

                {/* Member K: Kayoothini */}
                <button
                  type="button"
                  onClick={() => toggleMember('K')}
                  className={`w-7 h-7 rounded-full text-[10px] font-bold flex items-center justify-center transition-all transform cursor-pointer ${
                    assigned.includes('K')
                      ? 'bg-emerald-600 text-white scale-110 ring-2 ring-emerald-400 shadow-2xs'
                      : 'bg-slate-200 text-slate-500 opacity-60 hover:opacity-100'
                  }`}
                  title="Kayoothini"
                >
                  K
                </button>

                {/* Member A: Ashan */}
                <button
                  type="button"
                  onClick={() => toggleMember('A')}
                  className={`w-7 h-7 rounded-full text-[10px] font-bold flex items-center justify-center transition-all transform cursor-pointer ${
                    assigned.includes('A')
                      ? 'bg-amber-600 text-white scale-110 ring-2 ring-amber-400 shadow-2xs'
                      : 'bg-slate-200 text-slate-500 opacity-60 hover:opacity-100'
                  }`}
                  title="Ashan"
                >
                  A
                </button>

                <span className="text-[11px] font-medium text-slate-500 ml-auto">
                  LKR {perPersonPizza.toLocaleString()} <span className="text-[10px] text-slate-400">/ea</span>
                </span>
              </div>
            </div>

            {/* Split Proportion Visual Bar */}
            <div className="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden flex">
              {assigned.includes('C') && (
                <div style={{ width: `${100 / assigned.length}%` }} className="h-full bg-indigo-600 transition-all duration-300" />
              )}
              {assigned.includes('K') && (
                <div style={{ width: `${100 / assigned.length}%` }} className="h-full bg-emerald-600 transition-all duration-300" />
              )}
              {assigned.includes('A') && (
                <div style={{ width: `${100 / assigned.length}%` }} className="h-full bg-amber-600 transition-all duration-300" />
              )}
            </div>

            {/* Result micro-pill */}
            <div className="p-1.5 rounded-lg bg-emerald-50 border border-emerald-100 text-emerald-800 text-[10px] font-semibold text-center flex items-center justify-center gap-1">
              <Check className="w-3 h-3 text-emerald-600 stroke-[2.5]" />
              <span>Automatically proportional tax & tips</span>
            </div>
          </div>
        </div>

        {/* ========================================================
            STEP 03 — SETTLE IT (Interactive Debt Optimizer Demo)
            ======================================================== */}
        <div
          onMouseEnter={() => setActiveTab(3)}
          className={`p-6 rounded-3xl bg-white border transition-all duration-300 flex flex-col justify-between space-y-5 relative overflow-hidden group hover:-translate-y-1.5 ${
            activeTab === 3
              ? 'border-indigo-500 shadow-xl ring-2 ring-indigo-500/10'
              : 'border-slate-200/90 shadow-2xs hover:shadow-lg hover:border-indigo-300'
          }`}
        >
          {/* Subtle background glow */}
          <div className="absolute -top-12 -right-12 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl pointer-events-none group-hover:bg-purple-500/20 transition-all" />

          {/* Top Row: Number & Icon */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-xl bg-purple-50 border border-purple-100 text-purple-700 font-black text-xs flex items-center justify-center">
                03
              </span>
              <span className="text-[11px] font-bold uppercase tracking-wider text-purple-600">
                Step 3
              </span>
            </div>
            <div className="w-9 h-9 rounded-xl bg-purple-600 text-white flex items-center justify-center shadow-2xs group-hover:scale-110 transition-transform">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>

          {/* Headline & Description */}
          <div className="space-y-1.5 text-left">
            <h3 className="text-lg font-bold text-slate-900 group-hover:text-purple-600 transition-colors">
              Settle it
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed font-normal">
              One tap to simplify group debts down to the fewest payments. Direct LKR bank & QR settlement.
            </p>
          </div>

          {/* Interactive Micro Visual: Debt Minimizer Card */}
          <div className="p-3.5 rounded-2xl bg-slate-50/90 border border-slate-200/80 space-y-2.5">
            {/* Toggle Header: Unoptimized vs Optimized */}
            <div className="flex items-center justify-between text-xs pb-1 border-b border-slate-200/60">
              <span className="font-bold text-slate-800 text-[11px]">Debt Optimizer</span>
              <button
                type="button"
                onClick={() => setIsOptimized(!isOptimized)}
                className="text-[10px] font-bold text-indigo-700 hover:text-indigo-900 underline flex items-center gap-1 cursor-pointer"
              >
                <ArrowRightLeft className="w-3 h-3" />
                <span>{isOptimized ? 'Show 7 Raw IOUs' : 'Simplify Debts'}</span>
              </button>
            </div>

            {/* Payment Nodes display */}
            {isOptimized ? (
              <div className="space-y-1.5 animate-in fade-in duration-300">
                <div className="flex justify-between items-center text-xs p-1.5 rounded-lg bg-white border border-slate-200/70 shadow-2xs">
                  <div className="flex items-center gap-1.5 text-slate-700">
                    <span className="font-semibold text-[11px]">Ashan</span>
                    <span className="text-slate-400">→</span>
                    <span className="font-semibold text-[11px]">Chinthani</span>
                  </div>
                  <span className="font-extrabold text-indigo-700 text-xs">LKR 4,200</span>
                </div>
                <div className="flex justify-between items-center text-xs p-1.5 rounded-lg bg-white border border-slate-200/70 shadow-2xs">
                  <div className="flex items-center gap-1.5 text-slate-700">
                    <span className="font-semibold text-[11px]">Kayoothini</span>
                    <span className="text-slate-400">→</span>
                    <span className="font-semibold text-[11px]">Chinthani</span>
                  </div>
                  <span className="font-extrabold text-indigo-700 text-xs">LKR 2,500</span>
                </div>
              </div>
            ) : (
              <div className="p-2 rounded-lg bg-amber-50 border border-amber-200/60 text-amber-800 text-[10px] leading-relaxed">
                ⚠️ <strong>Without SmartSplit:</strong> 7 circular payments back-and-forth between 4 friends.
              </div>
            )}

            {/* Reconcile Action Button */}
            <button
              type="button"
              onClick={() => setSettledStep(!settledStep)}
              className={`w-full py-1.5 px-3 rounded-xl text-[11px] font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs ${
                settledStep
                  ? 'bg-emerald-600 text-white'
                  : 'bg-white hover:bg-slate-100 border border-slate-200 text-slate-800'
              }`}
            >
              {settledStep ? (
                <>
                  <CheckCheck className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>Settled & Recorded in Ella History!</span>
                </>
              ) : (
                <>
                  <CreditCard className="w-3 h-3 text-indigo-600" />
                  <span>Simulate 1-Tap Settle Up</span>
                </>
              )}
            </button>
          </div>
        </div>

      </div>

      {/* Bottom Micro Banner */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-indigo-50/70 via-white to-purple-50/70 border border-indigo-100/80 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-lg bg-indigo-600 text-white flex items-center justify-center text-xs shadow-2xs">
            ⚡
          </span>
          <span className="font-bold text-slate-800">
            Everything connects automatically:
          </span>
          <span className="text-slate-600">
            Receipt OCR feeds directly into itemized splits and generates optimized bank transfers.
          </span>
        </div>

        <Link
          to="/signup"
          className="text-xs font-bold text-indigo-700 hover:text-indigo-900 flex items-center gap-1 transition-colors"
        >
          <span>Try it free with your group</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
