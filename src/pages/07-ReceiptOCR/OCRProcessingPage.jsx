import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AppLayout from '../../components/layout/AppLayout';
import {
  Camera,
  CheckCircle2,
  Loader2,
  Sparkles,
  ArrowRight,
  FileSearch,
  Scan,
  Receipt
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function OCRProcessingPage() {
  const navigate = useNavigate();
  const { receiptFile } = useApp();

  const [step, setStep] = useState(1); // 1: Uploading, 2: Detecting, 3: Reading, 4: Complete
  const [progress, setProgress] = useState(25);

  useEffect(() => {
    // Step 1: Uploading (0 - 800ms)
    const t1 = setTimeout(() => {
      setStep(2);
      setProgress(55);
    }, 700);

    // Step 2: Detecting text and layout (800ms - 1500ms)
    const t2 = setTimeout(() => {
      setStep(3);
      setProgress(85);
    }, 1500);

    // Step 3: Reading items (1500ms - 2300ms)
    const t3 = setTimeout(() => {
      setStep(4);
      setProgress(100);
    }, 2400);

    // Step 4: Auto-navigate to Raw Review after completion
    const t4 = setTimeout(() => {
      navigate('/receipt/raw-review');
    }, 3200);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [navigate]);

  return (
    <AppLayout
      title="Processing Receipt"
      subtitle="Antigravity Smart OCR is extracting line items, currency, and taxes"
      showActions={false}
    >
      <div className="max-w-xl mx-auto space-y-6">
        
        {/* Main Processing Box */}
        <div className="bg-white p-6 sm:p-9 rounded-2xl border border-slate-200 shadow-card space-y-7 text-center">
          
          {/* Scanning Simulation Visual */}
          <div className="relative mx-auto w-64 h-80 rounded-2xl bg-slate-900 border-2 border-indigo-500 overflow-hidden shadow-xl p-4 flex flex-col justify-between font-mono text-[10px] text-slate-300 select-none">
            
            {/* Animated Laser Scan Line */}
            <div className="laser-scan-line"></div>

            {/* Glowing simulated bounding boxes */}
            <div className={`absolute top-10 left-6 right-6 h-6 border ${step >= 2 ? 'border-sky-400 bg-sky-400/20' : 'border-transparent'} rounded transition-all`}></div>
            <div className={`absolute top-24 left-6 right-6 h-12 border ${step >= 3 ? 'border-indigo-400 bg-indigo-400/20' : 'border-transparent'} rounded transition-all`}></div>
            <div className={`absolute bottom-16 left-6 right-6 h-8 border ${step >= 3 ? 'border-emerald-400 bg-emerald-400/20' : 'border-transparent'} rounded transition-all`}></div>

            {/* Receipt text representation */}
            <div className="text-center border-b border-slate-700 pb-2">
              <div className="text-xs font-bold text-white tracking-widest">CEYLON BITES RESTO</div>
              <div className="text-[9px] text-slate-400">PASSARA ROAD, ELLA</div>
            </div>

            <div className="space-y-2 py-3 text-left">
              <div className="flex justify-between">
                <span>MARGHERITA PIZZA</span>
                <span className="text-white">Rs. 1,800</span>
              </div>
              <div className="flex justify-between">
                <span>GINGER BEER (2X)</span>
                <span className="text-white">Rs. 900</span>
              </div>
              <div className="flex justify-between">
                <span>PASTA CARBONARA</span>
                <span className="text-white">Rs. 2,600</span>
              </div>
              <div className="flex justify-between">
                <span>GRILLED CHICKEN</span>
                <span className="text-white">Rs. 3,250</span>
              </div>
              <div className="flex justify-between text-amber-300">
                <span>[SCANNING TAX/DISC]</span>
                <span>Rs. 1,000</span>
              </div>
            </div>

            <div className="border-t border-slate-700 pt-2 flex justify-between font-bold text-white text-xs">
              <span>TOTAL DRAFT</span>
              <span className="text-emerald-400">Rs. 10,500</span>
            </div>
          </div>

          {/* Progress Bar & Status */}
          <div className="space-y-3 max-w-sm mx-auto">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-slate-700">OCR Recognition Progress</span>
              <span className="text-indigo-600">{progress}%</span>
            </div>
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div
                className="bg-indigo-600 h-full rounded-full transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          {/* 4 Pipeline Stages (Matching Storyboard) */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-left space-y-2.5 max-w-sm mx-auto text-xs">
            {/* Stage 1 */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                {step > 1 ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                ) : (
                  <Loader2 className="w-4 h-4 text-indigo-600 animate-spin" />
                )}
                <span className={step >= 1 ? 'font-bold text-slate-800' : 'text-slate-400'}>
                  Uploading & preprocessing image
                </span>
              </div>
              {step > 1 && <span className="text-[10px] text-emerald-600 font-bold">✓ Done</span>}
            </div>

            {/* Stage 2 */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                {step > 2 ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                ) : step === 2 ? (
                  <Loader2 className="w-4 h-4 text-indigo-600 animate-spin" />
                ) : (
                  <div className="w-4 h-4 rounded-full border border-slate-300"></div>
                )}
                <span className={step >= 2 ? 'font-bold text-slate-800' : 'text-slate-400'}>
                  Detecting layout & text blocks
                </span>
              </div>
              {step > 2 && <span className="text-[10px] text-emerald-600 font-bold">✓ Done</span>}
            </div>

            {/* Stage 3 */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                {step > 3 ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                ) : step === 3 ? (
                  <Loader2 className="w-4 h-4 text-indigo-600 animate-spin" />
                ) : (
                  <div className="w-4 h-4 rounded-full border border-slate-300"></div>
                )}
                <span className={step >= 3 ? 'font-bold text-slate-800' : 'text-slate-400'}>
                  Reading items & pricing
                </span>
              </div>
              {step > 3 && <span className="text-[10px] text-emerald-600 font-bold">✓ Done</span>}
            </div>

            {/* Stage 4 */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                {step >= 4 ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                ) : (
                  <div className="w-4 h-4 rounded-full border border-slate-300"></div>
                )}
                <span className={step >= 4 ? 'font-bold text-slate-800' : 'text-slate-400'}>
                  Completed (4 items detected)
                </span>
              </div>
              {step >= 4 && <span className="text-[10px] text-emerald-600 font-bold">✓ Ready</span>}
            </div>
          </div>

          {/* Skip / Manual Continue CTA */}
          <div className="pt-2">
            <button
              onClick={() => navigate('/receipt/raw-review')}
              className="text-xs font-bold text-slate-500 hover:text-indigo-600 transition-colors inline-flex items-center gap-1"
            >
              <span>Skip animation & proceed immediately</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

      </div>
    </AppLayout>
  );
}
