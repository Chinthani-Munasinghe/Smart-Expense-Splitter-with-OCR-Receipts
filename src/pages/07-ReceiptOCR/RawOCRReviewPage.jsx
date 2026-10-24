import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  FileText,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Receipt,
  Scan,
  Edit3
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function RawOCRReviewPage() {
  const navigate = useNavigate();
  const { rawOcrData, receiptFile } = useApp();

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* 1. Header & Step Indicator */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <button
            onClick={() => navigate('/receipt/upload')}
            className="inline-flex items-center text-xs font-semibold text-slate-500 hover:text-slate-800 mb-1 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 mr-1" /> Back to Upload
          </button>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Raw OCR Review
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Verify detected text, merchant information, and raw line items before splitting.
          </p>
        </div>

        {/* Step Indicator */}
        <div className="bg-white px-3.5 py-1.5 rounded-xl border border-slate-200/90 shadow-2xs flex items-center gap-2 text-xs font-semibold text-slate-500 self-start sm:self-auto select-none">
          <span className="text-emerald-600 font-bold flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            Upload ✓
          </span>
          <span className="text-slate-300">→</span>
          <span className="text-indigo-600 font-bold flex items-center gap-1">
            <span className="w-4.5 h-4.5 rounded-full bg-indigo-600 text-white flex items-center justify-center text-[10px]">2</span>
            Raw Review
          </span>
          <span className="text-slate-300">→</span>
          <span className="flex items-center gap-1 text-slate-400">
            <span className="w-4.5 h-4.5 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center text-[10px]">3</span>
            Correct
          </span>
          <span className="text-slate-300">→</span>
          <span className="flex items-center gap-1 text-slate-400">
            <span className="w-4.5 h-4.5 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center text-[10px]">4</span>
            Split
          </span>
        </div>
      </div>

      {/* Flagged Discrepancy Alert Banner */}
      <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 flex items-start gap-2.5 shadow-2xs">
        <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <div className="text-xs space-y-0.5">
          <h2 className="font-bold text-amber-950 text-xs">
            Potential OCR Discrepancy Flagged
          </h2>
          <p className="leading-relaxed text-[11px] text-amber-900">
            Line 5 detected a possible water spot or stain as a <strong>-Rs. 500 Promo Discount</strong>. Also, a handwritten note for <strong>Dessert (Lava Cake Rs. 1,450)</strong> was not transcribed. You can edit both in the next step.
          </p>
        </div>
      </div>

      {/* Two-Column Review Layout: Receipt Details + Detected Line Items */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Column: Metadata & Financial Snapshot (~42%) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-2xs space-y-3.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Merchant Info</span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#E6F9F0] text-[#0A854C] text-[10px] font-bold">
                99.4% Match
              </span>
            </div>

            <div>
              <h3 className="text-sm font-extrabold text-slate-900">{rawOcrData.merchant}</h3>
              <p className="text-[11px] text-slate-400 mt-0.5">Passara Road, Ella • VAT Registered</p>
              <div className="text-[11px] text-slate-600 font-semibold mt-1.5">
                Scanned from: <span className="font-mono text-indigo-600">{receiptFile.name}</span>
              </div>
            </div>

            <div className="pt-2.5 border-t border-slate-100 space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Date Detected:</span>
                <span className="font-bold text-slate-800">{rawOcrData.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Currency:</span>
                <span className="font-bold text-slate-800">LKR (Sri Lanka)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Items Detected:</span>
                <span className="font-bold text-slate-800">{rawOcrData.items.length} lines</span>
              </div>
            </div>
          </div>

          {/* Financial Overview Card */}
          <div className="bg-slate-900 text-white p-4 sm:p-5 rounded-2xl shadow-md space-y-2.5 font-mono text-xs">
            <div className="text-slate-400 font-sans font-bold uppercase tracking-wider text-[10px]">
              Raw Detected Totals
            </div>
            <div className="space-y-1 text-slate-300">
              <div className="flex justify-between">
                <span>Detected Items:</span>
                <span>LKR 8,550</span>
              </div>
              <div className="flex justify-between">
                <span>Tax & Service:</span>
                <span>LKR 1,000</span>
              </div>
              <div className="flex justify-between text-amber-400">
                <span>False Discount:</span>
                <span>-LKR 500</span>
              </div>
            </div>
            <div className="pt-2 border-t border-slate-700 flex justify-between font-bold text-xs sm:text-sm text-white">
              <span>Draft Total:</span>
              <span className="text-emerald-400">LKR 10,500</span>
            </div>
          </div>
        </div>

        {/* Right Column: Line Items Table with Confidence Tags (~58%) */}
        <div className="lg:col-span-7 bg-white p-4 sm:p-5 md:p-6 rounded-2xl border border-slate-200/90 shadow-2xs space-y-3.5">
          <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Raw Extracted Line Items
            </h3>
            <span className="text-[11px] text-slate-400 font-semibold">{rawOcrData.items.length} Lines Found</span>
          </div>

          <div className="space-y-2">
            {rawOcrData.items.map((item) => (
              <div
                key={item.id}
                className={`p-3 rounded-xl border flex items-center justify-between gap-3 ${
                  item.isFalseDiscount
                    ? 'bg-amber-50/70 border-amber-200'
                    : 'bg-slate-50/70 border-slate-200/80'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-slate-900 truncate">
                      {item.name}
                    </span>
                    {item.isFalseDiscount && (
                      <span className="px-1.5 py-0.5 rounded-md bg-amber-200 text-amber-900 text-[9px] font-extrabold uppercase">
                        Flagged
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5 flex items-center gap-2">
                    <span>Qty: {item.qty}</span>
                    <span>•</span>
                    <span className="text-emerald-700 font-semibold">{item.confidence}% Match</span>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div className={`text-xs font-extrabold ${item.price < 0 ? 'text-amber-700' : 'text-slate-900'}`}>
                    {item.price < 0 ? `-Rs. ${Math.abs(item.price).toLocaleString()}` : `Rs. ${item.price.toLocaleString()}`}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA to Step 13: Corrected Review */}
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => navigate('/receipt/upload')}
              className="px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold transition-all shadow-2xs flex items-center gap-1 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Re-upload</span>
            </button>

            <button
              type="button"
              onClick={() => navigate('/receipt/corrected-review')}
              className="px-4 sm:px-5 py-2.5 rounded-xl bg-[#4338CA] hover:bg-[#3730A3] active:bg-[#2F278A] text-white text-xs sm:text-sm font-bold shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <span>Verify & Correct Discrepancies</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
