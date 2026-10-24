import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  UploadCloud,
  FileText,
  Camera,
  CheckCircle2,
  Trash2,
  RefreshCw,
  ArrowRight,
  Sparkles,
  Info,
  Check,
  ShieldCheck
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function ReceiptUploadPage() {
  const navigate = useNavigate();
  const { receiptFile, setReceiptFile } = useApp();

  const [selectedImage, setSelectedImage] = useState(receiptFile.previewUrl || null);
  const [fileName, setFileName] = useState(receiptFile.name || 'ceylon-bites-08oct.jpg');
  const [fileSize, setFileSize] = useState(receiptFile.size || '1.8 MB');
  const [isSample, setIsSample] = useState(true);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const preview = URL.createObjectURL(file);
      setSelectedImage(preview);
      setFileName(file.name);
      setFileSize(`${(file.size / (1024 * 1024)).toFixed(1)} MB`);
      setIsSample(false);

      setReceiptFile({
        name: file.name,
        size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
        previewUrl: preview,
        isSample: false
      });
    }
  };

  const handleUseSample = () => {
    setSelectedImage(null);
    setFileName('ceylon-bites-08oct.jpg');
    setFileSize('1.8 MB');
    setIsSample(true);

    setReceiptFile({
      name: 'ceylon-bites-08oct.jpg',
      size: '1.8 MB',
      previewUrl: null,
      isSample: true
    });
  };

  const handleProcess = () => {
    navigate('/receipt/processing');
  };

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* 1. Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Upload Receipt
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Smart OCR parses dishes, prices, and tax directly from receipt photos.
          </p>
        </div>

        {/* Step Indicator Pill Bar */}
        <div className="bg-white px-3.5 py-1.5 rounded-xl border border-slate-200/90 shadow-2xs flex items-center gap-2 text-xs font-semibold text-slate-500 self-start sm:self-auto select-none">
          <span className="text-indigo-600 font-bold flex items-center gap-1">
            <span className="w-4.5 h-4.5 rounded-full bg-indigo-600 text-white flex items-center justify-center text-[10px]">1</span>
            Upload
          </span>
          <span className="text-slate-300">→</span>
          <span className="flex items-center gap-1 text-slate-400">
            <span className="w-4.5 h-4.5 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center text-[10px]">2</span>
            Scan & Review
          </span>
          <span className="text-slate-300">→</span>
          <span className="flex items-center gap-1 text-slate-400">
            <span className="w-4.5 h-4.5 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center text-[10px]">3</span>
            Assign
          </span>
          <span className="text-slate-300">→</span>
          <span className="flex items-center gap-1 text-slate-400">
            <span className="w-4.5 h-4.5 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center text-[10px]">4</span>
            Split
          </span>
        </div>
      </div>

      {/* 2. Responsive Two-Column Layout (Desktop: 7 cols / 5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Column: Drag & Drop Upload Zone (~58%) */}
        <div className="lg:col-span-7 bg-white p-4 sm:p-5 md:p-6 rounded-2xl border border-slate-200/90 shadow-2xs space-y-4">
          <div>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[10px] font-bold mb-1">
              <Camera className="w-3 h-3" /> OCR Scanner
            </span>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight">
              Select or Drop Receipt Photo
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Supports JPEG, PNG, HEIC, and PDF. High-contrast images yield highest OCR accuracy.
            </p>
          </div>

          {/* Interactive Drag & Drop Box */}
          <div className="relative border-2 border-dashed border-indigo-200 hover:border-indigo-400 bg-indigo-50/20 hover:bg-indigo-50/40 rounded-xl p-5 sm:p-6 text-center transition-all cursor-pointer group">
            <input
              type="file"
              accept="image/*,.pdf"
              onChange={handleFileChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            />
            
            <div className="flex flex-col items-center justify-center space-y-2">
              <div className="w-11 h-11 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center group-hover:scale-110 transition-transform shadow-2xs">
                <UploadCloud className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                  Click to select photo or drag and drop here
                </span>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  JPG, PNG, HEIC up to 10MB
                </p>
              </div>
            </div>
          </div>

          {/* Preset Sample Notice */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs">
            <div className="flex items-center gap-2 text-slate-700">
              <Info className="w-4 h-4 text-indigo-600 shrink-0" />
              <span className="text-[11px] sm:text-xs">Or test immediately with the Ceylon Bites Ella receipt:</span>
            </div>
            <button
              type="button"
              onClick={handleUseSample}
              className="font-bold text-indigo-600 hover:text-indigo-700 underline text-xs shrink-0 cursor-pointer"
            >
              Use Sample
            </button>
          </div>

          {/* Action CTAs */}
          <div className="pt-2 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold transition-all shadow-2xs cursor-pointer"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={handleProcess}
              className="flex-1 px-4 py-2.5 rounded-xl bg-[#4338CA] hover:bg-[#3730A3] active:bg-[#2F278A] text-white text-xs sm:text-sm font-bold shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Process Receipt with Smart OCR</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right Column: Receipt Preview & Digital Receipt Card (~42%) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-2xs space-y-3.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center">
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-slate-900 truncate max-w-[180px] sm:max-w-xs">{fileName}</h3>
                  <p className="text-[10px] text-slate-400 font-medium">
                    {fileSize} • {isSample ? 'Pre-loaded Sample' : 'Selected from Device'}
                  </p>
                </div>
              </div>

              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#E6F9F0] text-[#0A854C] text-[10px] font-bold">
                <CheckCircle2 className="w-3 h-3 stroke-[2.2]" /> Ready to Scan
              </span>
            </div>

            {/* Visual Receipt Representation */}
            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200/80 font-mono text-xs space-y-2">
              <div className="text-center font-bold text-slate-900 text-xs pb-1 border-b border-dashed border-slate-200">
                *** CEYLON BITES - ELLA RESTO ***
              </div>
              <div className="flex justify-between text-[10px] text-slate-500">
                <span>Passara Rd, Ella</span>
                <span>VAT-2026-904812</span>
              </div>
              <div className="flex justify-between text-[10px] text-slate-500">
                <span>Date: 18/10/2026 20:42</span>
                <span>Bill #4910</span>
              </div>
              <div className="py-1 border-y border-dashed border-slate-200 space-y-1 text-slate-700 text-[11px]">
                <div className="flex justify-between">
                  <span>1x Margherita Pizza</span>
                  <span>Rs. 1,800</span>
                </div>
                <div className="flex justify-between">
                  <span>2x Ginger Beer</span>
                  <span>Rs. 900</span>
                </div>
                <div className="flex justify-between">
                  <span>1x Pasta Carbonara</span>
                  <span>Rs. 2,600</span>
                </div>
                <div className="flex justify-between">
                  <span>1x Grilled Chicken</span>
                  <span>Rs. 3,250</span>
                </div>
              </div>
              <div className="flex justify-between font-bold text-slate-900 pt-0.5 text-xs">
                <span>Detected Bill Draft</span>
                <span className="text-[#4338CA]">Rs. 10,500</span>
              </div>
            </div>
          </div>

          {/* Smart OCR Accuracy Tips */}
          <div className="p-3.5 rounded-xl bg-[#EDE9FE]/70 border border-[#DDD6FE] text-xs text-[#4338CA] space-y-1">
            <div className="font-bold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Smart Optical Scanning</span>
            </div>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              Our vision engine automatically extracts item names, discounts, service charges and VAT in LKR. You can inspect or correct every item on the next screen.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
