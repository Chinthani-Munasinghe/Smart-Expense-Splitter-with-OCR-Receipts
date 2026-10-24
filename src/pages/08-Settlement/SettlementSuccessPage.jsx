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
    <div className="max-w-md mx-auto py-3 sm:py-5 space-y-4 text-center">
      {/* Success Badge & Animation */}
      <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-emerald-100 text-emerald-600 shadow-2xs ring-6 ring-emerald-50 mb-1">
        <CheckCircle2 className="w-7 h-7 sm:w-8 sm:h-8 stroke-[2.5]" />
      </div>

      <div>
        <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
          Settlement Confirmed & Logged
        </span>
        <h1 className="text-xl sm:text-2xl font-black text-slate-900 mt-2">
          LKR {receipt.amount.toLocaleString()}.00 Settlement Recorded
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 mt-1">
          Balances between <strong>{receipt.from}</strong> and <strong>{receipt.to}</strong> are officially cleared in "{activeGroup.name}".
        </p>
      </div>

      {/* Digital Receipt Card */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-4 sm:p-5 text-left space-y-3 relative overflow-hidden">
        <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Receipt className="w-4 h-4 text-indigo-600" />
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-700">
              Settlement Voucher
            </span>
          </div>
          <span className="text-xs font-mono font-bold text-slate-600">
            #{receipt.reference}
          </span>
        </div>

        <div className="space-y-2 text-xs">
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
          <div className="pt-2 border-t border-slate-100 flex justify-between font-bold text-xs sm:text-sm text-slate-900">
            <span>Settled Amount</span>
            <span className="text-emerald-600 font-extrabold">
              LKR {receipt.amount.toLocaleString()}.00
            </span>
          </div>
        </div>

        <div className="pt-1.5 flex items-center justify-between text-[11px] text-slate-600 border-t border-slate-100">
          <span className="flex items-center gap-1 text-emerald-600 font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" /> Immutable audit record saved
          </span>
          <span>No platform fee</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-2.5 pt-1">
        <button
          onClick={() => navigate('/history')}
          className="w-full py-2.5 sm:py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm shadow-xs hover:shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <History className="w-4 h-4" />
          <span>View History</span>
          <ArrowRight className="w-3.5 h-3.5 ml-0.5" />
        </button>

        <button
          onClick={() => navigate('/dashboard')}
          className="w-full py-2 sm:py-2.5 rounded-xl border border-slate-300 text-slate-700 font-bold hover:bg-slate-50 transition-colors flex items-center justify-center gap-2 text-xs sm:text-sm cursor-pointer"
        >
          <LayoutDashboard className="w-4 h-4" />
          <span>Return to Dashboard</span>
        </button>
      </div>
    </div>
  );
}
