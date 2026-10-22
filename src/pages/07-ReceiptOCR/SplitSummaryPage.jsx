import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Receipt,
  Users,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  DollarSign,
  FileText,
  Calendar,
  Sparkles,
  Percent,
  Layers,
  Save,
  Check
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatLKR } from '../../utils/currency';

export default function SplitSummaryPage() {
  const navigate = useNavigate();
  const {
    activeGroup,
    calculatedSplit,
    correctedItems,
    addExpense
  } = useApp();

  const [payerId, setPayerId] = useState('usr_chinthani');
  const [expenseTitle, setExpenseTitle] = useState('Dinner at Ceylon Bites');
  const [expenseCategory, setExpenseCategory] = useState('Food & Dining');
  const [isSaving, setIsSaving] = useState(false);

  // Direct route safety check
  if (!correctedItems || correctedItems.length === 0) {
    return (
      <div className="max-w-md mx-auto text-center py-16 px-4 space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto">
          <Receipt className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-slate-900">No Calculation Available</h2>
        <p className="text-sm text-slate-500">
          Please upload and verify a receipt before viewing the final split summary.
        </p>
        <button
          type="button"
          onClick={() => navigate('/receipt/upload')}
          className="btn-primary !py-2.5 !px-5 text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
        >
          <span>Upload Receipt</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  const handleSaveExpense = () => {
    setIsSaving(true);
    setTimeout(() => {
      const payerMember = calculatedSplit?.memberTotals?.find(m => m.member.id === payerId)?.member || {
        name: 'Chinthani',
        id: 'usr_chinthani'
      };

      const newExpenseId = addExpense({
        title: expenseTitle,
        category: expenseCategory,
        amount: calculatedSplit?.grandTotal || 0,
        paidBy: payerMember.id,
        paidByName: payerMember.name,
        groupId: activeGroup?.id || 'weekend-in-ella',
        receiptNumber: 'INV-2026-9812',
        ocrVerified: true,
        breakdown: (calculatedSplit?.memberTotals || []).map(item => ({
          memberId: item.member.id,
          name: item.member.name,
          amount: item.total,
          items: item.items
        }))
      });

      setIsSaving(false);
      navigate(`/expenses/${newExpenseId}`);
    }, 600);
  };

  const grandTotal = calculatedSplit?.grandTotal || 0;
  const itemsSubtotal = calculatedSplit?.itemsSubtotal || 0;
  const taxAmount = calculatedSplit?.taxAmount || 0;
  const memberTotals = calculatedSplit?.memberTotals || [];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Top Header */}
      <div>
        <button
          type="button"
          onClick={() => navigate('/receipt/item-assignment')}
          className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-slate-800 mb-2 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 mr-1.5" /> Back to Item Assignment
        </button>
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
            Step 5 of 5 · Final Split
          </span>
          <span className="text-xs text-slate-500">Group: {activeGroup?.name || 'Weekend in Ella'}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
          Final Split Summary
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Review individual member portions and designate who paid before saving to the group ledger.
        </p>
      </div>

      {/* Main Breakdown Card */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        {/* Card Header */}
        <div className="p-5 sm:p-6 bg-slate-50/70 border-b border-slate-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                Verified OCR Receipt
              </span>
              <span className="text-xs text-slate-600">Ceylon Bites · Ella</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 mt-1">{expenseTitle}</h2>
          </div>
          <div className="text-right">
            <span className="text-xs font-semibold text-slate-600 block">Total Expense</span>
            <span className="text-2xl sm:text-3xl font-extrabold text-indigo-600 tracking-tight">
              {formatLKR(grandTotal)}
            </span>
          </div>
        </div>

        {/* Expense Metadata & Payer Selector */}
        <div className="p-5 sm:p-6 border-b border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
              Who paid this bill?
            </label>
            <div className="grid grid-cols-2 gap-2">
              {memberTotals.map(({ member }) => (
                <button
                  key={member.id}
                  type="button"
                  onClick={() => setPayerId(member.id)}
                  className={`p-2.5 rounded-xl border flex items-center gap-2 text-left transition-all cursor-pointer ${
                    payerId === member.id
                      ? 'border-indigo-600 bg-indigo-50/60 ring-2 ring-indigo-600/20'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  {member.avatar ? (
                    <img
                      src={member.avatar}
                      alt={member.name}
                      className="w-7 h-7 rounded-full object-cover ring-1 ring-slate-200"
                      onError={(e) => { e.target.style.display = 'none'; }}
                    />
                  ) : (
                    <span className="w-7 h-7 rounded-full bg-indigo-100 text-indigo-700 font-bold text-xs flex items-center justify-center">
                      {member.initial || member.name.charAt(0)}
                    </span>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-bold text-slate-900 truncate">{member.name}</div>
                    <div className="text-[11px] text-slate-600">
                      {payerId === member.id ? 'Payer' : 'Participant'}
                    </div>
                  </div>
                  {payerId === member.id && (
                    <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />
                  )}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
              Receipt Cost Breakdown
            </label>
            <div className="space-y-2 p-3 rounded-xl bg-slate-50 border border-slate-200/60 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Items Subtotal ({correctedItems.length} items)</span>
                <span className="font-semibold text-slate-800">
                  {formatLKR(itemsSubtotal)}
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Service Charge & VAT (split equally)</span>
                <span className="font-semibold text-slate-800">
                  {formatLKR(taxAmount)}
                </span>
              </div>
              <div className="pt-2 border-t border-slate-200 flex justify-between font-bold text-slate-900 text-sm">
                <span>Grand Total</span>
                <span className="text-indigo-600">
                  {formatLKR(grandTotal)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Member Share Cards */}
        <div className="p-5 sm:p-6 space-y-4">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-600">
            Individual Member Shares
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {memberTotals.map(({ member, itemShare, taxShare, total, items }) => {
              const isPayer = member.id === payerId;
              const netAmount = isPayer
                ? grandTotal - total
                : -total;

              return (
                <div
                  key={member.id}
                  className={`p-4 rounded-xl border transition-all ${
                    isPayer
                      ? 'border-indigo-200 bg-indigo-50/20 shadow-xs'
                      : 'border-slate-200 bg-white shadow-xs'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      {member.avatar ? (
                        <img
                          src={member.avatar}
                          alt={member.name}
                          className="w-10 h-10 rounded-full object-cover ring-2 ring-slate-100"
                          onError={(e) => { e.target.style.display = 'none'; }}
                        />
                      ) : (
                        <span className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-700 font-bold text-sm flex items-center justify-center">
                          {member.initial || member.name.charAt(0)}
                        </span>
                      )}
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-bold text-slate-900">{member.name}</h4>
                          {isPayer && (
                            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-600 text-white">
                              Paid Bill
                            </span>
                          )}
                        </div>
                        <span className="text-xs text-slate-600">
                          {items.length} item{items.length !== 1 ? 's' : ''} assigned
                        </span>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-base font-extrabold text-slate-900">
                        {formatLKR(total)}
                      </div>
                      <div
                        className={`text-[11px] font-bold ${
                          netAmount > 0
                            ? 'text-emerald-600'
                            : netAmount < 0
                            ? 'text-rose-600'
                            : 'text-slate-500'
                        }`}
                      >
                        {netAmount > 0
                          ? `Gets back +${formatLKR(netAmount)}`
                          : netAmount < 0
                          ? `Owes ${formatLKR(Math.abs(netAmount))}`
                          : 'Settled'}
                      </div>
                    </div>
                  </div>

                  {/* Share details */}
                  <div className="text-xs text-slate-600 bg-slate-50/80 p-2.5 rounded-lg border border-slate-100 space-y-1">
                    <div className="flex justify-between">
                      <span>Item Shares:</span>
                      <span className="font-semibold text-slate-700">
                        {formatLKR(itemShare)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Service Charge Share:</span>
                      <span className="font-semibold text-slate-700">
                        {formatLKR(taxShare)}
                      </span>
                    </div>
                    {items.length > 0 && (
                      <div className="pt-1.5 border-t border-slate-200/60 text-[11px] text-slate-600">
                        Items: {items.map(i => `${i.name} (${formatLKR(i.share)})`).join(', ')}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-200">
        <button
          type="button"
          onClick={() => navigate('/receipt/item-assignment')}
          className="w-full sm:w-auto px-5 py-3 rounded-xl border border-slate-300 text-slate-700 font-bold hover:bg-slate-50 transition-colors text-center cursor-pointer"
        >
          Back to Item Assignment
        </button>

        <button
          type="button"
          onClick={handleSaveExpense}
          disabled={isSaving}
          className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 text-center cursor-pointer"
        >
          {isSaving ? (
            <>
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
              <span>Saving to Ledger...</span>
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              <span>Save Expense</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
