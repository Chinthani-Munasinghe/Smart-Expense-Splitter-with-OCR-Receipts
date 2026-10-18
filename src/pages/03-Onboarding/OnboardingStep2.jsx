import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Check, Sparkles, Receipt, Users2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function OnboardingStep2() {
  const navigate = useNavigate();
  const { onboardingData, setOnboardingData } = useApp();

  const [currency, setCurrency] = useState(onboardingData.currency || 'LKR');
  const [splitMode, setSplitMode] = useState(onboardingData.splitMode || 'Smart Itemized Split (Receipt OCR)');

  const currencies = [
    { code: 'LKR', name: 'Sri Lankan Rupee', symbol: 'Rs. / LKR', isDefault: true },
    { code: 'USD', name: 'US Dollar', symbol: '$' },
    { code: 'EUR', name: 'Euro', symbol: '€' },
    { code: 'GBP', name: 'British Pound', symbol: '£' }
  ];

  const handleContinue = () => {
    setOnboardingData(prev => ({ ...prev, currency, splitMode }));
    navigate('/onboarding/3');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-xl w-full mx-auto space-y-8">
        
        {/* Progress Header */}
        <div>
          <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
            <span>Onboarding • Step 2 of 3</span>
            <span className="text-indigo-600">66%</span>
          </div>
          <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
            <div className="bg-indigo-600 h-full w-2/3 rounded-full transition-all duration-300"></div>
          </div>
        </div>

        {/* Content Card */}
        <div className="bg-white p-6 sm:p-9 rounded-2xl border border-slate-200 shadow-card space-y-7">
          <div>
            <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">Preferences</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
              Currency & Split Method
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1.5 leading-relaxed">
              Default application currency is set to LKR. You can choose how group expenses are split by default.
            </p>
          </div>

          {/* Currency Selection */}
          <div className="space-y-3">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
              Preferred Currency
            </label>
            <div className="grid grid-cols-2 gap-3">
              {currencies.map(c => {
                const isSelected = currency === c.code;
                return (
                  <div
                    key={c.code}
                    onClick={() => setCurrency(c.code)}
                    className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-50/60 ring-2 ring-indigo-600/10'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div>
                      <div className="text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
                        <span>{c.code}</span>
                        {c.isDefault && (
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                            Default
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-slate-500">{c.name}</div>
                    </div>
                    {isSelected && <Check className="w-4 h-4 text-indigo-600" />}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Split Mode Selection */}
          <div className="space-y-3">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
              Default Split Mode
            </label>

            {/* Smart Itemized */}
            <div
              onClick={() => setSplitMode('Smart Itemized Split (Receipt OCR)')}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                splitMode.includes('Itemized')
                  ? 'border-indigo-600 bg-indigo-50/50 ring-2 ring-indigo-600/10'
                  : 'border-slate-200 hover:border-slate-300 bg-white'
              }`}
            >
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                  <Receipt className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-slate-900">Smart Itemized Split (Recommended)</h4>
                    <span className="badge-pill badge-indigo text-[10px]">OCR Powered</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    Upload or snap paper receipts. Items are detected automatically and assigned to only the friends who consumed them.
                  </p>
                </div>
              </div>
            </div>

            {/* Equal Split */}
            <div
              onClick={() => setSplitMode('Equal Split')}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                splitMode === 'Equal Split'
                  ? 'border-indigo-600 bg-indigo-50/50 ring-2 ring-indigo-600/10'
                  : 'border-slate-200 hover:border-slate-300 bg-white'
              }`}
            >
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center shrink-0 mt-0.5">
                  <Users2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Equal Split</h4>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    Split every group expense uniformly among all group members in 1 click.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex items-center gap-3">
            <button
              onClick={() => navigate('/onboarding/1')}
              className="btn-secondary !py-3.5 text-sm font-bold flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <button
              onClick={handleContinue}
              className="btn-primary flex-1 !py-3.5 text-sm font-bold flex items-center justify-center gap-2"
            >
              <span>Continue to Step 3</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
