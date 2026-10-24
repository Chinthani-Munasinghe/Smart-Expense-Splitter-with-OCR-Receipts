import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Bell } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function Topbar() {
  const { user, activeGroup, groups } = useApp() || {};
  const location = useLocation();

  const getBreadcrumbs = () => {
    const pathname = location.pathname;
    const crumbs = [
      { label: 'Personal workspace', to: '/dashboard' }
    ];

    if (pathname === '/dashboard') {
      crumbs.push({ label: 'Dashboard', to: '/dashboard' });
      return crumbs;
    }

    if (pathname.startsWith('/groups')) {
      crumbs.push({ label: 'Groups', to: '/groups' });
      if (pathname === '/groups/create') {
        crumbs.push({ label: 'Create Group', to: '/groups/create' });
      } else if (pathname !== '/groups') {
        const groupId = pathname.replace('/groups/', '');
        const currentGroup = groups?.find((g) => g.id === groupId) || activeGroup;
        crumbs.push({ label: currentGroup?.name || 'Group Overview', to: pathname });
      }
      return crumbs;
    }

    if (pathname.startsWith('/expenses')) {
      crumbs.push({ label: 'Expenses', to: '/expenses/add' });
      if (pathname.startsWith('/expenses/') && pathname !== '/expenses/add') {
        crumbs.push({ label: 'Expense Details', to: pathname });
      }
      return crumbs;
    }

    if (pathname.startsWith('/receipt')) {
      crumbs.push({ label: 'Receipt OCR', to: '/receipt/upload' });
      if (pathname === '/receipt/processing') {
        crumbs.push({ label: 'OCR Processing', to: '/receipt/processing' });
      } else if (pathname === '/receipt/raw-review') {
        crumbs.push({ label: 'Raw Review', to: '/receipt/raw-review' });
      } else if (pathname === '/receipt/corrected-review') {
        crumbs.push({ label: 'Verified Review', to: '/receipt/corrected-review' });
      } else if (pathname === '/receipt/item-assignment') {
        crumbs.push({ label: 'Item Assignment', to: '/receipt/item-assignment' });
      } else if (pathname === '/receipt/split-summary') {
        crumbs.push({ label: 'Split Summary', to: '/receipt/split-summary' });
      }
      return crumbs;
    }

    if (pathname.startsWith('/balances')) {
      crumbs.push({ label: 'Balances', to: '/balances' });
      return crumbs;
    }

    if (pathname.startsWith('/settlement')) {
      crumbs.push({ label: 'Balances', to: '/balances' });
      if (pathname === '/settlement/smart') {
        crumbs.push({ label: 'Smart Settlement', to: '/settlement/smart' });
      } else if (pathname === '/settlement/settle') {
        crumbs.push({ label: 'Settle Up', to: '/settlement/settle' });
      } else if (pathname === '/settlement/confirm') {
        crumbs.push({ label: 'Confirm Settlement', to: '/settlement/confirm' });
      } else if (pathname === '/settlement/success') {
        crumbs.push({ label: 'Settlement Success', to: '/settlement/success' });
      } else {
        crumbs.push({ label: 'Settlement', to: pathname });
      }
      return crumbs;
    }

    if (pathname.startsWith('/history')) {
      crumbs.push({ label: 'History', to: '/history' });
      return crumbs;
    }

    if (pathname.startsWith('/settings')) {
      crumbs.push({ label: 'Settings', to: '/settings' });
      return crumbs;
    }

    if (pathname.startsWith('/notifications')) {
      crumbs.push({ label: 'Notifications', to: '/notifications' });
      return crumbs;
    }

    if (pathname.startsWith('/help')) {
      crumbs.push({ label: 'Help & Support', to: '/help' });
      return crumbs;
    }

    if (pathname.startsWith('/about')) {
      crumbs.push({ label: 'About', to: '/about' });
      return crumbs;
    }

    crumbs.push({ label: 'Dashboard', to: '/dashboard' });
    return crumbs;
  };

  const breadcrumbs = getBreadcrumbs();
  const avatarInitial = user?.shortName?.charAt(0) || user?.name?.charAt(0) || 'C';

  return (
    <header className="bg-white border-b border-slate-100 px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between sticky top-0 z-30 select-none">
      {/* Left Breadcrumb Context from Figma */}
      <nav aria-label="Breadcrumbs" className="flex items-center gap-1.5 text-xs font-medium">
        {breadcrumbs.map((crumb, idx) => {
          const isLast = idx === breadcrumbs.length - 1;
          return (
            <React.Fragment key={crumb.to + '-' + idx}>
              {idx > 0 && <span className="text-slate-300 select-none">/</span>}
              <Link
                to={crumb.to}
                className={`transition-colors cursor-pointer rounded-xs ${
                  isLast
                    ? 'text-slate-800 font-semibold hover:text-indigo-600'
                    : 'text-slate-500 hover:text-indigo-600'
                }`}
                aria-current={isLast ? 'page' : undefined}
              >
                {crumb.label}
              </Link>
            </React.Fragment>
          );
        })}
      </nav>

      {/* Right Tools: Bell & Avatar */}
      <div className="flex items-center gap-3">
        <Link
          to="/notifications"
          className="text-slate-600 hover:text-slate-900 p-1 rounded-lg hover:bg-slate-100 transition-colors"
          title="Notifications"
        >
          <Bell className="w-4 h-4" />
        </Link>

        <Link
          to="/settings"
          title="User Settings"
          className="w-7 h-7 rounded-full bg-[#EDE9FE] text-[#4338CA] font-bold text-xs flex items-center justify-center shadow-2xs hover:ring-2 hover:ring-indigo-300 transition-all cursor-pointer"
        >
          {avatarInitial}
        </Link>
      </div>
    </header>
  );
}
