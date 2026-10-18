import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Camera,
  Scale,
  History
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function MobileNav() {
  const { activeGroup } = useApp();

  return (
    <nav className="mobile-bottom-nav">
      <NavLink
        to="/dashboard"
        className={({ isActive }) =>
          `flex flex-col items-center justify-center py-1 px-3 text-[10px] font-semibold transition-colors ${
            isActive ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-800'
          }`
        }
      >
        <LayoutDashboard className="w-5 h-5 mb-0.5" />
        <span>Home</span>
      </NavLink>

      <NavLink
        to={`/groups/${activeGroup.id}`}
        className={({ isActive }) =>
          `flex flex-col items-center justify-center py-1 px-3 text-[10px] font-semibold transition-colors ${
            isActive ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-800'
          }`
        }
      >
        <Users className="w-5 h-5 mb-0.5" />
        <span>Group</span>
      </NavLink>

      {/* Prominent Center Action Button */}
      <NavLink
        to="/receipt/upload"
        className="flex flex-col items-center justify-center -mt-6 group"
      >
        <div className="w-12 h-12 rounded-full bg-indigo-600 text-white flex items-center justify-center shadow-lg shadow-indigo-600/30 group-active:scale-95 transition-transform border-4 border-white">
          <Camera className="w-5 h-5" />
        </div>
        <span className="text-[10px] font-bold text-indigo-700 mt-1">Scan OCR</span>
      </NavLink>

      <NavLink
        to="/balances"
        className={({ isActive }) =>
          `flex flex-col items-center justify-center py-1 px-3 text-[10px] font-semibold transition-colors ${
            isActive ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-800'
          }`
        }
      >
        <Scale className="w-5 h-5 mb-0.5" />
        <span>Balances</span>
      </NavLink>

      <NavLink
        to="/history"
        className={({ isActive }) =>
          `flex flex-col items-center justify-center py-1 px-3 text-[10px] font-semibold transition-colors ${
            isActive ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-800'
          }`
        }
      >
        <History className="w-5 h-5 mb-0.5" />
        <span>History</span>
      </NavLink>
    </nav>
  );
}
