import React from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function DashboardHeader() {
  const { user } = useApp();

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div>
        <h1 className="text-xl sm:text-2xl lg:text-[26px] font-extrabold text-slate-900 tracking-tight leading-tight">
          Good evening, {user?.shortName || 'Chinthani'} 👋
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Here's what's happening with your expenses.
        </p>
      </div>

      <Link
        to="/expenses/add"
        className="px-4 py-2 sm:px-4.5 sm:py-2 rounded-xl bg-[#4338CA] hover:bg-[#3730A3] active:bg-[#2F278A] text-white font-bold text-xs sm:text-sm shadow-xs transition-all flex items-center justify-center gap-1.5 self-start sm:self-auto cursor-pointer"
      >
        <Plus className="w-4 h-4 stroke-[2.5]" />
        <span>Add Expense</span>
      </Link>
    </div>
  );
}
