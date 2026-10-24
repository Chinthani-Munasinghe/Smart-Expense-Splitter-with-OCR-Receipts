import React from 'react';
import { Link } from 'react-router-dom';
import { Clock } from 'lucide-react';

export default function OnboardingLayout({
  step = 1,
  title,
  subtitle,
  footerNote,
  children
}) {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-between p-4 sm:p-6 md:p-8 font-sans text-slate-900 select-none">
      {/* Top Header Logo */}
      <div className="max-w-5xl w-full mx-auto flex items-center justify-between">
        <Link to="/" className="inline-flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-[#4338CA] flex items-center justify-center text-white shadow-2xs">
            <svg
              className="w-4 h-4 text-white"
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
            </svg>
          </div>
          <span className="text-lg font-bold tracking-tight text-slate-900 font-sans">
            smartsplit
          </span>
          <span className="text-xs text-slate-400 font-medium ml-2">
            Step {step}/3
          </span>
        </Link>
      </div>

      {/* Centered White Card Container matching Figma */}
      <div className="my-auto py-3 sm:py-5 max-w-[500px] w-full mx-auto">
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-5 sm:p-6 md:p-7 space-y-4 sm:space-y-5">
          
          {/* Top 3-Segment Progress Bar */}
          <div className="grid grid-cols-3 gap-2">
            <div
              className={`h-1 rounded-full transition-all ${
                step >= 1 ? 'bg-[#4338CA]' : 'bg-slate-200'
              }`}
            ></div>
            <div
              className={`h-1 rounded-full transition-all ${
                step >= 2 ? 'bg-[#4338CA]' : 'bg-slate-200'
              }`}
            ></div>
            <div
              className={`h-1 rounded-full transition-all ${
                step >= 3 ? 'bg-[#4338CA]' : 'bg-slate-200'
              }`}
            ></div>
          </div>

          {/* Setup Step Pill Badge */}
          <div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#EDE9FE] text-[#4338CA] text-[11px] font-bold tracking-wider">
              <Clock className="w-3 h-3 text-[#4338CA]" />
              <span>SETUP · {step}/3</span>
            </span>
          </div>

          {/* Header Typography */}
          <div className="space-y-1">
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {title}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 font-normal">
              {subtitle}
            </p>
          </div>

          {/* Body Content */}
          <div className="pt-0.5">
            {children}
          </div>

        </div>

        {/* Footer Note under card */}
        {footerNote && (
          <p className="text-xs text-slate-400 text-left mt-3 px-2">
            {footerNote}
          </p>
        )}
      </div>

      {/* Bottom spacer */}
      <div className="h-2"></div>
    </div>
  );
}
