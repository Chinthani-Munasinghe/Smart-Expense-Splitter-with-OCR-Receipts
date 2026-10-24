import React from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';
import { dashboardRecentActivity } from '../../data/mockData';

export default function RecentActivity() {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-4 sm:p-5 space-y-3">
      <span className="text-xs sm:text-sm font-bold text-slate-900 block">
        Recent Activity
      </span>

      <div className="space-y-2.5">
        {dashboardRecentActivity.map((activity, index) => {
          const isLast = index === dashboardRecentActivity.length - 1;
          return (
            <div
              key={activity.id}
              className={`flex items-start justify-between gap-2.5 ${
                !isLast ? 'pb-2.5 border-b border-slate-100' : ''
              }`}
            >
              <div className="flex items-start gap-2.5">
                <div className="w-7 h-7 rounded-full bg-[#EDE9FE] text-[#4338CA] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                  {activity.initial}
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">
                    {activity.title}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    {activity.timeSubtitle}
                  </div>
                </div>
              </div>

              {activity.type === 'paid' && (
                <span className="text-xs font-bold text-[#16A34A] flex items-center gap-0.5 whitespace-nowrap">
                  <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>Paid</span>
                </span>
              )}

              {activity.type === 'amount' && (
                <span className="text-xs font-bold text-slate-900 whitespace-nowrap">
                  {activity.rightContent}
                </span>
              )}
            </div>
          );
        })}
      </div>

      <Link
        to="/history"
        className="text-xs font-bold text-[#4338CA] hover:underline inline-flex items-center gap-1 pt-1 cursor-pointer"
      >
        <span>View all activity</span>
        <ArrowRight className="w-3.5 h-3.5 stroke-[2.2]" />
      </Link>
    </div>
  );
}
