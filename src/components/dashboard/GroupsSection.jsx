import React from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowDownLeft, Clock, ArrowUpRight, ArrowRight } from 'lucide-react';
import { dashboardGroups } from '../../data/mockData';

export default function GroupsSection() {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-4 sm:p-5 space-y-3">
      <span className="text-xs sm:text-sm font-bold text-slate-900 block">
        Your Groups
      </span>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {dashboardGroups.map((group) => (
          <Link
            key={group.id}
            to={group.link}
            className="group p-2.5 rounded-xl border border-slate-200/80 hover:border-slate-300 hover:shadow-2xs transition-all block cursor-pointer"
          >
            <div className="h-20 sm:h-22 w-full rounded-lg overflow-hidden bg-slate-100">
              <img
                src={group.image}
                alt={group.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
              />
            </div>

            <h3 className="text-xs font-bold text-slate-900 mt-2.5 group-hover:text-[#4338CA] transition-colors">
              {group.name}
            </h3>

            <p className="text-[11px] text-slate-400 mt-0.5">
              {group.membersCount} members · Total {group.totalFormatted}
            </p>

            <div className="mt-2">
              {group.badgeType === 'owed' ? (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#E6F9F0] text-[#0A854C] text-[10px] font-bold">
                  <Check className="w-3 h-3 stroke-[2.5]" />
                  <ArrowDownLeft className="w-3 h-3 stroke-[2.2]" />
                  <span>{group.badgeText}</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FEE2E2] text-[#DC2626] text-[10px] font-bold">
                  <Clock className="w-3 h-3 stroke-[2.2]" />
                  <ArrowUpRight className="w-3 h-3 stroke-[2.2]" />
                  <span>{group.badgeText}</span>
                </span>
              )}
            </div>
          </Link>
        ))}
      </div>

      <Link
        to="/groups/weekend-in-ella"
        className="text-xs font-bold text-[#4338CA] hover:underline inline-flex items-center gap-1 pt-1 cursor-pointer"
      >
        <span>View all 5 groups</span>
        <ArrowRight className="w-3.5 h-3.5 stroke-[2.2]" />
      </Link>
    </div>
  );
}
