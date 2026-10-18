import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import AppLayout from '../../components/layout/AppLayout';
import {
  Users,
  Plus,
  Camera,
  Scale,
  Sparkles,
  Receipt,
  Calendar,
  ArrowRight,
  ChevronRight,
  TrendingUp,
  CreditCard
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function GroupOverviewPage() {
  const { groupId } = useParams();
  const { groups, expenses, allMembers } = useApp();

  const group = groups.find(g => g.id === groupId) || groups[0];
  const groupExpenses = expenses.filter(e => e.groupId === group.id || group.id === 'weekend-in-ella');

  const membersInGroup = allMembers.filter(m => group.members.includes(m.id));

  // Member balance calculations for Weekend in Ella
  const memberBalances = [
    { memberId: 'usr_chinthani', name: 'Chinthani (You)', paid: 42500, share: 35000, balance: 7500, isOwed: true },
    { memberId: 'usr_ashan', name: 'Ashan Perera', paid: 16000, share: 20200, balance: -4200, isOwed: false },
    { memberId: 'usr_kayoothini', name: 'Kayoothini Sivanantham', paid: 12500, share: 13750, balance: -1250, isOwed: false },
    { memberId: 'usr_daham', name: 'Daham Bandara', paid: 3500, share: 5550, balance: -2050, isOwed: false }
  ];

  return (
    <AppLayout
      title={group.name}
      subtitle={`${group.category} • ${group.membersCount} Members • Currency: LKR`}
    >
      <div className="space-y-8">
        
        {/* GROUP HERO HEADER CARD */}
        <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-card">
          {/* Cover Image */}
          <div className="h-44 sm:h-56 w-full relative">
            <img
              src={group.coverImage}
              alt={group.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/30 to-transparent"></div>
            
            {/* Overlay Info */}
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 text-white flex flex-col sm:flex-row items-start sm:items-end justify-between gap-3">
              <div>
                <span className="badge-pill bg-white/20 backdrop-blur-md text-white border border-white/30 text-[10px] mb-1.5">
                  {group.category}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">{group.name}</h2>
                <p className="text-xs text-slate-200 mt-1 max-w-md">{group.description}</p>
              </div>

              <div className="flex items-center gap-2">
                <Link
                  to="/receipt/upload"
                  className="btn-primary !py-2 !px-4 text-xs font-bold shadow-lg"
                >
                  <Camera className="w-3.5 h-3.5" />
                  <span>Scan Receipt</span>
                </Link>
                <Link
                  to="/expenses/add"
                  className="btn-secondary !py-2 !px-4 text-xs font-bold text-slate-900 bg-white"
                >
                  <Plus className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Add Expense</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Group Financial Metrics Strip */}
          <div className="p-5 sm:p-6 grid grid-cols-2 sm:grid-cols-4 gap-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Group Total</span>
              <div className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-0.5">
                LKR {group.totalExpense.toLocaleString()}
              </div>
              <span className="text-[10px] text-slate-500 font-medium">14 recorded expenses</span>
            </div>

            <div className="pt-3 sm:pt-0 sm:pl-4">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">You Paid</span>
              <div className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-0.5">
                LKR {group.yourPaid.toLocaleString()}
              </div>
              <span className="text-[10px] text-emerald-600 font-medium">Highest group payer</span>
            </div>

            <div className="pt-3 sm:pt-0 sm:pl-4">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Your Share</span>
              <div className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-0.5">
                LKR {group.yourShare.toLocaleString()}
              </div>
              <span className="text-[10px] text-slate-500 font-medium">Calculated consumption</span>
            </div>

            <div className="pt-3 sm:pt-0 sm:pl-4">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Your Net Balance</span>
              <div className="text-xl sm:text-2xl font-extrabold text-emerald-600 mt-0.5">
                +LKR {group.yourNetBalance.toLocaleString()}
              </div>
              <span className="text-[10px] text-emerald-700 font-medium">You are owed in this group</span>
            </div>
          </div>
        </div>

        {/* MEMBERS BALANCE BREAKDOWN */}
        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-card space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900 tracking-tight">Member Balances</h3>
              <p className="text-xs text-slate-500">Live individual balances for {group.name}</p>
            </div>
            <Link
              to="/settlement/smart"
              className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Smart Settle</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {memberBalances.map(mb => (
              <div
                key={mb.memberId}
                className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900 truncate">{mb.name}</span>
                  <span className={`text-xs font-extrabold ${mb.balance >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {mb.balance >= 0 ? `+LKR ${mb.balance.toLocaleString()}` : `-LKR ${Math.abs(mb.balance).toLocaleString()}`}
                  </span>
                </div>
                <div className="text-[11px] text-slate-500 flex justify-between">
                  <span>Paid: {mb.paid.toLocaleString()}</span>
                  <span>Share: {mb.share.toLocaleString()}</span>
                </div>
                <div className="text-[10px] font-semibold text-slate-400">
                  {mb.balance >= 0 ? 'Owed to member' : 'Owes to group'}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* EXPENSES FOR THIS GROUP */}
        <div className="bg-white p-5 sm:p-7 rounded-2xl border border-slate-200 shadow-card space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold text-slate-900 tracking-tight">Group Expenses ({groupExpenses.length})</h3>
              <p className="text-xs text-slate-500">All recorded receipts, dining, and travel activities</p>
            </div>

            <div className="flex items-center gap-2">
              <Link
                to="/receipt/upload"
                className="btn-primary !py-2 !px-3.5 text-xs font-bold"
              >
                <Camera className="w-4 h-4" />
                <span>Scan Receipt</span>
              </Link>
            </div>
          </div>

          {/* Expenses list */}
          <div className="divide-y divide-slate-100">
            {groupExpenses.map(expense => (
              <div
                key={expense.id}
                className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/70 -mx-3 px-3 rounded-xl transition-colors"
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
                          ✓ OCR Verified
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5 flex items-center gap-2 flex-wrap">
                      <span>Paid by {expense.paidByName}</span>
                      <span>•</span>
                      <span>{expense.category}</span>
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
                    View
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
