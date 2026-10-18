import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Scale,
  Sparkles,
  ArrowRight,
  ArrowUpRight,
  ArrowDownLeft,
  Users,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Info
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { userTotalBalances, settlementOptimizationData } from '../../data/mockData';

export default function BalancesPage() {
  const navigate = useNavigate();
  const { activeGroup } = useApp();
  const [selectedTab, setSelectedTab] = useState('group'); // 'group' or 'all'

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
              Balances & Debts
            </span>
            <span className="text-xs text-slate-500">Group: {activeGroup.name}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            Group Balances
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Track who owes whom and simplify multiple IOUs using Smart Settlement.
          </p>
        </div>

        {/* Primary CTA */}
        <button
          onClick={() => navigate('/settlement/smart')}
          className="px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 self-start sm:self-auto"
        >
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>Smart Settlement</span>
          <ArrowRight className="w-4 h-4 ml-0.5" />
        </button>
      </div>

      {/* Global Net Balance Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
              You are Owed
            </span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <ArrowDownLeft className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-emerald-600 mt-2">
            + LKR {userTotalBalances.owedToYou.toLocaleString()}
          </div>
          <p className="text-xs text-slate-600 mt-1">
            From 2 group members across active trips
          </p>
          <div className="absolute -bottom-6 -right-6 w-20 h-20 bg-emerald-500/5 rounded-full pointer-events-none"></div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
              You Owe
            </span>
            <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-rose-600 mt-2">
            - LKR {userTotalBalances.youOwe.toLocaleString()}
          </div>
          <p className="text-xs text-slate-600 mt-1">
            To Ashan for Villa reservation
          </p>
          <div className="absolute -bottom-6 -right-6 w-20 h-20 bg-rose-500/5 rounded-full pointer-events-none"></div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-indigo-200 shadow-sm relative overflow-hidden bg-indigo-50/20">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-700">
              Your Net Balance
            </span>
            <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center">
              <Scale className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-indigo-700 mt-2">
            + LKR {userTotalBalances.netBalance.toLocaleString()}
          </div>
          <p className="text-xs text-slate-600 mt-1">
            Overall positive standing across all groups
          </p>
          <div className="absolute -bottom-6 -right-6 w-20 h-20 bg-indigo-600/5 rounded-full pointer-events-none"></div>
        </div>
      </div>

      {/* Smart Settlement Promo Banner */}
      <div className="rounded-2xl p-5 bg-gradient-to-r from-indigo-900 to-indigo-950 text-white shadow-md relative overflow-hidden">
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" /> Debt Simplification Ready
            </div>
            <h3 className="text-lg font-bold text-white">
              7 individual debts can be reduced to just 3 payments
            </h3>
            <p className="text-xs text-indigo-200 max-w-xl">
              Eliminate circular transfers like A owes B and B owes C. Everyone settles their exact net share with zero math headaches.
            </p>
          </div>
          <button
            onClick={() => navigate('/settlement/smart')}
            className="px-5 py-2.5 rounded-xl bg-white text-indigo-900 hover:bg-indigo-50 font-bold text-xs shadow-sm flex items-center justify-center gap-1.5 shrink-0 transition-all"
          >
            <span>Preview Optimized Plan</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Current Raw Debts in Group */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Individual Debts in "{activeGroup.name}"
            </h2>
            <p className="text-xs text-slate-600">
              Direct obligation breakdown before debt simplification
            </p>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
            {settlementOptimizationData.beforeDebts.length} Unoptimized Debts
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {settlementOptimizationData.beforeDebts.map(debt => (
            <div
              key={debt.id}
              className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/70 px-2 rounded-xl transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="flex items-center -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-slate-200 text-slate-700 font-bold flex items-center justify-center text-xs ring-2 ring-white">
                    {debt.from[0]}
                  </div>
                  <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center text-xs ring-2 ring-white">
                    {debt.to[0]}
                  </div>
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                    <span>{debt.from}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-600" />
                    <span>{debt.to}</span>
                  </div>
                  <div className="text-xs text-slate-600">{debt.note}</div>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-4">
                <div className="text-right">
                  <div className="text-sm font-extrabold text-slate-900">
                    LKR {debt.amount.toLocaleString()}
                  </div>
                  <div className="text-[11px] text-slate-600">Direct obligation</div>
                </div>

                <button
                  onClick={() => navigate('/settlement/settle')}
                  className="px-3 py-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 rounded-lg border border-indigo-200 transition-colors"
                >
                  Settle
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA to Smart Settlement */}
      <div className="flex justify-end pt-2">
        <button
          onClick={() => navigate('/settlement/smart')}
          className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 text-center"
        >
          <span>Continue to Smart Settlement</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
