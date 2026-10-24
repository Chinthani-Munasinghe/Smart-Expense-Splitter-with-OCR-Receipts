import React, { useState } from 'react';
import {
  Calculator,
  Users,
  Copy,
  Check,
  Sparkles,
  ArrowRight,
  Percent,
  Coins,
  Share2
} from 'lucide-react';
import { Link } from 'react-router-dom';

const PRESET_AMOUNTS = [
  { label: 'Dinner', amount: 8500 },
  { label: 'Night Out', amount: 18500 },
  { label: 'Ella Villa', amount: 42500 },
  { label: 'Surf Trip', amount: 65000 },
];

const NAMES = ['Chinthani', 'Kayoothini', 'Ashan', 'Daham', 'Naveen', 'Sanduni', 'Roshan', 'Minoli'];

export default function InteractiveSplitCalculator() {
  const [totalBill, setTotalBill] = useState(18500);
  const [peopleCount, setPeopleCount] = useState(4);
  const [serviceChargeRate, setServiceChargeRate] = useState(10);
  const [isCopied, setIsCopied] = useState(false);

  // Math
  const serviceChargeAmount = Math.round(totalBill * (serviceChargeRate / 100));
  const finalTotal = totalBill + serviceChargeAmount;
  const perPersonShare = Math.round(finalTotal / peopleCount);

  const handleCopySummary = () => {
    const text = `🎉 SmartSplit Settlement Summary:
Total Bill: LKR ${totalBill.toLocaleString()}
Service & Tax (${serviceChargeRate}%): LKR ${serviceChargeAmount.toLocaleString()}
Grand Total: LKR ${finalTotal.toLocaleString()}
Members (${peopleCount}): LKR ${perPersonShare.toLocaleString()} each.
Splitting made simple with SmartSplit!`;

    navigator.clipboard?.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 3000);
  };

  return (
    <section className="py-16 md:py-24 border-b border-slate-100 bg-[#FAFAFE] relative overflow-hidden select-none">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs font-bold">
            <Calculator className="w-3.5 h-3.5 text-emerald-600" />
            <span>Interactive Simulator</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Try splitting a real bill right now
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Drag the slider, tweak the tip, and watch SmartSplit divide costs fairly in Sri Lankan Rupees.
          </p>
        </div>

        {/* Interactive Calculator Box */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl border border-slate-200/90 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          
          {/* Controls Column */}
          <div className="p-6 sm:p-8 lg:col-span-7 space-y-6">
            
            {/* Bill Amount Slider & Input */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Total Bill Amount
                </label>
                <div className="text-xl sm:text-2xl font-black text-indigo-700">
                  LKR {totalBill.toLocaleString()}
                </div>
              </div>

              {/* Slider */}
              <input
                type="range"
                min="1000"
                max="100000"
                step="500"
                value={totalBill}
                onChange={(e) => setTotalBill(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />

              {/* Quick Preset Buttons */}
              <div className="flex items-center gap-2 pt-1 flex-wrap">
                <span className="text-[11px] text-slate-400 font-medium mr-1">Presets:</span>
                {PRESET_AMOUNTS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setTotalBill(preset.amount)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      totalBill === preset.amount
                        ? 'bg-indigo-600 text-white shadow-2xs'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                    }`}
                  >
                    {preset.label} (LKR {preset.amount.toLocaleString()})
                  </button>
                ))}
              </div>
            </div>

            {/* Number of People */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                Number of Friends Sharing
              </label>
              <div className="grid grid-cols-6 gap-2">
                {[2, 3, 4, 5, 6, 8].map((count) => (
                  <button
                    key={count}
                    type="button"
                    onClick={() => setPeopleCount(count)}
                    className={`py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                      peopleCount === count
                        ? 'bg-[#4338CA] text-white shadow-md'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                    }`}
                  >
                    {count}
                  </button>
                ))}
              </div>
            </div>

            {/* Service Charge & Tip */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Service Charge & VAT
                </label>
                <span className="text-xs font-bold text-slate-600">
                  +LKR {serviceChargeAmount.toLocaleString()}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: '0% (None)', value: 0 },
                  { label: '10% (Standard)', value: 10 },
                  { label: '15% (Dining/Gov)', value: 15 },
                ].map((sc) => (
                  <button
                    key={sc.value}
                    type="button"
                    onClick={() => setServiceChargeRate(sc.value)}
                    className={`py-2 px-2 rounded-xl text-xs font-bold transition-all cursor-pointer text-center ${
                      serviceChargeRate === sc.value
                        ? 'bg-emerald-600 text-white shadow-2xs'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                    }`}
                  >
                    {sc.label}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Results Summary Column */}
          <div className="bg-slate-900 text-white p-6 sm:p-8 lg:col-span-5 flex flex-col justify-between space-y-6">
            
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 block">
                FAIR SHARE CALCULATION
              </span>

              {/* Big Per-person Number */}
              <div className="space-y-1">
                <div className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                  LKR {perPersonShare.toLocaleString()}
                </div>
                <span className="text-xs text-slate-400 block">
                  per person · split among {peopleCount} friends
                </span>
              </div>

              {/* Total breakdown */}
              <div className="space-y-2 pt-3 border-t border-slate-800 text-xs">
                <div className="flex justify-between text-slate-400">
                  <span>Base Bill</span>
                  <span className="font-semibold text-slate-200">LKR {totalBill.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Service ({serviceChargeRate}%)</span>
                  <span className="font-semibold text-slate-200">+LKR {serviceChargeAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-200 font-bold pt-1 border-t border-slate-800">
                  <span>Grand Total</span>
                  <span className="text-emerald-400 font-extrabold">LKR {finalTotal.toLocaleString()}</span>
                </div>
              </div>

              {/* Avatar chips breakdown */}
              <div className="space-y-1.5 pt-2">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
                  Friend allocations:
                </span>
                <div className="grid grid-cols-2 gap-1.5 max-h-32 overflow-y-auto pr-1">
                  {Array.from({ length: peopleCount }).map((_, idx) => (
                    <div
                      key={idx}
                      className="p-1.5 rounded-lg bg-slate-800/90 text-[11px] flex items-center justify-between"
                    >
                      <span className="text-slate-300 truncate">{NAMES[idx % NAMES.length]}</span>
                      <span className="font-bold text-white">LKR {perPersonShare.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2 pt-4">
              <button
                type="button"
                onClick={handleCopySummary}
                className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer border border-slate-700 shadow-sm"
              >
                {isCopied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied to WhatsApp format!</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" />
                    <span>Copy WhatsApp Summary</span>
                  </>
                )}
              </button>

              <Link
                to="/signup"
                className="w-full py-2.5 rounded-xl bg-[#4338CA] hover:bg-[#3730A3] text-white text-xs font-bold text-center transition-all flex items-center justify-center gap-1.5 shadow-md"
              >
                <span>Save & Split with Group</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
