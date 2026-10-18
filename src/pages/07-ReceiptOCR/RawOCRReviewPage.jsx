import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AppLayout from '../../components/layout/AppLayout';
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
    <AppLayout
      title="Raw OCR Review"
      subtitle="Verify detected text and line items before splitting"
      showActions={false}
    >
      <div className="max-w-3xl mx-auto space-y-6">
        
        {/* Step Indicator */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex items-center justify-between text-xs font-semibold text-slate-500">
          <span className="text-emerald-600 font-bold flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            Upload ✓
          </span>
          <span className="text-slate-300">→</span>
          <span className="text-indigo-600 font-bold flex items-center gap-1.5">
            <span className="w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center text-[10px]">2</span>
            Raw OCR Review
          </span>
          <span className="text-slate-300">→</span>
          <span className="flex items-center gap-1.5">
            <span className="w-5 h-5 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center text-[10px]">3</span>
            Correct
          </span>
          <span className="text-slate-300">→</span>
          <span className="flex items-center gap-1.5">
            <span className="w-5 h-5 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center text-[10px]">4</span>
            Split
          </span>
        </div>

        {/* Flagged Discrepancy Alert Banner */}
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 flex items-start gap-3 shadow-xs">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="text-xs space-y-1">
            <h4 className="font-bold text-amber-950">
              Potential OCR Discrepancy Flagged
            </h4>
            <p className="leading-relaxed">
              Line 5 detected a possible water spot or stain as a <strong>-Rs. 500 Promo Discount</strong>. Also, a handwritten note for <strong>Dessert (Lava Cake Rs. 1,450)</strong> was not transcribed. You can edit both in the next step.
            </p>
          </div>
        </div>

        {/* Two-Column Review Layout: Receipt Details + Detected Line Items */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Left Column: Metadata & Receipt Snapshot */}
          <div className="md:col-span-5 space-y-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-card space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Merchant Info</span>
                <span className="badge-pill badge-success text-[10px]">99.4% Match</span>
              </div>

              <div>
                <h3 className="text-base font-extrabold text-slate-900">{rawOcrData.merchant}</h3>
                <p className="text-xs text-slate-500 mt-0.5">Passara Road, Ella • VAT Registered</p>
                <div className="text-xs text-slate-600 font-semibold mt-2">
                  Scanned from: <span className="font-mono text-indigo-600">{receiptFile.name}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 space-y-2 text-xs">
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
            <div className="bg-slate-900 text-white p-5 rounded-2xl shadow-card space-y-3 font-mono text-xs">
              <div className="text-slate-400 font-sans font-bold uppercase tracking-wider text-[11px]">
                Raw Detected Totals
              </div>
              <div className="space-y-1.5 text-slate-300">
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
              <div className="pt-2 border-t border-slate-700 flex justify-between font-bold text-sm text-white">
                <span>Draft Total:</span>
                <span className="text-emerald-400">LKR 10,500</span>
              </div>
            </div>
          </div>

          {/* Right Column: Line Items Table with Confidence Tags */}
          <div className="md:col-span-7 bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-card space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                Raw Extracted Line Items
              </h3>
              <span className="text-xs text-slate-400 font-semibold">5 Lines Found</span>
            </div>

            <div className="space-y-2.5">
              {rawOcrData.items.map((item, idx) => (
                <div
                  key={item.id}
                  className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 ${
                    item.isFalseDiscount
                      ? 'bg-amber-50/70 border-amber-200'
                      : 'bg-slate-50/70 border-slate-200'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-900 truncate">
                        {item.name}
                      </span>
                      {item.isFalseDiscount && (
                        <span className="px-1.5 py-0.5 rounded-md bg-amber-200 text-amber-900 text-[9px] font-extrabold uppercase">
                          Flagged
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5 flex items-center gap-2">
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
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => navigate('/receipt/upload')}
                className="btn-secondary !py-2.5 !px-4 text-xs font-bold flex items-center gap-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Re-upload</span>
              </button>

              <button
                type="button"
                onClick={() => navigate('/receipt/corrected-review')}
                className="btn-primary !py-2.5 !px-6 text-xs font-bold flex items-center gap-1.5"
              >
                <span>Verify & Correct Discrepancies</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </AppLayout>
  );
}
