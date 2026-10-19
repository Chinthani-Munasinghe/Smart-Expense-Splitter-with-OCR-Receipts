import React, { useState, useEffect } from 'react';
import {
  Camera,
  Scan,
  Check,
  Sparkles,
  RefreshCw,
  Users,
  CheckCircle2,
  AlertTriangle,
  Receipt,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

const RECEIPT_ITEMS = [
  { id: 1, name: 'Wood-fired Pizza Passara', price: 1800, defaultAssigned: ['C', 'K'] },
  { id: 2, name: 'Seafood Pasta Carbonara', price: 2600, defaultAssigned: ['A'] },
  { id: 3, name: 'Lion Beer & Ginger Beers (x3)', price: 1200, defaultAssigned: ['C', 'A'] },
  { id: 4, name: 'Pol Roti & Dhal Curry Combo', price: 1450, defaultAssigned: ['K', 'A'] },
];

const MEMBERS = [
  { code: 'C', name: 'Chinthani', color: 'bg-indigo-600 text-white' },
  { code: 'K', name: 'Kayoothini', color: 'bg-emerald-600 text-white' },
  { code: 'A', name: 'Ashan', color: 'bg-amber-600 text-white' },
];

export default function InteractiveOCRScanner() {
  const [isScanning, setIsScanning] = useState(false);
  const [scannedItems, setScannedItems] = useState(RECEIPT_ITEMS);
  const [assignedMap, setAssignedMap] = useState({
    1: ['C', 'K'],
    2: ['A'],
    3: ['C', 'A'],
    4: ['K', 'A']
  });
  const [includeServiceCharge, setIncludeServiceCharge] = useState(true);
  const [resolvedDiscrepancy, setResolvedDiscrepancy] = useState(true);

  // Trigger scan animation
  const handleTriggerScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
    }, 2400);
  };

  // Toggle member assignment for an item
  const toggleMemberAssignment = (itemId, memberCode) => {
    setAssignedMap((prev) => {
      const current = prev[itemId] || [];
      const updated = current.includes(memberCode)
        ? current.filter((c) => c !== memberCode)
        : [...current, memberCode];
      
      // Don't allow empty assignment; fallback to at least the clicked member
      return {
        ...prev,
        [itemId]: updated.length > 0 ? updated : [memberCode]
      };
    });
  };

  // Calculate live totals per member
  const subtotal = scannedItems.reduce((acc, item) => acc + item.price, 0);
  const serviceCharge = includeServiceCharge ? Math.round(subtotal * 0.1) : 0;
  const grandTotal = subtotal + serviceCharge;

  const memberShares = { C: 0, K: 0, A: 0 };
  scannedItems.forEach((item) => {
    const assigned = assignedMap[item.id] || ['C'];
    const perPerson = item.price / assigned.length;
    assigned.forEach((code) => {
      if (memberShares[code] !== undefined) {
        memberShares[code] += perPerson;
      }
    });
  });

  // Distribute service charge proportionally or equally
  if (includeServiceCharge) {
    const scShare = serviceCharge / 3;
    memberShares.C += scShare;
    memberShares.K += scShare;
    memberShares.A += scShare;
  }

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-7 shadow-xl space-y-5 max-w-lg mx-auto lg:mx-0 lg:ml-auto w-full relative overflow-hidden select-none">
      
      {/* Laser Scanning Line Animation when active */}
      {isScanning && (
        <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_15px_#10b981] z-30 animate-laser-scan pointer-events-none" />
      )}

      {/* Card Header with OCR Status */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-xs font-black text-slate-900 uppercase tracking-wider">
              Ceylon Bites · Passara Rd, Ella
            </span>
          </div>
          <span className="text-[10px] text-slate-400 font-medium">Receipt #LK-8941 · Table 04</span>
        </div>

        <button
          type="button"
          onClick={handleTriggerScan}
          disabled={isScanning}
          className="px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-100 text-indigo-700 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs"
        >
          <Scan className={`w-3.5 h-3.5 ${isScanning ? 'animate-spin' : ''}`} />
          <span>{isScanning ? 'Scanning...' : 'Test OCR Scan'}</span>
        </button>
      </div>

      {/* Interactive Line Items */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between text-[11px] font-bold text-slate-400 uppercase tracking-wider">
          <span>Detected Items (Tap avatars to assign)</span>
          <span>Price</span>
        </div>

        <div className="space-y-2">
          {scannedItems.map((item) => {
            const assigned = assignedMap[item.id] || [];
            return (
              <div
                key={item.id}
                className="p-2.5 rounded-xl bg-slate-50/80 border border-slate-100 hover:border-indigo-200 hover:bg-indigo-50/20 transition-all flex items-center justify-between gap-2"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span className="text-xs font-bold text-slate-800 truncate block">
                      {item.name}
                    </span>
                  </div>

                  {/* Interactive Avatar Assignment Chips */}
                  <div className="flex items-center gap-1 pl-5">
                    <span className="text-[9px] font-semibold text-slate-400 mr-1">Split:</span>
                    {MEMBERS.map((m) => {
                      const isSelected = assigned.includes(m.code);
                      return (
                        <button
                          key={m.code}
                          type="button"
                          onClick={() => toggleMemberAssignment(item.id, m.code)}
                          className={`w-5 h-5 rounded-full text-[9px] font-extrabold flex items-center justify-center transition-all cursor-pointer ${
                            isSelected
                              ? `${m.color} ring-2 ring-indigo-300 ring-offset-1 scale-105`
                              : 'bg-slate-200 text-slate-400 hover:bg-slate-300'
                          }`}
                          title={`Toggle ${m.name}`}
                        >
                          {m.code}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-xs font-black text-slate-900 block">
                    Rs. {item.price.toLocaleString()}
                  </span>
                  <span className="text-[10px] text-slate-400 font-semibold block">
                    Rs. {Math.round(item.price / assigned.length).toLocaleString()}/ea
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Service Charge & Totals */}
      <div className="pt-2 border-t border-slate-100 space-y-2">
        <div className="flex items-center justify-between text-xs text-slate-600">
          <label className="flex items-center gap-2 cursor-pointer font-medium">
            <input
              type="checkbox"
              checked={includeServiceCharge}
              onChange={(e) => setIncludeServiceCharge(e.target.checked)}
              className="rounded text-indigo-600 focus:ring-indigo-500"
            />
            <span>Include 10% Service Charge & VAT</span>
          </label>
          <span className="font-bold text-slate-800">Rs. {serviceCharge.toLocaleString()}</span>
        </div>

        <div className="flex items-center justify-between pt-1">
          <span className="text-xs font-black text-slate-900">Total Scanned Bill</span>
          <span className="text-base font-black text-indigo-700">Rs. {grandTotal.toLocaleString()}</span>
        </div>
      </div>

      {/* Dynamic Member Share Summary */}
      <div className="p-3 rounded-2xl bg-slate-900 text-white space-y-2 shadow-sm">
        <div className="flex items-center justify-between text-[11px] font-bold text-slate-400">
          <span>Live Itemized Split</span>
          <span className="text-emerald-400">100% Fair</span>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center text-xs">
          <div className="p-1.5 rounded-lg bg-slate-800/80">
            <span className="text-[10px] text-slate-400 block font-semibold">Chinthani</span>
            <span className="font-extrabold text-white block mt-0.5">
              Rs. {Math.round(memberShares.C).toLocaleString()}
            </span>
          </div>
          <div className="p-1.5 rounded-lg bg-slate-800/80">
            <span className="text-[10px] text-slate-400 block font-semibold">Kayoothini</span>
            <span className="font-extrabold text-white block mt-0.5">
              Rs. {Math.round(memberShares.K).toLocaleString()}
            </span>
          </div>
          <div className="p-1.5 rounded-lg bg-slate-800/80">
            <span className="text-[10px] text-slate-400 block font-semibold">Ashan</span>
            <span className="font-extrabold text-white block mt-0.5">
              Rs. {Math.round(memberShares.A).toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* Purple Discrepancy Note Box */}
      <div className="p-3 rounded-xl bg-indigo-50/80 border border-indigo-100 text-indigo-900 text-xs leading-relaxed flex items-start gap-2">
        <Sparkles className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
        <div>
          <strong>AI Discrepancy Filter:</strong> 1 duplicated discount detected and corrected automatically. Zero mathematical leakage.
        </div>
      </div>
    </div>
  );
}
