import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CheckCircle,
  CheckCircle2,
  Receipt,
  ArrowRight,
  History,
  LayoutDashboard,
  Share2,
  Download,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function SettlementSuccessPage() {
  const navigate = useNavigate();
  const { recentSettlementReceipt, activeGroup } = useApp();

  const receipt = recentSettlementReceipt || {
    amount: 2500,
    from: 'Chinthani',
    to: 'Kayoothini',
    method: 'Bank Transfer',
    bankName: 'Commercial Bank of Ceylon',
    reference: 'STL-2026-8924',
    date: '18 Oct 2026',
    timestamp: 'Just now'
  };

  return (
    <div className="max-w-lg mx-auto py-6 space-y-6 text-center">
      {/* Success Badge & Animation */}
      <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 shadow-md ring-8 ring-emerald-50 mb-2">
        <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
      </div>

      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
          Settlement Confirmed & Logged
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-3">
          LKR {receipt.amount.toLocaleString()}.00 Settlement Recorded
        </h1>
        <p className="text-sm text-slate-600 mt-2">
          Balances between <strong>{receipt.from}</strong> and <strong>{receipt.to}</strong> are officially cleared in "{activeGroup.name}".
        </p>
      </div>

      {/* Digital Receipt Card */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 text-left space-y-4 relative overflow-hidden">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Receipt className="w-4 h-4 text-indigo-600" />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Settlement Voucher
            </span>
          </div>
          <span className="text-xs font-mono font-bold text-slate-600">
            #{receipt.reference}
          </span>
        </div>

        <div className="space-y-2.5 text-xs">
          <div className="flex justify-between">
            <span className="text-slate-600">Paid By</span>
            <span className="font-bold text-slate-900">{receipt.from}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-600">Received By</span>
            <span className="font-bold text-slate-900">{receipt.to}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-600">Channel</span>
            <span className="font-semibold text-slate-800">
              {receipt.method} {receipt.bankName ? `(${receipt.bankName})` : ''}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-600">Date & Time</span>
            <span className="font-semibold text-slate-800">
              {receipt.date} · {receipt.timestamp}
            </span>
          </div>
          <div className="pt-2 border-t border-slate-100 flex justify-between font-bold text-sm text-slate-900">
            <span>Settled Amount</span>
            <span className="text-emerald-600 font-extrabold">
              LKR {receipt.amount.toLocaleString()}.00
            </span>
          </div>
        </div>

        <div className="pt-2 flex items-center justify-between text-[11px] text-slate-600 border-t border-slate-100">
          <span className="flex items-center gap-1 text-emerald-600 font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" /> Immutable audit record saved
          </span>
          <span>No platform fee</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3 pt-2">
        <button
          onClick={() => navigate('/history')}
          className="w-full py-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-base shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
        >
          <History className="w-5 h-5" />
          <span>View History</span>
          <ArrowRight className="w-4 h-4 ml-0.5" />
        </button>

        <button
          onClick={() => navigate('/dashboard')}
          className="w-full py-3 rounded-xl border border-slate-300 text-slate-700 font-bold hover:bg-slate-50 transition-colors flex items-center justify-center gap-2 text-sm"
        >
          <LayoutDashboard className="w-4 h-4" />
          <span>Return to Dashboard</span>
        </button>
      </div>
    </div>
  );
}
