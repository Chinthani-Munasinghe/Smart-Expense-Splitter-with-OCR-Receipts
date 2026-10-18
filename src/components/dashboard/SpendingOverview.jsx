import React from 'react';
import { Clock } from 'lucide-react';
import { spendingOverviewData } from '../../data/mockData';

export default function SpendingOverview() {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-5 sm:p-6 space-y-4">
      {/* Card Header */}
      <div className="flex items-center justify-between">
        <span className="text-sm font-bold text-slate-900">
          Spending Overview
        </span>
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#EDE9FE] text-[#4338CA] text-[11px] font-bold">
          <Clock className="w-3 h-3 stroke-[2.2]" />
          <span>{spendingOverviewData.badgeLabel}</span>
        </span>
      </div>

      {/* Main Metric */}
      <div>
        <div className="text-2xl font-black text-slate-900 tracking-tight">
          {spendingOverviewData.totalAmountFormatted}
        </div>
        <p className="text-xs text-slate-400 mt-0.5">
          {spendingOverviewData.periodLabel}
        </p>
      </div>

      {/* Custom Bar Chart matching Figma */}
      <div className="pt-6 pb-2">
        <div className="h-40 flex items-end justify-between gap-2.5 sm:gap-3 px-2 border-b border-slate-100">
          {spendingOverviewData.bars.map((bar) => (
            <div key={bar.range} className="flex-1 flex flex-col items-center gap-2">
              <span
                className={`text-[10px] whitespace-nowrap ${
                  bar.isPeak
                    ? 'font-bold text-slate-900'
                    : 'text-slate-400 font-medium'
                }`}
              >
                {bar.label}
              </span>
              <div
                className={`w-full ${bar.heightClass} rounded-t-md transition-all ${
                  bar.isPeak
                    ? 'bg-[#4338CA] shadow-2xs'
                    : 'bg-[#B4A6F2]'
                }`}
              />
            </div>
          ))}
        </div>

        {/* Date Labels below chart */}
        <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 px-2">
          {spendingOverviewData.bars.map((bar) => (
            <span
              key={bar.range}
              className={`flex-1 text-center ${
                bar.isPeak ? 'font-bold text-slate-700' : ''
              }`}
            >
              {bar.range}
            </span>
          ))}
        </div>
      </div>

      <p className="text-[11px] text-slate-400">
        {spendingOverviewData.caption}
      </p>
    </div>
  );
}
