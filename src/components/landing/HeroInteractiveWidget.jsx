import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Layers,
  Check,
  ArrowRight,
  Sparkles,
  Zap,
  RefreshCw,
  CreditCard,
  Building2,
  Users,
  CheckCircle2,
  X,
  Smartphone,
  Send
} from 'lucide-react';

const SCENARIOS = {
  ella: {
    id: 'ella',
    name: 'Weekend in Ella',
    membersCount: 4,
    totalSpent: 'Rs. 42,500',
    owed: '+Rs. 7,500',
    owedSubtitle: '2 friends owe you',
    owe: '-Rs. 2,850',
    oweSubtitle: '1 payment pending',
    members: [
      { name: 'Chinthani', amount: 'Rs. 4,050', isUser: true },
      { name: 'Kayoothini', amount: 'Rs. 3,750', isUser: false },
      { name: 'Ashan', amount: 'Rs. 4,200', isUser: false },
    ],
    compressedDebts: [
      { from: 'Ashan', to: 'Chinthani', amount: 'Rs. 4,200' },
      { from: 'Kayoothini', to: 'Chinthani', amount: 'Rs. 2,500' },
      { from: 'Chinthani', to: 'Daham', amount: 'Rs. 800' }
    ],
    uncompressedDebts: [
      { from: 'Ashan', to: 'Kayoothini', amount: 'Rs. 1,450' },
      { from: 'Kayoothini', to: 'Ashan', amount: 'Rs. 600' },
      { from: 'Ashan', to: 'Chinthani', amount: 'Rs. 2,750' },
      { from: 'Chinthani', to: 'Ashan', amount: 'Rs. 1,200' },
      { from: 'Kayoothini', to: 'Chinthani', amount: 'Rs. 3,100' },
      { from: 'Daham', to: 'Kayoothini', amount: 'Rs. 950' },
      { from: 'Chinthani', to: 'Daham', amount: 'Rs. 1,750' }
    ],
    summaryBadge: '7 debts compressed to 3 payments'
  },
  mirissa: {
    id: 'mirissa',
    name: 'Mirissa Beach & Seafood',
    membersCount: 5,
    totalSpent: 'Rs. 31,800',
    owed: '+Rs. 11,200',
    owedSubtitle: '3 friends owe you',
    owe: '-Rs. 1,400',
    oweSubtitle: 'To Kayoothini for cab',
    members: [
      { name: 'Chinthani', amount: 'Rs. 6,200', isUser: true },
      { name: 'Kayoothini', amount: 'Rs. 5,800', isUser: false },
      { name: 'Ashan', amount: 'Rs. 7,400', isUser: false },
    ],
    compressedDebts: [
      { from: 'Ashan', to: 'Chinthani', amount: 'Rs. 6,800' },
      { from: 'Naveen', to: 'Chinthani', amount: 'Rs. 4,400' },
      { from: 'Chinthani', to: 'Kayoothini', amount: 'Rs. 1,400' }
    ],
    uncompressedDebts: [
      { from: 'Ashan', to: 'Naveen', amount: 'Rs. 2,100' },
      { from: 'Naveen', to: 'Ashan', amount: 'Rs. 950' },
      { from: 'Ashan', to: 'Chinthani', amount: 'Rs. 4,700' },
      { from: 'Kayoothini', to: 'Naveen', amount: 'Rs. 1,600' },
      { from: 'Naveen', to: 'Chinthani', amount: 'Rs. 3,450' },
      { from: 'Sanduni', to: 'Kayoothini', amount: 'Rs. 2,800' },
      { from: 'Chinthani', to: 'Kayoothini', amount: 'Rs. 1,400' },
      { from: 'Sanduni', to: 'Chinthani', amount: 'Rs. 1,650' }
    ],
    summaryBadge: '8 debts compressed to 3 payments'
  },
  flat: {
    id: 'flat',
    name: 'Colombo Apartment 4B',
    membersCount: 3,
    totalSpent: 'Rs. 115,000',
    owed: '+Rs. 38,330',
    owedSubtitle: 'From 2 roommates',
    owe: 'Rs. 0',
    oweSubtitle: 'All rent cleared',
    members: [
      { name: 'Chinthani', amount: 'Rs. 38,330', isUser: true },
      { name: 'Kayoothini', amount: 'Rs. 38,330', isUser: false },
      { name: 'Ashan', amount: 'Rs. 38,340', isUser: false },
    ],
    compressedDebts: [
      { from: 'Kayoothini', to: 'Chinthani', amount: 'Rs. 19,165' },
      { from: 'Ashan', to: 'Chinthani', amount: 'Rs. 19,165' }
    ],
    uncompressedDebts: [
      { from: 'Kayoothini', to: 'Chinthani', amount: 'Rs. 25,000' },
      { from: 'Chinthani', to: 'Kayoothini', amount: 'Rs. 5,835' },
      { from: 'Ashan', to: 'Chinthani', amount: 'Rs. 22,000' },
      { from: 'Chinthani', to: 'Ashan', amount: 'Rs. 2,835' },
      { from: 'Ashan', to: 'Kayoothini', amount: 'Rs. 1,500' }
    ],
    summaryBadge: '5 circular bills compressed to 2 direct'
  }
};

export default function HeroInteractiveWidget() {
  const [activeScenarioId, setActiveScenarioId] = useState('ella');
  const [isCompressed, setIsCompressed] = useState(true);
  const [settleModalOpen, setSettleModalOpen] = useState(false);
  const [settledSuccess, setSettledSuccess] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('Sampath Bank');
  const [toastMessage, setToastMessage] = useState(null);

  const scenario = SCENARIOS[activeScenarioId];

  const handleSimulateSettle = () => {
    setSettledSuccess(true);
    setTimeout(() => {
      setSettledSuccess(false);
      setSettleModalOpen(false);
      showToast('✓ Rs. 2,850 settled via ' + selectedPaymentMethod + '! Group balance updated.');
    }, 1200);
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  return (
    <div className="relative mx-auto max-w-md lg:max-w-none select-none">
      {/* Ambient background glow orbs */}
      <div className="glow-orb glow-orb-indigo w-72 h-72 -top-12 -right-8 animate-pulse-glow" />
      <div className="glow-orb glow-orb-purple w-64 h-64 -bottom-10 -left-10 animate-pulse-glow" style={{ animationDelay: '2s' }} />

      {/* Floating Badges (interactive & eye-catching) */}
      <div className="hidden sm:flex items-center gap-2 absolute -top-5 -left-6 z-20 px-3 py-1.5 rounded-xl glass-pill text-xs font-semibold text-slate-800 animate-float-slow shadow-lg border border-slate-200/80">
        <span className="flex h-2 w-2 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>
        <span className="text-[11px] font-bold text-slate-700">AI Receipt OCR:</span>
        <span className="text-[11px] text-emerald-600 font-extrabold">0.8s scanned</span>
      </div>

      <div className="hidden sm:flex items-center gap-2 absolute -bottom-5 -right-4 z-20 px-3 py-1.5 rounded-xl glass-pill text-xs font-semibold text-slate-800 animate-float-reverse shadow-lg border border-slate-200/80">
        <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
        <span className="text-[11px] font-bold text-slate-700">Debt Optimizer:</span>
        <span className="text-[11px] text-indigo-600 font-extrabold">-60% transfers</span>
      </div>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 z-40 bg-slate-900 text-white text-xs font-bold py-2 px-4 rounded-full shadow-2xl flex items-center gap-2 border border-slate-700 whitespace-nowrap">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Glassmorphic Interactive Card */}
      <div className="relative z-10 bg-white/95 backdrop-blur-xl rounded-2xl border border-slate-200 shadow-2xl p-5 sm:p-6 space-y-4 transition-all">
        
        {/* Interactive Scenario Selector Pills */}
        <div className="flex items-center justify-between pb-2 border-b border-slate-100 gap-1.5">
          <div className="flex items-center gap-1.5">
            <div className="w-6 h-6 rounded-lg bg-[#4338CA] text-white flex items-center justify-center shadow-xs">
              <Layers className="w-3.5 h-3.5" />
            </div>
            <span className="text-xs font-extrabold text-slate-900 tracking-tight">smartsplit</span>
          </div>

          <div className="flex items-center gap-1 bg-slate-100/80 p-0.5 rounded-lg text-[10px] font-semibold text-slate-600">
            <button
              onClick={() => setActiveScenarioId('ella')}
              className={`px-2 py-0.5 rounded-md transition-all ${
                activeScenarioId === 'ella'
                  ? 'bg-white text-indigo-700 font-bold shadow-2xs'
                  : 'hover:text-slate-900'
              }`}
            >
              🌴 Ella
            </button>
            <button
              onClick={() => setActiveScenarioId('mirissa')}
              className={`px-2 py-0.5 rounded-md transition-all ${
                activeScenarioId === 'mirissa'
                  ? 'bg-white text-indigo-700 font-bold shadow-2xs'
                  : 'hover:text-slate-900'
              }`}
            >
              🍕 Mirissa
            </button>
            <button
              onClick={() => setActiveScenarioId('flat')}
              className={`px-2 py-0.5 rounded-md transition-all ${
                activeScenarioId === 'flat'
                  ? 'bg-white text-indigo-700 font-bold shadow-2xs'
                  : 'hover:text-slate-900'
              }`}
            >
              🏠 Flat
            </button>
          </div>
        </div>

        {/* Greeting with Live Status indicator */}
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-1.5">
              <span>Good evening, Chinthani</span>
              <span className="animate-bounce">👋</span>
            </h3>
            <span className="text-[11px] text-slate-400">Interactive live preview · Click anything to test</span>
          </div>
          <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50/90 border border-indigo-100 px-2.5 py-0.5 rounded-full inline-flex items-center gap-1">
            <Check className="w-3 h-3 text-indigo-600" />
            <span>Verified</span>
          </span>
        </div>

        {/* Two Balance Boxes (You are owed / You owe) */}
        <div className="grid grid-cols-2 gap-3">
          {/* You are owed */}
          <div className="p-3 rounded-xl bg-emerald-50/40 border border-emerald-100 hover:border-emerald-200 transition-colors">
            <span className="text-[11px] font-semibold text-slate-500 block">
              You are owed
            </span>
            <div className="text-lg font-black text-[#16A34A] mt-0.5 tracking-tight">
              {scenario.owed}
            </div>
            <span className="text-[10px] text-slate-400 block mt-0.5 font-medium">
              {scenario.owedSubtitle}
            </span>
          </div>

          {/* You owe */}
          <div className="p-3 rounded-xl bg-rose-50/40 border border-rose-100 hover:border-rose-200 transition-colors">
            <span className="text-[11px] font-semibold text-slate-500 block">
              You owe
            </span>
            <div className="text-lg font-black text-[#DC2626] mt-0.5 tracking-tight">
              {scenario.owe}
            </div>
            <span className="text-[10px] text-slate-400 block mt-0.5 font-medium">
              {scenario.oweSubtitle}
            </span>
          </div>
        </div>

        {/* Active Group Box with Interactive Debt Compression Toggle */}
        <div className="p-3.5 rounded-xl border border-slate-100 bg-slate-50/50 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-slate-900 flex items-center gap-1">
              <span>{scenario.name}</span>
              <span className="text-slate-400 font-normal">· {scenario.membersCount} members</span>
            </span>
            <span className="font-extrabold text-slate-900">
              {scenario.totalSpent}
            </span>
          </div>

          {/* Member chips row */}
          <div className="grid grid-cols-3 gap-1.5 text-center">
            {scenario.members.map((m, idx) => (
              <div
                key={idx}
                className={`p-1.5 rounded-lg text-[10px] transition-all border ${
                  m.isUser
                    ? 'bg-indigo-50/80 border-indigo-200 text-indigo-900'
                    : 'bg-white border-slate-200/70 text-slate-800'
                }`}
              >
                <span className="text-slate-400 block truncate text-[9px] font-semibold">
                  {m.name} {m.isUser ? '(You)' : ''}
                </span>
                <span className="font-bold block mt-0.5">{m.amount}</span>
              </div>
            ))}
          </div>

          {/* Interactive Debt Compression Toggle */}
          <div className="space-y-2 pt-1">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                {isCompressed ? '✨ Smart Debt Graph (Optimized)' : '⚠️ Tangled Debt Graph (Raw IOUs)'}
              </span>
              <button
                type="button"
                onClick={() => setIsCompressed(!isCompressed)}
                className="text-[10px] font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 bg-white px-2 py-0.5 rounded-md border border-slate-200 shadow-2xs hover:bg-slate-50 transition-all cursor-pointer"
              >
                <RefreshCw className="w-2.5 h-2.5" />
                <span>{isCompressed ? 'Show raw 7 debts' : 'Compress debts'}</span>
              </button>
            </div>

            {/* Banner button */}
            <button
              type="button"
              onClick={() => setIsCompressed(!isCompressed)}
              className={`w-full p-2 rounded-lg text-[11px] font-bold text-center flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                isCompressed
                  ? 'bg-[#E6F9F0] text-[#0A854C] hover:bg-[#d5f7e6] border border-emerald-200/60'
                  : 'bg-amber-50 text-amber-800 hover:bg-amber-100 border border-amber-200'
              }`}
            >
              {isCompressed ? (
                <>
                  <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>{scenario.summaryBadge} (Click to toggle)</span>
                </>
              ) : (
                <>
                  <span className="text-xs">⚠️</span>
                  <span>7 circular payments needed! Click to simplify</span>
                </>
              )}
            </button>

            {/* Dynamic debt lines preview */}
            <div className="space-y-1 pt-1 max-h-24 overflow-y-auto">
              {(isCompressed ? scenario.compressedDebts : scenario.uncompressedDebts.slice(0, 4)).map((debt, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between text-[10px] px-2 py-1 rounded bg-white border border-slate-100"
                >
                  <span className="text-slate-600 font-medium">
                    {debt.from} <span className="text-indigo-500 font-bold">→</span> {debt.to}
                  </span>
                  <span className="font-extrabold text-slate-900">{debt.amount}</span>
                </div>
              ))}
              {!isCompressed && (
                <span className="text-[9px] text-center text-slate-400 block italic">
                  + 3 more circular transactions without SmartSplit
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Card Bottom Actions (Interactive) */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          <Link
            to="/balances"
            className="py-2.5 rounded-xl bg-[#4338CA] hover:bg-[#3730A3] text-white text-xs font-bold text-center transition-all shadow-md hover:shadow-indigo-500/25 flex items-center justify-center gap-1.5"
          >
            <span>View Balance</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
          <button
            type="button"
            onClick={() => setSettleModalOpen(true)}
            className="py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-xs font-bold text-center transition-all flex items-center justify-center gap-1.5 shadow-2xs hover:border-slate-300 cursor-pointer"
          >
            <CreditCard className="w-3.5 h-3.5 text-indigo-600" />
            <span>Settle Up Demo</span>
          </button>
        </div>
      </div>

      {/* Interactive Settlement Modal Demo */}
      {settleModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 animate-in fade-in">
          <div className="bg-white rounded-2xl max-w-sm w-full p-5 space-y-4 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <CreditCard className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Instant Settlement</h4>
                  <span className="text-[10px] text-slate-400">One-tap Sri Lankan Bank Transfer</span>
                </div>
              </div>
              <button
                onClick={() => setSettleModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Recipient & Amount */}
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
              <span className="text-[11px] text-slate-500 font-medium">Paying to:</span>
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-slate-900">Ashan (Weekend in Ella)</span>
                <span className="text-base font-black text-rose-600">Rs. 2,850</span>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-1.5">
              <span className="text-xs font-bold text-slate-700">Choose Settlement Channel</span>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {['Sampath Bank', 'Commercial Bank', 'FriMi / QR', 'Cash in Person'].map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setSelectedPaymentMethod(method)}
                    className={`p-2.5 rounded-xl border text-left text-[11px] font-semibold transition-all cursor-pointer ${
                      selectedPaymentMethod === method
                        ? 'border-indigo-600 bg-indigo-50/80 text-indigo-700'
                        : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    {method}
                  </button>
                ))}
              </div>
            </div>

            {/* Confirm button */}
            <button
              type="button"
              disabled={settledSuccess}
              onClick={handleSimulateSettle}
              className="w-full py-3 rounded-xl bg-[#4338CA] hover:bg-[#3730A3] text-white text-xs font-bold transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              {settledSuccess ? (
                <>
                  <Check className="w-4 h-4 animate-bounce" />
                  <span>Transfer Verified!</span>
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  <span>Confirm Rs. 2,850 via {selectedPaymentMethod}</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
