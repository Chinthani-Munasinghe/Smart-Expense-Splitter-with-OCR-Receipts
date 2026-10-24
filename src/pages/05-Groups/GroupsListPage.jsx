import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  Search,
  Pencil,
  ChevronDown,
  MoreHorizontal,
  Check,
  ArrowDownLeft,
  ArrowUpRight,
  Clock
} from 'lucide-react';
import { allGroupsList } from '../../data/mockData';

export default function GroupsListPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('All groups');

  const filteredGroups = allGroupsList.filter((g) => {
    const matchesSearch = g.name.toLowerCase().includes(searchTerm.toLowerCase());
    if (filter === 'All groups') return matchesSearch;
    if (filter === 'Owed') return matchesSearch && g.badgeType === 'owed';
    if (filter === 'Owe') return matchesSearch && g.badgeType === 'owe';
    if (filter === 'Settled') return matchesSearch && g.badgeType === 'settled';
    return matchesSearch;
  });

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* 1. Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Your Groups
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            The people you share life—and expenses—with.
          </p>
        </div>

        <Link
          to="/groups/create"
          className="px-4 py-2 sm:px-4.5 sm:py-2 rounded-xl bg-[#4338CA] hover:bg-[#3730A3] active:bg-[#2F278A] text-white font-bold text-xs sm:text-sm shadow-xs transition-all flex items-center justify-center gap-1.5 self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>Create Group</span>
        </Link>
      </div>

      {/* 2. Search & Filter Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
        {/* Search Input Box */}
        <div className="sm:col-span-8 bg-white rounded-xl border border-slate-200/90 shadow-2xs px-3 py-2 flex flex-col justify-center">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Search groups
          </span>
          <div className="flex items-center justify-between mt-0.5">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by group name..."
              className="w-full text-xs sm:text-sm text-slate-800 placeholder-slate-400 bg-transparent focus:outline-none"
            />
            <Pencil className="w-3.5 h-3.5 text-slate-400 shrink-0 ml-2" />
          </div>
        </div>

        {/* Filter Dropdown Box */}
        <div className="sm:col-span-4 bg-white rounded-xl border border-slate-200/90 shadow-2xs px-3 py-2 flex flex-col justify-center relative">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Filter
          </span>
          <div className="flex items-center justify-between mt-0.5">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="w-full text-xs sm:text-sm text-slate-800 bg-transparent focus:outline-none cursor-pointer appearance-none pr-6"
            >
              <option value="All groups">All groups</option>
              <option value="Owed">Owed to you</option>
              <option value="Owe">You owe</option>
              <option value="Settled">Settled</option>
            </select>
            <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* 3. 2x2 Grid of Group Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredGroups.map((group) => (
          <div
            key={group.id}
            className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs hover:shadow-xs transition-all p-3.5 sm:p-4 flex flex-col justify-between"
          >
            {/* Card Content Top */}
            <div>
              {/* Cover Banner Image */}
              <Link to={`/groups/${group.id}`} className="block">
                <div className="h-32 sm:h-36 w-full rounded-xl overflow-hidden bg-slate-100 group">
                  <img
                    src={group.image}
                    alt={group.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                  />
                </div>
              </Link>

              {/* Title & Options Menu */}
              <div className="flex items-start justify-between gap-2 mt-2.5">
                <Link to={`/groups/${group.id}`} className="block">
                  <h2 className="text-sm sm:text-base font-extrabold text-slate-900 hover:text-[#4338CA] transition-colors">
                    {group.name}
                  </h2>
                </Link>
                <button
                  type="button"
                  className="p-1 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-50 transition-colors"
                  title="Group options"
                >
                  <MoreHorizontal className="w-4 h-4" />
                </button>
              </div>

              {/* Subtitle */}
              <p className="text-[11px] text-slate-400 mt-0.5">
                {group.activitySubtitle}
              </p>
            </div>

            {/* Total Spending & Status Badge */}
            <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-end justify-between gap-3">
              <div>
                <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 block">
                  TOTAL SPENDING
                </span>
                <div className="text-base sm:text-lg font-black text-slate-900 mt-0.5">
                  {group.totalSpending}
                </div>
              </div>

              {/* Status Badge */}
              <div>
                {group.badgeType === 'owed' && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#E6F9F0] text-[#0A854C] text-[10px] sm:text-[11px] font-bold">
                    <Check className="w-3 h-3 stroke-[2.5]" />
                    <ArrowDownLeft className="w-3 h-3 stroke-[2.2]" />
                    <span>{group.badgeText}</span>
                  </span>
                )}
                {group.badgeType === 'owe' && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FEE2E2] text-[#DC2626] text-[10px] sm:text-[11px] font-bold">
                    <Clock className="w-3 h-3 stroke-[2.2]" />
                    <ArrowUpRight className="w-3 h-3 stroke-[2.2]" />
                    <span>{group.badgeText}</span>
                  </span>
                )}
                {group.badgeType === 'settled' && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#E6F9F0] text-[#0A854C] text-[10px] sm:text-[11px] font-bold">
                    <span className="tracking-tighter font-extrabold">✓✓</span>
                    <span>{group.badgeText}</span>
                  </span>
                )}
              </div>
            </div>

            {/* Members Avatar Row */}
            <div className="mt-3 flex items-center gap-1.5">
              {group.memberAvatars.map((initial, i) => (
                <div
                  key={i}
                  className="w-6 h-6 rounded-full bg-[#EDE9FE] text-[#4338CA] font-bold text-[11px] flex items-center justify-center shadow-2xs"
                >
                  {initial}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* 4. Bottom Footer Stat */}
      <div className="text-xs text-slate-400 pt-2">
        Showing {filteredGroups.length} recent groups · 1 archived group
      </div>
    </div>
  );
}
