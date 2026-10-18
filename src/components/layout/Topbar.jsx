import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Plus, Camera, Bell, Sparkles, Layers } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function Topbar({ title, subtitle, showActions = true }) {
  const { user, groups, currentGroupId, setCurrentGroupId, activeGroup } = useApp();
  const navigate = useNavigate();

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-30 px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4">
      {/* Title & Group Selector */}
      <div className="flex items-center gap-3 min-w-0">
        <Link to="/" className="md:hidden flex items-center text-indigo-600 mr-1">
          <Layers className="w-6 h-6" />
        </Link>
        <div>
          {title ? (
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight leading-tight truncate">
                {title}
              </h1>
              {subtitle && (
                <p className="text-xs text-slate-500 font-medium truncate hidden sm:block">
                  {subtitle}
                </p>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider hidden sm:inline">
                Group:
              </span>
              <select
                value={currentGroupId}
                onChange={(e) => {
                  setCurrentGroupId(e.target.value);
                  navigate(`/groups/${e.target.value}`);
                }}
                className="bg-slate-100 hover:bg-slate-200/80 text-slate-800 text-xs sm:text-sm font-bold py-1.5 px-3 rounded-lg border-0 outline-none cursor-pointer transition-colors"
              >
                {groups.map(g => (
                  <option key={g.id} value={g.id}>
                    {g.name} (LKR)
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
      </div>

      {/* Right Side Tools & CTAs */}
      <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
        {showActions && (
          <>
            <Link
              to="/receipt/upload"
              className="btn-secondary !py-2 !px-3.5 text-xs sm:text-sm font-semibold hidden md:inline-flex"
            >
              <Camera className="w-4 h-4 text-indigo-600" />
              <span>Scan Receipt</span>
            </Link>

            <Link
              to="/expenses/add"
              className="btn-primary !py-2 !px-3.5 text-xs sm:text-sm font-semibold"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Add Expense</span>
              <span className="sm:hidden">Add</span>
            </Link>
          </>
        )}

        {/* Notifications */}
        <Link
          to="/history"
          className="w-9 h-9 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-600 relative transition-colors"
          title="Activity History & Notifications"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-indigo-600 ring-2 ring-white"></span>
        </Link>

        {/* User Avatar */}
        <div className="flex items-center gap-2 pl-1 sm:pl-2 border-l border-slate-200">
          <img
            src={user.avatar}
            alt={user.shortName}
            className="w-8 h-8 rounded-full object-cover ring-2 ring-indigo-600/20"
          />
          <span className="text-xs font-bold text-slate-700 hidden lg:inline">
            {user.shortName}
          </span>
        </div>
      </div>
    </header>
  );
}
