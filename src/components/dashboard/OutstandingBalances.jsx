import React from 'react';
import { Link } from 'react-router-dom';
import { dashboardOutstandingBalances } from '../../data/mockData';

export default function OutstandingBalances() {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-4 sm:p-5 space-y-3">
      <span className="text-xs sm:text-sm font-bold text-slate-900 block">
        Outstanding Balances
      </span>

      <div className="space-y-2.5">
        {dashboardOutstandingBalances.map((balance) => (
          <div
            key={balance.id}
            className="flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-full bg-[#EDE9FE] text-[#4338CA] font-bold text-xs flex items-center justify-center shrink-0">
                {balance.initial}
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900">
                  {balance.title}
                </div>
                <div className="text-[11px] text-slate-400">
                  {balance.subtitle}
                </div>
              </div>
            </div>

            <span className={`text-xs font-bold ${balance.colorClass} whitespace-nowrap`}>
              {balance.amountFormatted}
            </span>
          </div>
        ))}
      </div>

      <p className="text-[10px] text-slate-400 pt-1">
        Examples from separate events. Global cards include every group.
      </p>

      <div>
        <Link
          to="/balances"
          className="px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-800 text-xs font-bold transition-all inline-block shadow-2xs cursor-pointer"
        >
          View Balances
        </Link>
      </div>
    </div>
  );
}
