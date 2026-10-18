import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  PlusCircle,
  Camera,
  Scale,
  Sparkles,
  History,
  Layers,
  ChevronRight
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function Sidebar() {
  const { user, activeGroup } = useApp();

  const navItems = [
    { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
    { label: 'Group Overview', to: `/groups/${activeGroup.id}`, icon: Users },
    { label: 'Add Expense', to: '/expenses/add', icon: PlusCircle },
    { label: 'OCR Scanner', to: '/receipt/upload', icon: Camera, badge: 'Smart' },
    { label: 'Balances', to: '/balances', icon: Scale },
    { label: 'Smart Settle', to: '/settlement/smart', icon: Sparkles, badge: '3 Cuts' },
    { label: 'Activity History', to: '/history', icon: History }
  ];

  return (
    <aside className="app-sidebar p-4 select-none">
      {/* Brand Header */}
      <div className="flex items-center gap-3 px-3 py-3 mb-6">
        <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-md shadow-indigo-600/20 shrink-0">
          <Layers className="w-5 h-5" />
        </div>
        <div className="sidebar-label overflow-hidden">
          <Link to="/" className="text-lg font-bold text-slate-900 tracking-tight block hover:text-indigo-600 transition-colors">
            smartsplit
          </Link>
          <span className="text-[11px] font-medium text-slate-400 block -mt-1">
            Sri Lanka • LKR
          </span>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 space-y-1.5 overflow-y-auto">
        <div className="sidebar-label px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
          Menu
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-medium text-sm transition-all group ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-700 font-semibold shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`
              }
            >
              <Icon className="w-5 h-5 shrink-0 transition-transform group-hover:scale-110" />
              <span className="sidebar-label flex-1 truncate">{item.label}</span>
              {item.badge && (
                <span className="sidebar-label px-2 py-0.5 text-[10px] font-bold rounded-full bg-indigo-100 text-indigo-700">
                  {item.badge}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Active Group Widget */}
      <div className="sidebar-label my-4 p-3 rounded-xl bg-slate-50 border border-slate-200">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Active Group</span>
          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
        </div>
        <Link to={`/groups/${activeGroup.id}`} className="text-xs font-bold text-slate-800 hover:text-indigo-600 block truncate">
          {activeGroup.name}
        </Link>
        <div className="text-[11px] text-slate-500 mt-0.5">
          {activeGroup.membersCount} members • LKR {activeGroup.totalExpense.toLocaleString()}
        </div>
      </div>

      {/* User Profile Card */}
      <div className="pt-3 border-t border-slate-200 flex items-center gap-3 px-2">
        <img
          src={user.avatar}
          alt={user.shortName}
          className="w-9 h-9 rounded-full object-cover ring-2 ring-indigo-600/20 shrink-0"
        />
        <div className="sidebar-label min-w-0 flex-1">
          <div className="text-xs font-bold text-slate-900 truncate">{user.name}</div>
          <div className="text-[11px] text-emerald-600 font-medium flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Online
          </div>
        </div>
        <Link to="/" className="sidebar-label text-slate-400 hover:text-slate-600 p-1">
          <ChevronRight className="w-4 h-4" />
        </Link>
      </div>
    </aside>
  );
}
