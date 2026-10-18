import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, Scan, Users, Receipt } from 'lucide-react';

export default function QuickActions() {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {/* 1. Add Expense */}
      <Link
        to="/expenses/add"
        className="px-4 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-xs font-bold transition-all shadow-2xs flex items-center gap-1.5 cursor-pointer"
      >
        <Plus className="w-3.5 h-3.5 stroke-[2.2]" />
        <span>Add Expense</span>
      </Link>

      {/* 2. Featured Purple Button: Scan Receipt */}
      <Link
        to="/receipt/upload"
        className="px-4 py-2 rounded-xl bg-[#4338CA] hover:bg-[#3730A3] active:bg-[#2F278A] text-white text-xs font-bold transition-all shadow-xs flex items-center gap-2 cursor-pointer"
      >
        <Scan className="w-3.5 h-3.5 stroke-[2.2]" />
        <span>Scan Receipt</span>
      </Link>

      {/* 3. Create Group */}
      <Link
        to="/groups/create"
        className="px-4 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-xs font-bold transition-all shadow-2xs flex items-center gap-2 cursor-pointer"
      >
        <Users className="w-3.5 h-3.5 stroke-[2.2]" />
        <span>Create Group</span>
      </Link>

      {/* 4. Settle Up */}
      <Link
        to="/settlement/settle"
        className="px-4 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-xs font-bold transition-all shadow-2xs flex items-center gap-2 cursor-pointer"
      >
        <Receipt className="w-3.5 h-3.5 stroke-[2.2]" />
        <span>Settle Up</span>
      </Link>
    </div>
  );
}
