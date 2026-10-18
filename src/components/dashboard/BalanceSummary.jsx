import React from 'react';
import { ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import { dashboardMetrics } from '../../data/mockData';

export default function BalanceSummary() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {dashboardMetrics.map((metric) => (
        <div
          key={metric.id}
          className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-5 transition-all hover:shadow-xs"
        >
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
            {metric.label}
          </span>
          <div className={`text-2xl sm:text-3xl font-extrabold ${metric.colorClass} mt-2 tracking-tight`}>
            {metric.amountFormatted}
          </div>
          <div className="flex items-center gap-1 text-xs text-slate-400 mt-2">
            {metric.iconType === 'arrow-up-right' && (
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0 stroke-[2.2]" />
            )}
            {metric.iconType === 'arrow-down-left' && (
              <ArrowDownLeft className="w-3.5 h-3.5 shrink-0 stroke-[2.2]" />
            )}
            <span>{metric.subtext}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
