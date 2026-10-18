import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import AppLayout from '../../components/layout/AppLayout';
import {
  TrendingUp,
  TrendingDown,
  Scale,
  Camera,
  Plus,
  Sparkles,
  Users,
  Receipt,
  ArrowRight,
  ArrowUpRight,
  ArrowDownLeft,
  ChevronRight,
  Calendar,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function DashboardPage() {
  const { user, groups, expenses, allMembers } = useApp();
  const [filterCategory, setFilterCategory] = useState('All');

  // Filtered expenses
  const filteredExpenses = filterCategory === 'All'
    ? expenses
    : expenses.filter(e => e.category === filterCategory);

  return (
    <AppLayout
      title={`Good afternoon, ${user.shortName} 👋`}
      subtitle="Here's a live breakdown of your shared trip expenses and balances in LKR."
    >
      <div className="space-y-8">
        
        {/* BALANCE SUMMARY METRIC CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6">
          {/* Net Balance */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-card flex flex-col justify-between relative overflow-hidden">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Net Balance</span>
              <span className="badge-pill badge-indigo text-[11px]">
                <Scale className="w-3.5 h-3.5" /> Overall Positive
              </span>
            </div>
            <div>
              <div className="text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
                +LKR 4,650
              </div>
              <p className="text-xs text-slate-500 mt-1 font-medium">
                You are in positive standing across all groups
              </p>
            </div>
          </div>

          {/* You Are Owed */}
          <div className="bg-white p-6 rounded-2xl border border-emerald-100 shadow-card flex flex-col justify-between relative overflow-hidden bg-gradient-to-br from-white to-emerald-50/30">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider">You are owed</span>
              <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <ArrowDownLeft className="w-4 h-4" />
              </div>
            </div>
            <div>
              <div className="text-3xl lg:text-4xl font-extrabold text-emerald-600 tracking-tight">
                +LKR 7,500
              </div>
              <p className="text-xs text-emerald-700 font-medium mt-1">
                From Kayoothini & Ashan (Weekend in Ella)
              </p>
            </div>
          </div>

          {/* You Owe */}
          <div className="bg-white p-6 rounded-2xl border border-rose-100 shadow-card flex flex-col justify-between relative overflow-hidden bg-gradient-to-br from-white to-rose-50/30">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-rose-800 uppercase tracking-wider">You owe</span>
              <div className="w-8 h-8 rounded-full bg-rose-100 text-rose-700 flex items-center justify-center">
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </div>
            <div>
              <div className="text-3xl lg:text-4xl font-extrabold text-rose-600 tracking-tight">
                -LKR 2,850
              </div>
              <p className="text-xs text-rose-700 font-medium mt-1">
                To Daham Bandara
              </p>
            </div>
          </div>
        </div>

        {/* QUICK ACTIONS BAR */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          <Link
            to="/receipt/upload"
            className="p-4 rounded-2xl bg-indigo-600 text-white shadow-md shadow-indigo-600/20 hover:bg-indigo-700 transition-all flex flex-col items-center sm:items-start justify-center gap-2 text-center sm:text-left group"
          >
            <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Camera className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold flex items-center gap-1.5 justify-center sm:justify-start">
                <span>Scan Receipt</span>
                <span className="text-[10px] bg-white text-indigo-700 font-extrabold px-1.5 py-0.2 rounded-full">OCR</span>
              </div>
              <p className="text-[11px] text-indigo-100 hidden sm:block">Upload & auto-extract items</p>
            </div>
          </Link>

          <Link
            to="/expenses/add"
            className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-indigo-400 hover:shadow-card transition-all flex flex-col items-center sm:items-start justify-center gap-2 text-center sm:text-left group"
          >
            <div className="w-9 h-9 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Plus className="w-5 h-5 text-indigo-600" />
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900">Add Expense</div>
              <p className="text-[11px] text-slate-500 hidden sm:block">Manual or receipt split</p>
            </div>
          </Link>

          <Link
            to="/settlement/smart"
            className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-indigo-400 hover:shadow-card transition-all flex flex-col items-center sm:items-start justify-center gap-2 text-center sm:text-left group"
          >
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900">Smart Settle</div>
              <p className="text-[11px] text-slate-500 hidden sm:block">Simplify 7 debts to 3</p>
            </div>
          </Link>

          <Link
            to="/groups/create"
            className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-indigo-400 hover:shadow-card transition-all flex flex-col items-center sm:items-start justify-center gap-2 text-center sm:text-left group"
          >
            <div className="w-9 h-9 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Users className="w-5 h-5 text-indigo-600" />
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900">Create Group</div>
              <p className="text-[11px] text-slate-500 hidden sm:block">Trip, house, dinner</p>
            </div>
          </Link>
        </div>

        {/* SMART SETTLEMENT OPTIMIZATION NOTIFICATION BANNER */}
        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-indigo-900 via-indigo-950 to-slate-900 text-white shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/30 border border-indigo-400/40 flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
              <Sparkles className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <h4 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
                <span>Smart Settlement Optimization Available</span>
                <span className="badge-pill bg-indigo-500/40 text-indigo-200 border border-indigo-400/30 text-[10px]">
                  66% Reduction
                </span>
              </h4>
              <p className="text-xs text-indigo-200 mt-0.5">
                7 original member obligations can be cut to 3 direct payments without altering anyone's net balance.
              </p>
            </div>
          </div>

          <Link
            to="/settlement/smart"
            className="btn-secondary !py-2.5 !px-4 text-xs font-bold text-slate-900 shrink-0 self-stretch sm:self-auto text-center"
          >
            <span>Review & Settle Up</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1 inline" />
          </Link>
        </div>

        {/* ACTIVE GROUPS CARDS */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-900 tracking-tight">Active Groups</h3>
              <p className="text-xs text-slate-500">Shared groups and current trip balances</p>
            </div>
            <Link to="/groups/create" className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
              <span>+ New Group</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {groups.map(group => (
              <div
                key={group.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-card p-5 sm:p-6 space-y-4 hover:border-slate-300 transition-all"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="badge-pill badge-indigo text-[10px] mb-2">{group.category}</span>
                    <h4 className="text-base font-bold text-slate-900 tracking-tight">{group.name}</h4>
                    <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{group.description}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-[11px] text-slate-400 font-semibold block">Total Spent</span>
                    <span className="text-base font-extrabold text-slate-900">
                      LKR {group.totalExpense.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Balance pill inside group */}
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-slate-500 block text-[11px]">Your Share / Balance:</span>
                    <span className="font-bold text-slate-800">Paid: LKR {group.yourPaid.toLocaleString()}</span>
                  </div>
                  <div className="text-right">
                    <span className={`text-sm font-extrabold ${group.yourNetBalance >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {group.yourNetBalance >= 0 ? `+LKR ${group.yourNetBalance.toLocaleString()}` : `-LKR ${Math.abs(group.yourNetBalance).toLocaleString()}`}
                    </span>
                    <span className="block text-[10px] text-slate-400">
                      {group.yourNetBalance >= 0 ? 'You are owed' : 'You owe'}
                    </span>
                  </div>
                </div>

                {/* Footer link & avatars */}
                <div className="flex items-center justify-between pt-1 border-t border-slate-100">
                  <div className="flex -space-x-2">
                    {group.members.slice(0, 4).map((mId, i) => {
                      const m = allMembers.find(mem => mem.id === mId) || { shortName: 'M' };
                      return (
                        <div
                          key={i}
                          title={m.shortName}
                          className="w-7 h-7 rounded-full bg-indigo-100 text-indigo-700 font-bold border-2 border-white flex items-center justify-center text-[10px]"
                        >
                          {m.shortName[0]}
                        </div>
                      );
                    })}
                    <span className="pl-3 text-xs text-slate-500 font-medium self-center">
                      {group.membersCount} members
                    </span>
                  </div>

                  <Link
                    to={`/groups/${group.id}`}
                    className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
                  >
                    <span>View Overview</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RECENT EXPENSES SECTION */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-5 sm:p-7 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold text-slate-900 tracking-tight">Recent Expenses</h3>
              <p className="text-xs text-slate-500">Itemized bills and trip expenses across groups</p>
            </div>

            {/* Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
              {['All', 'Food & Dining', 'Transportation', 'Groceries'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setFilterCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                    filterCategory === cat
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Expenses List */}
          <div className="divide-y divide-slate-100">
            {filteredExpenses.map(expense => (
              <div
                key={expense.id}
                className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/60 -mx-3 px-3 rounded-xl transition-colors"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0 mt-0.5">
                    {expense.hasReceipt ? (
                      <Receipt className="w-5 h-5 text-indigo-600" />
                    ) : (
                      <Calendar className="w-5 h-5 text-slate-500" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Link
                        to={`/expenses/${expense.id}`}
                        className="text-sm font-bold text-slate-900 hover:text-indigo-600 truncate"
                      >
                        {expense.title}
                      </Link>
                      {expense.hasReceipt && (
                        <span className="badge-pill badge-indigo text-[10px]">
                          ✓ OCR Scanned
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5 flex items-center gap-2 flex-wrap">
                      <span>{expense.paidByName} paid</span>
                      <span>•</span>
                      <span>{expense.groupName}</span>
                      <span>•</span>
                      <span>{expense.date}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0 pl-13 sm:pl-0">
                  <div className="text-left sm:text-right">
                    <div className="text-sm sm:text-base font-extrabold text-slate-900">
                      LKR {expense.amount.toLocaleString()}
                    </div>
                    <div className="text-[11px] text-slate-400 font-medium">
                      {expense.status}
                    </div>
                  </div>

                  <Link
                    to={`/expenses/${expense.id}`}
                    className="btn-secondary !py-1.5 !px-3 text-xs font-bold text-slate-700"
                  >
                    Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </AppLayout>
  );
}
