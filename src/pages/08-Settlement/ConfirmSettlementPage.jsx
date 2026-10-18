import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Building2,
  AlertTriangle,
  Info,
  Calendar,
  Lock
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function ConfirmSettlementPage() {
  const navigate = useNavigate();
  const {
    activeSettlementTarget,
    recordSettlement,
    activeGroup
  } = useApp();

  const [confirmedExternalPayment, setConfirmedExternalPayment] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const target = activeSettlementTarget || {
    id: 'opt_1',
    from: 'Chinthani',
    to: 'Kayoothini',
    amount: 2500,
    method: 'Bank Transfer',
    bankName: 'Commercial Bank of Ceylon',
    note: 'Weekend in Ella - Smart settlement reduction'
  };

  const handleConfirm = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      recordSettlement({
        ...target,
        timestamp: new Date().toLocaleTimeString(),
        date: '18 Oct 2026'
      });
      setIsSubmitting(false);
      navigate('/settlement/success');
    }, 700);
  };

  return (
    <div className="max-w-xl mx-auto space-y-6">
      {/* Top Header */}
      <div>
        <button
          onClick={() => navigate('/settlement/settle')}
          className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-slate-800 mb-2 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-1.5" /> Back to Edit Details
        </button>
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700">
            Final Step · Verification
          </span>
          <span className="text-xs text-slate-500">Group: {activeGroup.name}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
          Confirm Settlement
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Verify the settlement details before recording it on the group ledger.
        </p>
      </div>

      {/* Confirmation Summary Card */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-8 space-y-6">
        {/* Settlement Flow Card */}
        <div className="text-center p-6 rounded-2xl bg-slate-50 border border-slate-200/70">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
            Payment Summary
          </span>
          <div className="text-3xl sm:text-4xl font-black text-indigo-600 mt-2">
            LKR {target.amount.toLocaleString()}.00
          </div>
          <div className="flex items-center justify-center gap-2 text-sm font-bold text-slate-800 mt-3">
            <span className="px-2.5 py-1 bg-white rounded-lg border border-slate-200 shadow-xs">
              {target.from}
            </span>
            <ArrowRight className="w-4 h-4 text-indigo-600" />
            <span className="px-2.5 py-1 bg-white rounded-lg border border-slate-200 shadow-xs">
              {target.to}
            </span>
          </div>
        </div>

        {/* Transaction Meta Details */}
        <div className="space-y-3 divide-y divide-slate-100 text-sm">
          <div className="flex justify-between py-2.5">
            <span className="text-slate-600">Payment Channel</span>
            <span className="font-bold text-slate-900 flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-indigo-600" />
              {target.method} {target.bankName ? `(${target.bankName})` : ''}
            </span>
          </div>
          <div className="flex justify-between py-2.5">
            <span className="text-slate-600">Applied Group</span>
            <span className="font-bold text-slate-900">{activeGroup.name}</span>
          </div>
          <div className="flex justify-between py-2.5">
            <span className="text-slate-600">Reference / Note</span>
            <span className="font-semibold text-slate-800 text-right max-w-[220px] truncate">
              {target.note || 'Smart settlement reduction'}
            </span>
          </div>
          <div className="flex justify-between py-2.5">
            <span className="text-slate-600">Ledger Impact</span>
            <span className="font-bold text-emerald-600">
              Balances between {target.from} & {target.to} cleared
            </span>
          </div>
        </div>

        {/* Payment Confirmation Checkbox */}
        <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200/80">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={confirmedExternalPayment}
              onChange={(e) => setConfirmedExternalPayment(e.target.checked)}
              className="mt-0.5 w-4 h-4 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500"
            />
            <div className="text-xs text-amber-950 leading-relaxed select-none">
              <strong className="font-bold block text-amber-900">
                Payment already made outside SmartSplit?
              </strong>
              I confirm that funds (cash, online bank transfer, or QR transfer) were directly handed over or transferred to {target.to}.
            </div>
          </label>
        </div>

        {/* Security & Audit note */}
        <div className="flex items-center gap-2 text-xs text-slate-600">
          <ShieldCheck className="w-4 h-4 text-indigo-600 shrink-0" />
          <span>A permanent cryptographic audit record will be logged in Group History.</span>
        </div>

        {/* Confirm Action CTA */}
        <div className="pt-2">
          <button
            type="button"
            onClick={handleConfirm}
            disabled={!confirmedExternalPayment || isSubmitting}
            className="w-full py-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-bold text-base shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                <span>Recording Settlement...</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="w-5 h-5" />
                <span>Confirm Settlement</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
