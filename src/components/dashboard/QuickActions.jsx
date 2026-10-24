import { Link } from 'react-router-dom';
import { Plus, Scan, Users, Receipt } from 'lucide-react';

export default function QuickActions() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {/* 1. Add Expense */}
      <Link
        to="/expenses/add"
        className="group px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-300 text-slate-800 text-xs font-bold transition-all duration-200 shadow-2xs hover:shadow-md hover:-translate-y-0.5 flex items-center gap-1.5 cursor-pointer"
      >
        <Plus className="w-3.5 h-3.5 stroke-[2.2] text-indigo-600 group-hover:rotate-90 transition-transform duration-200" />
        <span>Add Expense</span>
      </Link>

      {/* 2. Featured Purple Button: Scan Receipt with subtle pulse & shimmer */}
      <Link
        to="/receipt/upload"
        className="group relative px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-[#4338CA] hover:bg-[#3730A3] active:bg-[#2F278A] text-white text-xs font-bold transition-all duration-200 shadow-sm hover:shadow-lg hover:shadow-indigo-500/25 hover:-translate-y-0.5 flex items-center gap-1.5 cursor-pointer overflow-hidden"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-300 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-200"></span>
        </span>
        <Scan className="w-3.5 h-3.5 stroke-[2.2] group-hover:scale-110 transition-transform duration-200" />
        <span>Scan Receipt</span>
      </Link>

      {/* 3. Create Group */}
      <Link
        to="/groups/create"
        className="group px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-300 text-slate-800 text-xs font-bold transition-all duration-200 shadow-2xs hover:shadow-md hover:-translate-y-0.5 flex items-center gap-1.5 cursor-pointer"
      >
        <Users className="w-3.5 h-3.5 stroke-[2.2] text-slate-500 group-hover:text-indigo-600 group-hover:scale-110 transition-all duration-200" />
        <span>Create Group</span>
      </Link>

      {/* 4. Settle Up */}
      <Link
        to="/settlement/settle"
        className="group px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-300 text-slate-800 text-xs font-bold transition-all duration-200 shadow-2xs hover:shadow-md hover:-translate-y-0.5 flex items-center gap-1.5 cursor-pointer"
      >
        <Receipt className="w-3.5 h-3.5 stroke-[2.2] text-slate-500 group-hover:text-emerald-600 group-hover:scale-110 transition-all duration-200" />
        <span>Settle Up</span>
      </Link>
    </div>
  );
}
