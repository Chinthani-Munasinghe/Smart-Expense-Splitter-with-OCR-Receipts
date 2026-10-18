import React from 'react';
import { dashboardRecentExpenses } from '../../data/mockData';

export default function RecentExpenses() {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-5 sm:p-6 space-y-4">
      <span className="text-sm font-bold text-slate-900 block">
        Recent Expenses
      </span>

      <div className="divide-y divide-slate-100">
        {dashboardRecentExpenses.map((expense) => (
          <div
            key={expense.id}
            className="py-3.5 flex items-center justify-between gap-4 transition-colors"
          >
            <div>
              <div className="text-xs sm:text-sm font-bold text-slate-900">
                {expense.title}
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">
                {expense.subtitle}
              </div>
            </div>

            <div className="text-xs sm:text-sm font-extrabold text-slate-900 whitespace-nowrap">
              {expense.amountFormatted}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
