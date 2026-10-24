import React from 'react';
import { Info, Sparkles, CheckCircle2 } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-4 sm:space-y-5">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center text-teal-600 shrink-0">
          <Info size={20} />
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">About SmartSplit</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Split bills fairly — scan the receipt, we do the math.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-4 sm:p-5">
        <h2 className="text-sm sm:text-base font-semibold text-slate-800 mb-1.5 flex items-center gap-2">
          <Sparkles size={16} className="text-teal-600" />
          What is Smart Expense Splitter?
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          SmartSplit is a modern expense-sharing web application that lets groups track shared expenses,
          upload receipt photos with automated OCR item recognition, and calculate optimal settlement balances
          with minimum transaction debts.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-4 sm:p-5">
        <h2 className="text-sm sm:text-base font-semibold text-slate-800 mb-3">Key Features</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
          {[
            { title: 'Groups & Members', desc: 'Easily organize housemates, trips, and dining groups.' },
            { title: 'AI Receipt OCR', desc: 'Upload receipt images to automatically extract line items, taxes, and totals.' },
            { title: 'Item-by-Item Splitting', desc: 'Assign individual items to specific people with equal, percentage, or custom shares.' },
            { title: 'Smart Debt Simplification', desc: 'Calculates the fewest payments needed to settle all debts.' },
            { title: 'Full Settlement History', desc: 'Track payments and view detailed split summaries with LKR currency support.' },
          ].map((feature, i) => (
            <div key={i} className="flex items-start gap-2.5 p-2.5 sm:p-3 rounded-xl bg-slate-50 border border-slate-100">
              <CheckCircle2 size={16} className="text-teal-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-slate-800 text-xs sm:text-sm">{feature.title}</p>
                <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
