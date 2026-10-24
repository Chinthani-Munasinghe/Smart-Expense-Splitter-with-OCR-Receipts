import React from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import {
  LayoutGrid,
  Users,
  Receipt,
  Scale,
  History,
  Bell,
  HelpCircle,
  Info,
  Settings
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function Sidebar() {
  const { user } = useApp();
  const location = useLocation();

  const mainNav = [
    { label: 'Dashboard', to: '/dashboard', icon: LayoutGrid },
    { label: 'Groups', to: '/groups', icon: Users },
    { label: 'Expenses', to: '/expenses/add', icon: Receipt },
    { label: 'Balances', to: '/balances', icon: Scale },
    { label: 'History', to: '/history', icon: History }
  ];

  const secondaryNav = [
    { label: 'Notifications', to: '/notifications', icon: Bell  },
    { label: 'Help & Support', to: '/help', icon: HelpCircle },
    { label: 'About', to: '/about', icon: Info },
    { label: 'Settings', to: '/settings', icon: Settings }
  ];

  return (
    <aside className="hidden lg:flex w-60 shrink-0 bg-white border-r border-slate-200/80 min-h-screen sticky top-0 h-screen flex-col justify-between p-3.5 select-none">
      <div>
        {/* Brand Header */}
        <div className="flex items-center gap-2.5 px-2.5 py-2 mb-4">
          <div className="w-8 h-8 rounded-lg bg-[#4338CA] flex items-center justify-center text-white shadow-2xs">
            <svg
              className="w-4 h-4 text-white"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <rect x="3" y="3" width="7.5" height="7.5" rx="2" />
              <rect x="13.5" y="3" width="7.5" height="7.5" rx="2" />
              <rect x="3" y="13.5" width="7.5" height="7.5" rx="2" />
              <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2" />
            </svg>
          </div>
          <Link to="/" className="text-base font-extrabold text-slate-900 tracking-tight">
            smartsplit
          </Link>
        </div>

        {/* Main Navigation Links */}
        <nav className="space-y-0.5">
          {mainNav.map((item) => {
            const Icon = item.icon;
            const isItemActive =
              location.pathname === item.to ||
              (item.to === '/groups' && location.pathname.startsWith('/groups'));
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={`flex items-center gap-2.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  isItemActive
                    ? 'bg-[#EDE9FE] text-[#4338CA] font-bold shadow-2xs'
                    : 'text-slate-600 hover:bg-slate-100/70 hover:text-slate-900'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Divider line */}
        <div className="my-3 border-t border-slate-100"></div>

        {/* Secondary Navigation Links */}
        <nav className="space-y-0.5">
          {secondaryNav.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.label}
                to={item.to}
                className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl text-xs font-medium text-slate-500 hover:bg-slate-100/70 hover:text-slate-900 transition-all"
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* User Profile Card at bottom */}
      <Link
        to="/settings"
        title="Settings & Workspace profile"
        className="pt-2.5 border-t border-slate-100 flex items-center gap-2.5 px-2 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer group"
      >
        <div className="w-7 h-7 rounded-full bg-[#EDE9FE] text-[#4338CA] font-bold text-xs flex items-center justify-center shrink-0 group-hover:ring-2 group-hover:ring-indigo-300 transition-all">
          {user?.shortName?.charAt(0) || user?.name?.charAt(0) || 'C'}
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-xs font-bold text-slate-900 truncate group-hover:text-indigo-600 transition-colors">
            {user?.shortName || 'Chinthani'}
          </div>
          <div className="text-[10px] text-slate-400 truncate">
            Personal workspace
          </div>
        </div>
      </Link>
    </aside>
  );
}
