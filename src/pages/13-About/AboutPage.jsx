import React from 'react';
import { Info, Sparkles, CheckCircle2 } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="page-container max-w-4xl mx-auto py-8 px-4">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-xl bg-teal-50 flex items-center justify-center text-teal-600">
          <Info size={24} />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">About SmartSplit</h1>
          <p className="text-sm text-slate-500">
            Split bills fairly — scan the receipt, we do the math.
          </p>
        </div>
      </div>

      <div className="card p-6 mb-6">
        <h2 className="text-lg font-semibold text-slate-800 mb-2 flex items-center gap-2">
          <Sparkles size={18} className="text-teal-600" />
          What is Smart Expense Splitter?
        </h2>
        <p className="text-slate-600 leading-relaxed">
          SmartSplit is a modern expense-sharing web application that lets groups track shared expenses,
          upload receipt photos with automated OCR item recognition, and calculate optimal settlement balances
          with minimum transaction debts.
        </p>
      </div>

      <div className="card p-6">
        <h2 className="text-lg font-semibold text-slate-800 mb-4">Key Features</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { title: 'Groups & Members', desc: 'Easily organize housemates, trips, and dining groups.' },
            { title: 'AI Receipt OCR', desc: 'Upload receipt images to automatically extract line items, taxes, and totals.' },
            { title: 'Item-by-Item Splitting', desc: 'Assign individual items to specific people with equal, percentage, or custom shares.' },
            { title: 'Smart Debt Simplification', desc: 'Calculates the fewest payments needed to settle all debts.' },
            { title: 'Full Settlement History', desc: 'Track payments and view detailed split summaries with LKR currency support.' },
          ].map((feature, i) => (
            <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-slate-50 border border-slate-100">
              <CheckCircle2 size={18} className="text-teal-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-slate-800 text-sm">{feature.title}</p>
                <p className="text-xs text-slate-500 mt-0.5">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
