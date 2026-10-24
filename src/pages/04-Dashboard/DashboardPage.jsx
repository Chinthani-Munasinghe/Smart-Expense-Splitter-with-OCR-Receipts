import React from 'react';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import BalanceSummary from '../../components/dashboard/BalanceSummary';
import QuickActions from '../../components/dashboard/QuickActions';
import SpendingOverview from '../../components/dashboard/SpendingOverview';
import GroupsSection from '../../components/dashboard/GroupsSection';
import RecentActivity from '../../components/dashboard/RecentActivity';
import OutstandingBalances from '../../components/dashboard/OutstandingBalances';
import RecentExpenses from '../../components/dashboard/RecentExpenses';

export default function DashboardPage() {
  return (
    <div className="space-y-4 sm:space-y-5">
      {/* 1. Page Header with Greeting & Primary Add Expense CTA */}
      <DashboardHeader />

      {/* 2. Four Metric Summary Cards */}
      <BalanceSummary />

      {/* 3. Quick Actions Toolbar */}
      <QuickActions />

      {/* 4. Middle Two-Column Grid: Left (7 cols) & Right (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
        {/* Left Column (Spending Overview + Your Groups) */}
        <div className="lg:col-span-7 space-y-4 sm:space-y-5">
          <SpendingOverview />
          <GroupsSection />
        </div>

        {/* Right Column (Recent Activity + Outstanding Balances) */}
        <div className="lg:col-span-5 space-y-4 sm:space-y-5">
          <RecentActivity />
          <OutstandingBalances />
        </div>
      </div>

      {/* 5. Bottom Full-Width Card: Recent Expenses */}
      <RecentExpenses />
    </div>
  );
}
