import React from 'react';
import { useLocation } from 'react-router-dom';
import { Bell } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function Topbar() {
  const { user } = useApp();
  const location = useLocation();

  const getBreadcrumb = () => {
    if (location.pathname.startsWith('/groups')) return 'Groups';
    if (location.pathname.startsWith('/expenses')) return 'Expenses';
    if (location.pathname.startsWith('/receipt')) return 'Receipt OCR';
    if (location.pathname.startsWith('/balances') || location.pathname.startsWith('/settlement')) return 'Balances';
    if (location.pathname.startsWith('/history')) return 'History';
    return 'Dashboard';
  };

  return (
    <header className="bg-white border-b border-slate-100 px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between sticky top-0 z-30 select-none">
      {/* Left Breadcrumb Context from Figma */}
      <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
        <span>Personal workspace</span>
        <span className="text-slate-300">/</span>
        <span className="text-slate-700 font-semibold">{getBreadcrumb()}</span>
      </div>

      {/* Right Tools: Bell & Avatar */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="text-slate-600 hover:text-slate-900 p-1 rounded-lg hover:bg-slate-100 transition-colors"
          title="Notifications"
        >
          <Bell className="w-4 h-4" />
        </button>

        <div className="w-7 h-7 rounded-full bg-[#EDE9FE] text-[#4338CA] font-bold text-xs flex items-center justify-center shadow-2xs">
          C
        </div>
      </div>
    </header>
  );
}
