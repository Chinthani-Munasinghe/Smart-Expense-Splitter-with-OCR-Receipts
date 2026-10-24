import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  Receipt,
  Clock,
  CheckCircle2,
  Info,
  ArrowLeft,
  X,
  FileText,
  AlertTriangle
} from 'lucide-react';
import { expenseDetailsMockData } from '../../data/mockData';

export default function ExpenseDetailsPage() {
  const { expenseId } = useParams();
  const navigate = useNavigate();

  const data = expenseDetailsMockData;
  const [showReceiptModal, setShowReceiptModal] = useState(false);
  const [showCalculationModal, setShowCalculationModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleDelete = () => {
    navigate('/dashboard');
  };

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* 1. Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight leading-tight">
            {data.title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            {data.subtitle}
          </p>
        </div>

        {/* Action Buttons: Edit and Delete */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <Link
            to="/expenses/add"
            className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-xs font-bold transition-all shadow-2xs cursor-pointer"
          >
            Edit
          </Link>
          <button
            type="button"
            onClick={() => setShowDeleteConfirm(true)}
            className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] active:bg-[#991B1B] text-white text-xs font-bold transition-all shadow-2xs cursor-pointer"
          >
            Delete
          </button>
        </div>
      </div>

      {/* 2. Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-start">
        {/* LEFT COLUMN: Record, Item Breakdown, Activity (~60%) */}
        <div className="lg:col-span-7 space-y-4">
          {/* Card 1: Expense record */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-4 sm:p-5 md:p-6 space-y-3.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700 block">
                Expense record
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FEF3C7] text-[#D97706] text-xs font-bold border border-[#FDE68A]">
                <Clock className="w-3 h-3 stroke-[2.2]" />
                <span>{data.status}</span>
              </span>
            </div>

            {/* Horizontal Layout for Desktop (Expense | Payer | Date | Amount), switches to 2-col/stack on mobile */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3 sm:p-3.5 rounded-xl bg-slate-50 border border-slate-100">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Expense
                </span>
                <div className="text-xs sm:text-sm font-bold text-slate-900 mt-0.5 truncate">
                  {data.title}
                </div>
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Payer
                </span>
                <div className="text-xs sm:text-sm font-bold text-slate-900 mt-0.5 truncate">
                  {data.payerText}
                </div>
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Date
                </span>
                <div className="text-xs sm:text-sm font-bold text-slate-900 mt-0.5">
                  08 Oct 2026
                </div>
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Amount
                </span>
                <div className="text-xs sm:text-sm font-extrabold text-[#4338CA] mt-0.5">
                  {data.totalAmountFormatted}
                </div>
              </div>
            </div>

            {/* Reviewed Receipt Green Alert Box */}
            <div className="p-3 sm:p-3.5 rounded-xl bg-[#E6F9F0] border border-[#A7F3D0] space-y-0.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#0A854C]">
                <CheckCircle2 className="w-4 h-4 stroke-[2.2]" />
                <span>Reviewed receipt</span>
              </div>
              <p className="text-xs text-[#0A854C] pl-5.5 leading-relaxed font-medium">
                {data.reviewedNote}
              </p>
            </div>

            {/* View Receipt Button */}
            <div>
              <button
                type="button"
                onClick={() => setShowReceiptModal(true)}
                className="px-3.5 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-800 text-xs font-bold transition-all shadow-2xs inline-flex items-center gap-2 cursor-pointer"
              >
                <Receipt className="w-4 h-4 text-slate-600" />
                <span>View Receipt</span>
              </button>
            </div>
          </div>

          {/* Card 2: Item breakdown */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-4 sm:p-5 space-y-3">
            <span className="text-xs sm:text-sm font-bold text-slate-900 block">
              Item breakdown
            </span>

            <div className="divide-y divide-slate-100">
              {data.items.map((item, idx) => (
                <div
                  key={idx}
                  className="py-2.5 sm:py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
                >
                  <div>
                    <div className="text-xs sm:text-sm font-bold text-slate-900">
                      {item.name}
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      {item.assignedTo}
                    </div>
                  </div>
                  <div className="text-xs sm:text-sm font-extrabold text-slate-900 whitespace-nowrap">
                    {item.amount}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Card 3: Activity */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-4 sm:p-5 space-y-2.5">
            <span className="text-xs sm:text-sm font-bold text-slate-900 block">
              Activity
            </span>

            <div className="space-y-2">
              {data.activity.map((act, idx) => (
                <div key={idx} className="flex items-center justify-between gap-3 text-xs">
                  <span className="font-bold text-slate-900">{act.title}</span>
                  <span className="text-slate-400 text-[11px] whitespace-nowrap">
                    {act.time}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Member shares, Settlement status, Receipt paper (~40%) */}
        <div className="lg:col-span-5 space-y-4">
          {/* Card 1: Member shares */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-4 sm:p-5 space-y-3">
            <span className="text-xs sm:text-sm font-bold text-slate-900 block">
              Member shares
            </span>

            <div className="space-y-3">
              {data.memberShares.map((m, idx) => (
                <div key={idx} className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#EDE9FE] text-[#4338CA] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      {m.initial}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900">
                        {m.title}
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5 leading-snug">
                        {m.breakdown}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-extrabold text-slate-900 whitespace-nowrap">
                    {m.totalFormatted}
                  </span>
                </div>
              ))}
            </div>

            <p className="text-[11px] text-slate-400 pt-0.5">
              Daham · Not participating · LKR 0.00
            </p>

            {/* Calculation details purple info box */}
            <div className="p-3 rounded-xl bg-[#EDE9FE]/70 border border-[#DDD6FE] flex items-start gap-2.5">
              <Info className="w-4 h-4 text-[#4338CA] shrink-0 mt-0.5" />
              <p className="text-xs text-slate-600 leading-relaxed">
                <strong className="text-[#4338CA]">Calculation details: </strong>
                {data.calculationDetails}
              </p>
            </div>

            {/* View Calculation Details button */}
            <div className="pt-0.5">
              <button
                type="button"
                onClick={() => setShowCalculationModal(true)}
                className="px-3.5 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-800 text-xs font-bold transition-all shadow-2xs cursor-pointer"
              >
                View Calculation Details
              </button>
            </div>
          </div>

          {/* Card 2: Settlement status */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs sm:text-sm font-bold text-slate-900 block">
                Settlement status
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FEF3C7] text-[#D97706] text-[11px] font-bold border border-[#FDE68A]">
                <Clock className="w-3 h-3 stroke-[2.2]" />
                <span>2 payments outstanding</span>
              </span>
            </div>

            <div className="space-y-2 pt-0.5">
              {data.settlements.map((s, idx) => (
                <div key={idx} className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-800">{s.title}</span>
                  <span className="text-slate-900">{s.amount}</span>
                </div>
              ))}
            </div>

            <p className="text-[11px] text-slate-400 pt-1.5 leading-relaxed border-t border-slate-100">
              This expense's obligations are separate from the group net balance and other settlement examples.
            </p>
          </div>

          {/* Card 3: Monospace Paper Receipt Box */}
          <div className="bg-[#FAF9F6] rounded-2xl border border-slate-200/90 shadow-2xs p-4 sm:p-5 font-mono text-xs space-y-2.5 select-none">
            <div className="text-center space-y-0.5">
              <h4 className="font-extrabold tracking-widest text-slate-900 text-sm">
                {data.receiptPaper.merchant}
              </h4>
              <p className="text-[10px] text-slate-500 uppercase tracking-wider">
                {data.receiptPaper.locationDate}
              </p>
            </div>

            <div className="border-t border-dashed border-slate-300 my-1.5"></div>

            <div className="space-y-1 text-slate-700 text-[11px]">
              {data.receiptPaper.lineItems.map((item, idx) => (
                <div key={idx} className="flex justify-between">
                  <span>{item.name}</span>
                  <span>{item.price}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-dashed border-slate-300 my-1.5"></div>

            <div className="space-y-1 text-slate-700 text-[11px]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{data.receiptPaper.subtotal}</span>
              </div>
              <div className="flex justify-between text-[#DC2626]">
                <span>Discount</span>
                <span>{data.receiptPaper.discount}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax</span>
                <span>{data.receiptPaper.tax}</span>
              </div>
              <div className="flex justify-between">
                <span>Tip</span>
                <span>{data.receiptPaper.tip}</span>
              </div>
            </div>

            <div className="border-t border-slate-300 pt-1.5 flex justify-between font-extrabold text-slate-900 text-xs">
              <span>TOTAL</span>
              <span>{data.receiptPaper.total}</span>
            </div>

            <div className="pt-1 text-center text-[10px] text-slate-400 uppercase tracking-wider">
              THANK YOU · PLEASE COME AGAIN
            </div>
          </div>
        </div>
      </div>

      {/* View Receipt Modal */}
      {showReceiptModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">Receipt Snapshot</h3>
              <button
                type="button"
                onClick={() => setShowReceiptModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-[#FAF9F6] p-4 rounded-xl border border-slate-200 font-mono text-xs space-y-2">
              <div className="text-center font-bold text-sm text-slate-900">CEYLON BITES RESTAURANT</div>
              <div className="text-center text-[10px] text-slate-500">ELLA UVA PROVINCE · 08 OCT 2026</div>
              <div className="border-t border-dashed border-slate-300 my-2"></div>
              {data.receiptPaper.lineItems.map((li, i) => (
                <div key={i} className="flex justify-between text-[11px] text-slate-700">
                  <span>{li.name}</span>
                  <span>{li.price}</span>
                </div>
              ))}
              <div className="border-t border-dashed border-slate-300 my-2"></div>
              <div className="flex justify-between font-bold text-slate-900 text-xs">
                <span>TOTAL PAID</span>
                <span>LKR 12,000.00</span>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setShowReceiptModal(false)}
                className="px-4 py-2 rounded-xl bg-[#4338CA] text-white text-xs font-bold shadow-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View Calculation Details Modal */}
      {showCalculationModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">Calculation Details</h3>
              <button
                type="button"
                onClick={() => setShowCalculationModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="text-xs text-slate-600 space-y-3 leading-relaxed">
              <p>
                <strong>Subtotal of consumed dishes:</strong> LKR 10,000.00
              </p>
              <p>
                <strong>Tax & Service Charge:</strong> LKR 1,000.00 distributed proportionally based on each person's consumed subtotal.
              </p>
              <p>
                <strong>Tip Allocation:</strong> LKR 1,000.00 split among participating diners.
              </p>
              <p className="p-3 rounded-xl bg-slate-50 border border-slate-200 font-medium text-slate-700">
                Member totals sum to exact LKR 12,000.00 with zero rounding error.
              </p>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setShowCalculationModal(false)}
                className="px-4 py-2 rounded-xl bg-[#4338CA] text-white text-xs font-bold shadow-xs"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center gap-3 text-[#DC2626]">
              <AlertTriangle className="w-6 h-6" />
              <h3 className="text-base font-bold text-slate-900">Delete Expense?</h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Are you sure you want to delete <strong>{data.title}</strong>? This will remove all associated member shares and outstanding payments.
            </p>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowDeleteConfirm(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDelete}
                className="px-4 py-2 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-bold shadow-xs"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
