import React, { useState, useEffect } from 'react';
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
  AlertCircle
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatLKR } from '../../utils/currency';

export default function ReceiptUploadPage() {
  const navigate = useNavigate();
  const { receiptFile, setReceiptFile } = useApp();

  const [selectedImage, setSelectedImage] = useState(receiptFile.previewUrl || null);
  const [fileName, setFileName] = useState(receiptFile.name || 'ceylon-bites-08oct.jpg');
  const [fileSize, setFileSize] = useState(receiptFile.size || '1.8 MB');
  const [isSample, setIsSample] = useState(receiptFile.isSample !== false);
  const [errorMessage, setErrorMessage] = useState('');

  // Clean up object URLs on unmount
  useEffect(() => {
    return () => {
      if (selectedImage && selectedImage.startsWith('blob:')) {
        URL.revokeObjectURL(selectedImage);
      }
    };
  }, [selectedImage]);

  const handleFileChange = (e) => {
    setErrorMessage('');
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      
      // Basic type validation
      const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'application/pdf'];
      if (!validTypes.includes(file.type) && !file.name.match(/\.(jpg|jpeg|png|webp|heic|pdf)$/i)) {
        setErrorMessage('Please upload a valid image file (JPG, PNG, WEBP, HEIC) or PDF receipt.');
        return;
      }

      if (file.size > 15 * 1024 * 1024) {
        setErrorMessage('File size exceeds 15 MB limit. Please select a smaller receipt image.');
        return;
      }

      // Revoke previous blob if any
      if (selectedImage && selectedImage.startsWith('blob:')) {
        URL.revokeObjectURL(selectedImage);
      }

      const preview = URL.createObjectURL(file);
      const formattedSize = `${(file.size / (1024 * 1024)).toFixed(1)} MB`;

      setSelectedImage(preview);
      setFileName(file.name);
      setFileSize(formattedSize);
      setIsSample(false);

      setReceiptFile({
        name: file.name,
        size: formattedSize,
        previewUrl: preview,
        isSample: false
      });
    }
  };

  const handleUseSample = () => {
    setErrorMessage('');
    if (selectedImage && selectedImage.startsWith('blob:')) {
      URL.revokeObjectURL(selectedImage);
    }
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

  const handleRemoveFile = () => {
    setErrorMessage('');
    if (selectedImage && selectedImage.startsWith('blob:')) {
      URL.revokeObjectURL(selectedImage);
    }
    handleUseSample();
  };

  const handleProcess = () => {
    navigate('/receipt/processing');
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      
      {/* Top Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Upload Receipt</h1>
        <p className="text-sm text-slate-500 mt-1">
          Smart OCR parses items, prices, and taxes directly from receipt photos
        </p>
      </div>

      {/* Step Indicator */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex items-center justify-between text-xs font-semibold text-slate-500">
        <span className="text-indigo-600 font-bold flex items-center gap-1.5">
          <span className="w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center text-[10px]">1</span>
          Upload
        </span>
        <span className="text-slate-300">→</span>
        <span className="flex items-center gap-1.5">
          <span className="w-5 h-5 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center text-[10px]">2</span>
          Scan & Review
        </span>
        <span className="text-slate-300">→</span>
        <span className="flex items-center gap-1.5">
          <span className="w-5 h-5 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center text-[10px]">3</span>
          Assign
        </span>
        <span className="text-slate-300">→</span>
        <span className="flex items-center gap-1.5">
          <span className="w-5 h-5 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center text-[10px]">4</span>
          Split
        </span>
      </div>

      {errorMessage && (
        <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 flex items-center gap-2.5 text-xs font-semibold">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Upload Zone Card */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-card space-y-6">
        
        <div>
          <span className="badge-pill badge-indigo text-[10px] mb-1.5 inline-flex items-center gap-1">
            <Camera className="w-3 h-3" /> OCR Scanner
          </span>
          <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">
            Select or Drop Receipt Photo
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Supports JPEG, PNG, WEBP, HEIC, and PDF. High-contrast images yield fastest OCR accuracy.
          </p>
        </div>

        {/* Interactive Drag & Drop Box */}
        <div className="relative border-2 border-dashed border-indigo-200 hover:border-indigo-400 bg-indigo-50/20 hover:bg-indigo-50/40 rounded-2xl p-8 text-center transition-all cursor-pointer group">
          <input
            type="file"
            accept="image/*,.pdf"
            onChange={handleFileChange}
            aria-label="Upload receipt image or PDF"
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          />
          
          <div className="flex flex-col items-center justify-center space-y-3">
            <div className="w-14 h-14 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center group-hover:scale-110 transition-transform shadow-xs">
              <UploadCloud className="w-7 h-7" />
            </div>
            <div>
              <span className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                Click to select photo or drag and drop here
              </span>
              <p className="text-xs text-slate-500 mt-1">
                JPG, PNG, WEBP up to 15MB
              </p>
            </div>
          </div>
        </div>

        {/* Preset Sample Notice */}
        <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs">
          <div className="flex items-center gap-2 text-slate-700">
            <Info className="w-4 h-4 text-indigo-600 shrink-0" />
            <span>Or test immediately with the Ceylon Bites Ella receipt:</span>
          </div>
          <button
            type="button"
            onClick={handleUseSample}
            className="font-bold text-indigo-600 hover:text-indigo-700 underline text-xs cursor-pointer"
          >
            Use Sample
          </button>
        </div>

        {/* File Preview & Metadata Card */}
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 text-indigo-600 flex items-center justify-center shadow-xs">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900 truncate max-w-xs">{fileName}</h4>
                <p className="text-[11px] text-slate-500 font-medium">
                  {fileSize} • {isSample ? 'Pre-loaded Sample' : 'Selected from Device'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {!isSample && (
                <button
                  type="button"
                  onClick={handleRemoveFile}
                  title="Remove custom image"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
              <span className="badge-pill badge-success text-[10px] inline-flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> Ready to Scan
              </span>
            </div>
          </div>

          {/* Visual Receipt Representation or Custom Image Preview */}
          {selectedImage ? (
            <div className="bg-white p-3 rounded-xl border border-slate-200 flex flex-col items-center">
              <img
                src={selectedImage}
                alt="Selected receipt preview"
                className="max-h-64 object-contain rounded-lg border border-slate-100"
              />
              <span className="text-[11px] text-slate-500 mt-2 font-medium">
                Photo ready for character recognition
              </span>
            </div>
          ) : (
            <div className="bg-white p-4 rounded-xl border border-slate-200 font-mono text-xs shadow-xs space-y-2">
              <div className="text-center font-bold text-slate-900 text-xs pb-1 border-b border-dashed border-slate-200">
                *** CEYLON BITES - ELLA RESTO ***
              </div>
              <div className="flex justify-between text-[11px] text-slate-600">
                <span>Passara Rd, Ella</span>
                <span>VAT-2026-904812</span>
              </div>
              <div className="flex justify-between text-[11px] text-slate-600">
                <span>Date: 18/10/2026 20:42</span>
                <span>Bill #4910</span>
              </div>
              <div className="py-1 border-y border-dashed border-slate-200 space-y-1 text-slate-700 text-[11px]">
                <div className="flex justify-between">
                  <span>1x Margherita Pizza</span>
                  <span>LKR 1,800.00</span>
                </div>
                <div className="flex justify-between">
                  <span>2x Ginger Beer</span>
                  <span>LKR 900.00</span>
                </div>
                <div className="flex justify-between">
                  <span>1x Pasta Carbonara</span>
                  <span>LKR 2,600.00</span>
                </div>
                <div className="flex justify-between">
                  <span>1x Grilled Chicken</span>
                  <span>LKR 3,250.00</span>
                </div>
              </div>
              <div className="flex justify-between font-bold text-slate-900 pt-1 text-xs">
                <span>Detected Bill Draft</span>
                <span className="text-indigo-600">LKR 10,500.00</span>
              </div>
            </div>
          )}
        </div>

        {/* Action CTAs */}
        <div className="pt-2 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate('/dashboard')}
            className="btn-secondary !py-3 !px-5 text-xs font-bold"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleProcess}
            className="btn-primary flex-1 !py-3 !px-6 text-sm font-bold flex items-center justify-center gap-2"
          >
            <span>Process Receipt with Smart OCR</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>

    </div>
  );
}
