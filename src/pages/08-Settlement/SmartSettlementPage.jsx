import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Zap,
  TrendingDown,
  Scale,
  Users,
  ShieldCheck,
  ChevronRight,
  ArrowRightLeft
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { settlementOptimizationData } from '../../data/mockData';

export default function SmartSettlementPage() {
  const navigate = useNavigate();
  const {
    activeGroup,
    settlements,
    setActiveSettlementTarget
  } = useApp();

  const [activeTab, setActiveTab] = useState('optimized'); // 'optimized' or 'original'

  const handleSelectTransferToSettle = (transfer) => {
    setActiveSettlementTarget(transfer);
    navigate('/settlement/settle');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Top Header & Breadcrumbs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <button
            onClick={() => navigate('/balances')}
            className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-slate-800 mb-2 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-1.5" /> Back to Balances
          </button>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 flex items-center gap-1 font-bold">
              <Sparkles className="w-3.5 h-3.5" /> AI Debt Simplification
            </span>
            <span className="text-xs text-slate-500">Group: {activeGroup.name}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            Smart Settlement Optimizer
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            We compressed 7 convoluted group IOUs down to 3 direct transfers with zero change to net balances.
          </p>
        </div>

        {/* Primary CTA */}
        <button
          onClick={() => handleSelectTransferToSettle(settlements[0])}
          className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 self-start sm:self-auto"
        >
          <span>Settle Up</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Before / After Impact Hero Metric */}
      <div className="bg-gradient-to-r from-indigo-900 via-slate-900 to-indigo-950 rounded-2xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          <div className="text-center md:text-left">
            <div className="text-xs uppercase tracking-wider text-indigo-300 font-bold mb-1">
              Before Simplification
            </div>
            <div className="text-3xl sm:text-4xl font-black text-rose-300">
              7 Obligations
            </div>
            <p className="text-xs text-indigo-200 mt-1">
              Tangled circular debts between 4 roommates
            </p>
          </div>

          <div className="flex flex-col items-center justify-center">
            <div className="w-12 h-12 rounded-full bg-indigo-800/80 border border-indigo-700/80 flex items-center justify-center text-amber-400 my-1">
              <ArrowRight className="w-6 h-6 rotate-90 md:rotate-0" />
            </div>
            <span className="text-xs font-bold text-emerald-400 mt-1">
              57% fewer transactions
            </span>
          </div>

          <div className="text-center md:text-right">
            <div className="text-xs uppercase tracking-wider text-emerald-300 font-bold mb-1">
              After SmartSplit Optimization
            </div>
            <div className="text-3xl sm:text-4xl font-black text-emerald-400">
              3 Payments
            </div>
            <p className="text-xs text-indigo-200 mt-1">
              Exact same net balances, zero unnecessary transfers
            </p>
          </div>
        </div>
      </div>

      {/* Optimized Payments List */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div>
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Zap className="w-5 h-5 text-indigo-600" />
              Recommended Settlement Payments (3 Direct Transfers)
            </h2>
            <p className="text-xs text-slate-600">
              Select any transfer below to mark it as settled or transfer funds directly.
            </p>
          </div>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
            100% Balanced
          </span>
        </div>

        <div className="space-y-3">
          {settlements.map((transfer, idx) => {
            const isSettled = transfer.status === 'Settled';
            return (
              <div
                key={transfer.id}
                className={`p-4 sm:p-5 rounded-xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  isSettled
                    ? 'border-emerald-200 bg-emerald-50/20'
                    : 'border-slate-200/90 bg-white hover:border-indigo-300 shadow-xs'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-700 font-extrabold flex items-center justify-center text-sm shrink-0">
                    0{idx + 1}
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-extrabold text-slate-900">
                        {transfer.from}
                      </span>
                      <ArrowRight className="w-4 h-4 text-slate-600" />
                      <span className="text-sm font-extrabold text-slate-900">
                        {transfer.to}
                      </span>
                      {transfer.from === 'Chinthani' && (
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-indigo-100 text-indigo-800">
                          Your Transfer
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-slate-600 mt-0.5">
                      Suggested method: <strong>{transfer.method}</strong> · {transfer.note}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4">
                  <div className="text-right">
                    <div className="text-lg font-extrabold text-slate-900">
                      LKR {transfer.amount.toLocaleString()}.00
                    </div>
                    <div className="text-[11px] text-slate-600">
                      {isSettled ? (
                        <span className="text-emerald-600 font-bold flex items-center gap-1 justify-end">
                          <CheckCircle2 className="w-3 h-3" /> Settled
                        </span>
                      ) : (
                        'Ready to settle'
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelectTransferToSettle(transfer)}
                    disabled={isSettled}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                      isSettled
                        ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                        : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs'
                    }`}
                  >
                    <span>{isSettled ? 'Recorded' : 'Settle Up'}</span>
                    {!isSettled && <ArrowRight className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Comparison Drawer / Accordion */}
      <div className="bg-slate-50 rounded-2xl border border-slate-200/80 p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Scale className="w-4 h-4 text-indigo-600" />
            <h3 className="text-sm font-bold text-slate-900">
              Why does this equal the exact same net amounts?
            </h3>
          </div>
          <span className="text-xs font-semibold text-slate-500">
            Graph Theory Algorithm
          </span>
        </div>
        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
          SmartSplit models payments as a flow network. By eliminating internal loops (e.g. Chinthani pays Ashan, who pays Daham, who pays Chinthani), the net balance for every single person remains identical while eliminating 4 redundant wire transfers.
        </p>
      </div>

      {/* Action Footer */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-200">
        <button
          type="button"
          onClick={() => navigate('/balances')}
          className="w-full sm:w-auto px-5 py-3 rounded-xl border border-slate-300 text-slate-700 font-bold hover:bg-slate-50 transition-colors text-center"
        >
          Back to Balances
        </button>

        <button
          type="button"
          onClick={() => handleSelectTransferToSettle(settlements[0])}
          className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 text-center"
        >
          <span>Continue with Transfer #1 (LKR 2,500)</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
