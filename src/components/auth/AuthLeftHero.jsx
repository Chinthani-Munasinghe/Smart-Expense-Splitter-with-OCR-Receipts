import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';

export default function AuthLeftHero() {
  return (
    <div className="relative hidden lg:flex lg:w-1/2 min-h-screen bg-[#281c74] text-white flex-col justify-between p-7 xl:p-10 overflow-hidden select-none">
      {/* Top Brand Logo */}
      <div className="z-10">
        <Link to="/" className="inline-flex items-center gap-2.5 group">
          {/* Exact Brand Icon from Figma */}
          <div className="w-8 h-8 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-white shadow-2xs backdrop-blur-xs">
            <svg
              className="w-4.5 h-4.5 text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
              <line x1="10" y1="9" x2="8" y2="9" />
            </svg>
          </div>
          <span className="text-lg font-bold tracking-tight text-white font-sans">
            smartsplit
          </span>
        </Link>
      </div>

      {/* Middle Content: Heading + Floating Preview Card */}
      <div className="z-10 my-auto py-4 max-w-lg">
        {/* Main Hero Typography */}
        <h1 className="text-3xl xl:text-[38px] font-extrabold text-white tracking-tight leading-[1.15] mb-2">
          The best moments<br />
          aren’t about money.
        </h1>
        <p className="text-sm text-indigo-200/90 font-normal mb-5">
          Split expenses smarter. Settle up easier.
        </p>

        {/* Floating White Card matching Figma */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 text-slate-900 shadow-2xl border border-white/20 w-full max-w-md">
          {/* Card Group Title */}
          <div className="text-xs sm:text-sm font-extrabold text-slate-900 mb-3">
            Weekend in Ella
          </div>

          {/* First Expense: Ceylon Bites */}
          <div className="flex items-start justify-between gap-3 pb-3">
            <div>
              <div className="text-xs sm:text-sm font-bold text-slate-900">
                Ceylon Bites
              </div>
              <div className="text-[11px] sm:text-xs text-slate-400 mt-0.5">
                Chinthani paid · Fairly split with friends
              </div>
            </div>
            <div className="text-xs sm:text-sm font-extrabold text-slate-900 whitespace-nowrap">
              LKR 12,000
            </div>
          </div>

          {/* Member Avatars & Balance Status Pill */}
          <div className="flex items-center gap-2 py-2 mb-3">
            {/* Avatar C */}
            <div className="w-7 h-7 rounded-full bg-[#372CA8] text-white font-bold text-xs flex items-center justify-center shadow-xs">
              C
            </div>
            {/* Avatar K */}
            <div className="w-7 h-7 rounded-full bg-[#EDE9FE] text-[#4F46E5] font-bold text-xs flex items-center justify-center shadow-xs">
              K
            </div>
            {/* Avatar A */}
            <div className="w-7 h-7 rounded-full bg-[#EDE9FE] text-[#4F46E5] font-bold text-xs flex items-center justify-center shadow-xs">
              A
            </div>

            <span className="text-slate-400 text-xs px-0.5">
              <ArrowRight className="w-3.5 h-3.5 inline" />
            </span>

            {/* Split is balanced badge */}
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E6F9F0] text-[#0A854C] text-[11px] font-bold">
              <span className="tracking-tighter">✓✓</span>
              <span>Split is balanced</span>
            </span>
          </div>

          {/* Second Row: Chinthani -> Kayoothini */}
          <div className="pt-3 border-t border-slate-100 flex items-start justify-between gap-3">
            <div>
              <div className="text-xs sm:text-sm font-bold text-slate-900">
                Chinthani → Kayoothini
              </div>
              <div className="text-[11px] sm:text-xs text-slate-400 mt-0.5">
                One clear next step
              </div>
            </div>
            <div className="text-xs sm:text-sm font-extrabold text-slate-900 whitespace-nowrap">
              LKR 2,500
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Subtext */}
      <div className="z-10 text-xs sm:text-sm text-indigo-200/80 font-normal">
        A clear record of who paid, who shared and what comes next.
      </div>

      {/* Subtle background ambient blur circles matching design tone */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none"></div>
    </div>
  );
}
