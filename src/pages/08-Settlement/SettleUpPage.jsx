import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CreditCard,
  Building2,
  Banknote,
  Smartphone,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  ShieldCheck,
  Info,
  DollarSign,
  UserCheck
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function SettleUpPage() {
  const navigate = useNavigate();
  const { activeSettlementTarget, setActiveSettlementTarget, activeGroup } = useApp();

  const target = activeSettlementTarget || {
    id: 'opt_1',
    from: 'Chinthani',
    to: 'Kayoothini',
    amount: 2500,
    method: 'Bank Transfer',
    note: 'Final settlement via Smart Optimization'
  };

  const [amount, setAmount] = useState(target.amount);
  const [paymentMethod, setPaymentMethod] = useState(target.method || 'Bank Transfer');
  const [bankName, setBankName] = useState('Commercial Bank of Ceylon');
  const [note, setNote] = useState('Weekend in Ella - Smart settlement reduction');

  const paymentMethods = [
    {
      id: 'Bank Transfer',
      label: 'Bank Transfer',
      desc: 'Commercial Bank, Sampath, HNB',
      icon: Building2
    },
    {
      id: 'Cash',
      label: 'Cash in Hand',
      desc: 'Physical paper notes settled in person',
      icon: Banknote
    },
    {
      id: 'FriMi / Genie',
      label: 'Sri Lankan QR / Wallet',
      desc: 'FriMi, Genie, or LankaQR scan',
      icon: Smartphone
    }
  ];

  const handleProceed = (e) => {
    e.preventDefault();
    setActiveSettlementTarget({
      ...target,
      amount: Number(amount),
      method: paymentMethod,
      bankName: paymentMethod === 'Bank Transfer' ? bankName : null,
      note
    });
    navigate('/settlement/confirm');
  };

  return (
    <div className="max-w-2xl mx-auto space-y-4 sm:space-y-5">
      {/* Top Header */}
      <div>
        <button
          onClick={() => navigate('/settlement/smart')}
          className="inline-flex items-center text-xs sm:text-sm font-medium text-slate-500 hover:text-slate-800 mb-1 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5 mr-1.5" /> Back to Optimizer
        </button>
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
            Payment Recording
          </span>
          <span className="text-xs text-slate-500">Group: {activeGroup.name}</span>
        </div>
        <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-0.5">
          Settle Up Payment
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
          Record a payment made to settle your outstanding balance.
        </p>
      </div>

      {/* Main Settlement Form Card */}
      <form onSubmit={handleProceed} className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs p-4 sm:p-5 md:p-6 space-y-4">
        {/* Recipient & Payer Badge */}
        <div className="p-3 sm:p-3.5 rounded-xl bg-slate-50 border border-slate-200/70 flex items-center justify-between gap-3 sm:gap-4">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center text-xs sm:text-sm shadow-2xs">
              {target.from[0]}
            </div>
            <div>
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-600 block">
                Payer (You)
              </span>
              <span className="text-xs sm:text-sm font-bold text-slate-900">{target.from}</span>
            </div>
          </div>

          <div className="flex items-center justify-center w-7 h-7 rounded-full bg-white border border-slate-200 text-slate-600">
            <ArrowRight className="w-3.5 h-3.5" />
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 text-right">
            <div>
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-600 block">
                Recipient
              </span>
              <span className="text-xs sm:text-sm font-bold text-slate-900">{target.to}</span>
            </div>
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center text-xs sm:text-sm shadow-2xs">
              {target.to[0]}
            </div>
          </div>
        </div>

        {/* Amount Input */}
        <div>
          <label className="block text-[11px] sm:text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Settlement Amount (LKR)
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-600 font-extrabold text-base">
              LKR
            </div>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full pl-14 pr-3.5 py-2.5 sm:py-3 text-xl sm:text-2xl font-extrabold text-slate-900 bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 transition-all"
              required
              min="1"
            />
          </div>
          <span className="text-[11px] text-slate-600 mt-1 block">
            Suggested by Smart Settlement algorithm for complete balance resolution.
          </span>
        </div>

        {/* Payment Method Selector */}
        <div>
          <label className="block text-[11px] sm:text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
            How was or will this be paid?
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {paymentMethods.map(m => {
              const Icon = m.icon;
              const isSelected = paymentMethod === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setPaymentMethod(m.id)}
                  className={`p-2.5 sm:p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'border-indigo-600 bg-indigo-50/50 ring-2 ring-indigo-600/20'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 mb-1.5 ${
                      isSelected ? 'text-indigo-600' : 'text-slate-500'
                    }`}
                  />
                  <div className="text-xs font-bold text-slate-900">{m.label}</div>
                  <div className="text-[10px] text-slate-600 mt-0.5 leading-tight">{m.desc}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bank Selection if Bank Transfer */}
        {paymentMethod === 'Bank Transfer' && (
          <div>
            <label className="block text-[11px] sm:text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
              Select Bank / Channel
            </label>
            <select
              value={bankName}
              onChange={(e) => setBankName(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs sm:text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
            >
              <option value="Commercial Bank of Ceylon">Commercial Bank of Ceylon (ComBank)</option>
              <option value="Sampath Bank">Sampath Bank PLC</option>
              <option value="Hatton National Bank">Hatton National Bank (HNB)</option>
              <option value="Nations Trust Bank">Nations Trust Bank (NTB)</option>
              <option value="Bank of Ceylon">Bank of Ceylon (BOC)</option>
            </select>
          </div>
        )}

        {/* Note input */}
        <div>
          <label className="block text-[11px] sm:text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
            Reference / Note (Optional)
          </label>
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="e.g. Ella weekend dinner settlement"
            className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
          />
        </div>

        {/* Note Notice */}
        <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200/80 flex items-start gap-2.5">
          <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
          <p className="text-xs text-amber-900 leading-relaxed">
            SmartSplit records this transaction on the shared ledger. No actual money will be deducted from your bank accounts here.
          </p>
        </div>

        {/* Submit Button */}
        <div className="pt-1">
          <button
            type="submit"
            className="w-full py-2.5 sm:py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm shadow-xs hover:shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Review & Mark as Settled</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  );
}
