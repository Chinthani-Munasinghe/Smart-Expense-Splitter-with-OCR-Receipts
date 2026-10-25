import React, { useState } from 'react';
import {
  Sparkles,
  Zap,
  ShieldCheck,
  Receipt,
  Users,
  Check,
  ChevronRight,
  TrendingUp,
  Maximize2
} from 'lucide-react';

const HOTSPOTS = [
  {
    id: 1,
    title: 'AI Receipt Scanner (OCR)',
    desc: 'Extracts dishes, tax, and service charges in under a second with 99.4% accuracy.',
    top: '48%',
    left: '50%',
    badge: '⚡ 0.8s OCR',
    icon: Receipt,
    color: 'bg-emerald-500'
  },
  {
    id: 2,
    title: 'Debt Graph Minimizer',
    desc: 'Cancels out circular IOUs so your group makes 60% fewer bank transfers.',
    top: '24%',
    left: '70%',
    badge: '📉 60% Less Transfers',
    icon: Zap,
    color: 'bg-indigo-600'
  },
  {
    id: 3,
    title: 'Sri Lanka Bank & QR Ready',
    desc: 'Settle via Sampath, Commercial Bank, FriMi, or cash with one-tap payment confirmation.',
    top: '26%',
    left: '52%',
    badge: '🇱🇰 LKR Direct',
    icon: ShieldCheck,
    color: 'bg-blue-600'
  },
  {
    id: 4,
    title: 'Multi-device Real-time Sync',
    desc: 'Everyone sees live balances on their own phone—no spreadsheets, no screenshots.',
    top: '68%',
    left: '26%',
    badge: '👥 Live Group Sync',
    icon: Users,
    color: 'bg-purple-600'
  }
];

export default function Hero3DShowcase() {
  const [activeHotspot, setActiveHotspot] = useState(HOTSPOTS[0]);

  return (
    <section id="features" className="py-16 md:py-24 border-b border-slate-100 bg-gradient-to-b from-[#FAFAFE] to-white relative overflow-hidden select-none scroll-mt-20">
      {/* Background ambient lighting */}
      <div className="glow-orb glow-orb-indigo w-96 h-96 top-1/2 left-1/4 -translate-y-1/2 -translate-x-1/2 opacity-30" />
      <div className="glow-orb glow-orb-emerald w-80 h-80 top-1/2 right-1/4 -translate-y-1/2 opacity-25" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            <span>Core Features & Interactive Architecture</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            How SmartSplit connects every expense in real-time
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Click the glowing interactive nodes on the 3D map below to explore how receipts transform into verified settlements.
          </p>
        </div>

        {/* 3D Visual Container */}
        <div className="relative rounded-3xl overflow-hidden border border-slate-200/90 shadow-2xl bg-slate-900/5 group max-w-5xl mx-auto">
          
          {/* Main 3D Render Image */}
          <div className="relative w-full aspect-video sm:aspect-16/9 overflow-hidden bg-slate-950">
            <img
              src="/images/hero-3d-split.jpg"
              alt="Smart Expense Splitter 3D Architecture"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
            />

            {/* Subtle Gradient Overlays for High-Tech feel */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-slate-950/20 pointer-events-none" />

            {/* Interactive Hotspot Pins */}
            {HOTSPOTS.map((spot) => {
              const isActive = activeHotspot.id === spot.id;
              const Icon = spot.icon;
              return (
                <div
                  key={spot.id}
                  style={{ top: spot.top, left: spot.left }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer"
                  onClick={() => setActiveHotspot(spot)}
                >
                  <div className="relative flex items-center justify-center">
                    {/* Pulsing ring */}
                    <span className="absolute w-8 h-8 rounded-full bg-indigo-400 opacity-60 animate-ping" />
                    
                    {/* Hotspot button */}
                    <button
                      type="button"
                      className={`relative w-8 h-8 rounded-full flex items-center justify-center text-white shadow-lg transition-transform transform ${
                        isActive
                          ? 'scale-125 ring-4 ring-white shadow-indigo-500/50'
                          : 'scale-100 hover:scale-110'
                      } ${spot.color}`}
                    >
                      <Icon className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}

            {/* Floating Info Overlay for Active Hotspot */}
            <div className="absolute bottom-4 left-4 right-4 sm:left-6 sm:bottom-6 sm:right-auto sm:max-w-md z-30">
              <div className="bg-slate-900/90 backdrop-blur-md text-white p-4 sm:p-5 rounded-2xl border border-white/10 shadow-2xl space-y-2 animate-in fade-in slide-in-from-bottom-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-500/30 text-indigo-300 border border-indigo-400/30">
                      {activeHotspot.badge}
                    </span>
                    <h3 className="text-sm font-bold text-white tracking-wide">
                      {activeHotspot.title}
                    </h3>
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono">Node 0{activeHotspot.id}</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed font-normal">
                  {activeHotspot.desc}
                </p>
              </div>
            </div>

          </div>

          {/* Interactive Navigation Pills Underneath */}
          <div className="bg-white/95 backdrop-blur-md p-3 sm:p-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 flex-wrap">
              {HOTSPOTS.map((spot) => (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setActiveHotspot(spot)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                    activeHotspot.id === spot.id
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  <span>{spot.title}</span>
                </button>
              ))}
            </div>

            <div className="text-xs font-semibold text-slate-500 flex items-center gap-1">
              <span>Interactive 3D Demo</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
