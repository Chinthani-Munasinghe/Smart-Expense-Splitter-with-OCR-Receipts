import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import MobileNav from './MobileNav';

export default function AppLayout({ children, title, subtitle, showActions = true }) {
  return (
    <div className="app-shell">
      <Sidebar />
      <div className="app-main">
        <Topbar title={title} subtitle={subtitle} showActions={showActions} />
        <main className="p-3.5 sm:p-5 md:p-6 max-w-7xl w-full mx-auto animate-fade-in pb-20 lg:pb-6">
          {children || <Outlet />}
        </main>
        <MobileNav />
      </div>
    </div>
  );
}
