import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Scan,
  Pencil,
  ChevronDown,
  Check,
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  Upload,
  Sparkles,
  ArrowRight,
  X
} from 'lucide-react';
import { addExpenseMockData } from '../../data/mockData';
import { useApp } from '../../context/AppContext';

export default function AddExpensePage() {
  const navigate = useNavigate();
  const { addExpense } = useApp();

  // Form Fields
  const [expenseName, setExpenseName] = useState(addExpenseMockData.expenseName);
  const [amount, setAmount] = useState('9000');
  const [currency] = useState(addExpenseMockData.currency);
  const [paidBy, setPaidBy] = useState('Chinthani · You');
  const [date, setDate] = useState('08 Oct 2026');
  const [category, setCategory] = useState('Food & drinks');
  const [notes, setNotes] = useState(addExpenseMockData.notes);

  // Split Method Tabs: Equal, Exact Amount, Percentage, Shares, Items
  const [splitMethod, setSplitMethod] = useState('Equal');
  const methods = ['Equal', 'Exact Amount', 'Percentage', 'Shares', 'Items'];

  // Validation Simulation State (demonstrating valid vs invalid feedback as shown in Figma)
  const [isSimulatedInvalid, setIsSimulatedInvalid] = useState(false);

  // Gallery Modal
  const [showGalleryModal, setShowGalleryModal] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSimulatedInvalid) return;

    const newExpId = addExpense({
      title: expenseName,
      amount: Number(amount) || 9000,
      paidByName: 'Chinthani',
      date: date,
      category: category,
      hasReceipt: false,
      notes: notes
    });

    navigate(`/expenses/${newExpId || 'exp_ceylon_bites'}`);
  };

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* 1. Page Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Add Expense
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Weekend in Ella · Add a shared expense
          </p>
        </div>

        <Link
          to="/receipt/upload"
          className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-xs font-bold transition-all shadow-2xs flex items-center gap-2 self-start sm:self-auto cursor-pointer"
        >
          <Scan className="w-4 h-4 text-slate-600" />
          <span>Scan Receipt</span>
        </Link>
      </div>

      {/* 2. Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-start">
        {/* LEFT COLUMN: Expense Details (~60%) */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-4 sm:p-5 md:p-6 space-y-3.5 sm:space-y-4"
        >
          <span className="text-sm sm:text-base font-bold text-slate-900 block">
            Expense details
          </span>

          {/* Expense Name (Focused active purple border) */}
          <div className="p-2.5 sm:p-3 rounded-xl border-2 border-[#4338CA] bg-white transition-all shadow-2xs">
            <label className="text-[10px] font-bold uppercase tracking-wider text-[#4338CA] block">
              Expense name
            </label>
            <div className="flex items-center justify-between mt-0.5">
              <input
                type="text"
                required
                value={expenseName}
                onChange={(e) => setExpenseName(e.target.value)}
                placeholder="e.g. Dinner at Ceylon Bites"
                className="w-full text-xs sm:text-sm font-semibold text-slate-900 bg-transparent focus:outline-none"
              />
              <Pencil className="w-3.5 h-3.5 text-slate-400 shrink-0 ml-2" />
            </div>
          </div>

          {/* Amount & Currency Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Amount */}
            <div className="p-2.5 sm:p-3 rounded-xl border border-slate-200 bg-white shadow-2xs">
              <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                Amount
              </label>
              <div className="flex items-center justify-between mt-0.5">
                <input
                  type="text"
                  required
                  value={`LKR ${Number(amount || 0).toLocaleString()}.00`}
                  onChange={(e) => {
                    const num = e.target.value.replace(/\D/g, '');
                    setAmount(num);
                  }}
                  className="w-full text-xs sm:text-sm font-bold text-slate-900 bg-transparent focus:outline-none"
                />
                <Pencil className="w-3.5 h-3.5 text-slate-400 shrink-0 ml-2" />
              </div>
            </div>

            {/* Currency */}
            <div className="p-2.5 sm:p-3 rounded-xl border border-slate-200 bg-white shadow-2xs relative">
              <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                Currency
              </label>
              <div className="flex items-center justify-between mt-0.5">
                <select
                  value={currency}
                  disabled
                  className="w-full text-xs sm:text-sm text-slate-800 bg-transparent focus:outline-none cursor-not-allowed appearance-none pr-6"
                >
                  <option value="LKR">LKR</option>
                </select>
                <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Paid by & Date Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Paid by */}
            <div className="p-2.5 sm:p-3 rounded-xl border border-slate-200 bg-white shadow-2xs relative">
              <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                Paid by
              </label>
              <div className="flex items-center justify-between mt-0.5">
                <select
                  value={paidBy}
                  onChange={(e) => setPaidBy(e.target.value)}
                  className="w-full text-xs sm:text-sm text-slate-800 bg-transparent focus:outline-none cursor-pointer appearance-none pr-6 font-medium"
                >
                  <option value="Chinthani · You">Chinthani · You</option>
                  <option value="Kayoothini">Kayoothini</option>
                  <option value="Ashan">Ashan</option>
                  <option value="Daham">Daham</option>
                </select>
                <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 pointer-events-none" />
              </div>
            </div>

            {/* Date */}
            <div className="p-2.5 sm:p-3 rounded-xl border border-slate-200 bg-white shadow-2xs relative">
              <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                Date
              </label>
              <div className="flex items-center justify-between mt-0.5">
                <select
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full text-xs sm:text-sm text-slate-800 bg-transparent focus:outline-none cursor-pointer appearance-none pr-6 font-medium"
                >
                  <option value="08 Oct 2026">08 Oct 2026</option>
                  <option value="07 Oct 2026">07 Oct 2026</option>
                  <option value="06 Oct 2026">06 Oct 2026</option>
                </select>
                <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Category */}
          <div className="p-2.5 sm:p-3 rounded-xl border border-slate-200 bg-white shadow-2xs relative">
            <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
              Category
            </label>
            <div className="flex items-center justify-between mt-0.5">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full text-xs sm:text-sm text-slate-800 bg-transparent focus:outline-none cursor-pointer appearance-none pr-6 font-medium"
              >
                <option value="Food & drinks">Food & drinks</option>
                <option value="Transportation">Transportation</option>
                <option value="Accommodation">Accommodation</option>
                <option value="Groceries">Groceries</option>
                <option value="Activities">Activities</option>
              </select>
              <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 pointer-events-none" />
            </div>
          </div>

          {/* Notes */}
          <div className="p-2.5 sm:p-3 rounded-xl border border-slate-200 bg-white transition-all shadow-2xs">
            <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
              Notes
            </label>
            <div className="flex items-center justify-between mt-0.5">
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add contextual details for members"
                className="w-full text-xs sm:text-sm text-slate-800 bg-transparent focus:outline-none"
              />
              <Pencil className="w-3.5 h-3.5 text-slate-400 shrink-0 ml-2" />
            </div>
          </div>

          {/* Split Method Tabs */}
          <div className="pt-1 space-y-1.5">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
              {methods.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setSplitMethod(m)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                    splitMethod === m
                      ? 'bg-[#EDE9FE] text-[#4338CA]'
                      : 'bg-white hover:bg-slate-50 text-slate-600 border border-slate-200/80'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>

            <p className="text-[11px] text-slate-400">
              Split method: {splitMethod} · 3 participants.{' '}
              <button
                type="button"
                onClick={() => setShowGalleryModal(true)}
                className="text-[#4338CA] font-semibold underline hover:text-[#3730A3]"
              >
                See the complete five-method state gallery
              </button>{' '}
              for editable allocations.
            </p>
          </div>

          {/* Participant Split Allocations (matching active method) */}
          <div className="space-y-2 pt-1">
            {splitMethod === 'Equal' &&
              addExpenseMockData.equalParticipants.map((p) => (
                <div
                  key={p.name}
                  className="p-2.5 sm:p-3 rounded-xl border border-slate-200/90 bg-white flex items-center justify-between shadow-2xs"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#EDE9FE] text-[#4338CA] font-bold text-xs flex items-center justify-center shrink-0">
                      {p.initial}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900">
                        {p.name}
                      </div>
                      <div className="text-[10px] text-slate-400">
                        {p.label}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-slate-900">
                    {p.amountFormatted}
                  </span>
                </div>
              ))}

            {splitMethod === 'Exact Amount' &&
              addExpenseMockData.exactParticipants.map((p) => (
                <div
                  key={p.name}
                  className="p-2.5 sm:p-3 rounded-xl border border-slate-200/90 bg-white flex items-center justify-between shadow-2xs"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#EDE9FE] text-[#4338CA] font-bold text-xs flex items-center justify-center shrink-0">
                      {p.initial}
                    </div>
                    <span className="text-xs font-bold text-slate-900">
                      {p.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-slate-900">
                      {p.amountFormatted}
                    </span>
                    <Pencil className="w-3.5 h-3.5 text-slate-400" />
                  </div>
                </div>
              ))}

            {splitMethod === 'Items' &&
              addExpenseMockData.itemsParticipants.map((p) => (
                <div
                  key={p.name}
                  className="p-2.5 sm:p-3 rounded-xl border border-slate-200/90 bg-white flex items-center justify-between shadow-2xs"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#EDE9FE] text-[#4338CA] font-bold text-xs flex items-center justify-center shrink-0">
                      {p.initial}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900">
                        {p.name}
                      </div>
                      <div className="text-[11px] text-slate-500 font-medium">
                        {p.itemSummary}
                      </div>
                    </div>
                  </div>
                  <Pencil className="w-3.5 h-3.5 text-slate-400" />
                </div>
              ))}

            {(splitMethod === 'Percentage' || splitMethod === 'Shares') &&
              addExpenseMockData.equalParticipants.map((p) => (
                <div
                  key={p.name}
                  className="p-2.5 sm:p-3 rounded-xl border border-slate-200/90 bg-white flex items-center justify-between shadow-2xs"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#EDE9FE] text-[#4338CA] font-bold text-xs flex items-center justify-center shrink-0">
                      {p.initial}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900">
                        {p.name}
                      </div>
                      <div className="text-[10px] text-slate-400">
                        {splitMethod === 'Percentage' ? '33.33%' : '1 share'}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-slate-900">
                    LKR 3,000.00
                  </span>
                </div>
              ))}
          </div>

          {/* Allocation Feedback Banner (Valid vs Invalid State from Figma) */}
          {!isSimulatedInvalid ? (
            /* VALID ALLOCATION STATE */
            <div className="p-3 sm:p-3.5 rounded-xl bg-[#E6F9F0] border border-[#A7F3D0] space-y-0.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#0A854C]">
                <CheckCircle2 className="w-4 h-4" />
                <span>✓ LKR 9,000.00 allocated</span>
              </div>
              <p className="text-[11px] text-[#0A854C] pl-5.5">
                Your split must equal LKR 9,000.00
              </p>
            </div>
          ) : (
            /* IMMEDIATE INVALID FEEDBACK STATE (from Figma Images 1, 2, 3) */
            <div className="space-y-2.5">
              <div className="p-3 rounded-xl border-2 border-[#DC2626] bg-white flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                    Allocated total
                  </span>
                  <div className="text-sm font-extrabold text-slate-900 mt-0.5">
                    LKR 8,500.00
                  </div>
                  <span className="text-[11px] font-semibold text-[#DC2626] block mt-0.5">
                    LKR 500.00 remains unassigned.
                  </span>
                </div>
                <AlertCircle className="w-4 h-4 text-[#DC2626] shrink-0" />
              </div>

              <div className="p-3 rounded-xl bg-[#FEE2E2] border border-[#FECACA] flex items-center gap-2 text-xs font-bold text-[#DC2626]">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>Your split must equal LKR 9,000.00</span>
              </div>
            </div>
          )}

          {/* Interactive Simulation Switch for Testing Feedback */}
          <div className="pt-1 flex items-center justify-between text-[11px] text-slate-400 border-t border-slate-100">
            <span>Figma validation state test:</span>
            <button
              type="button"
              onClick={() => setIsSimulatedInvalid(!isSimulatedInvalid)}
              className="text-[#4338CA] font-bold hover:underline"
            >
              Toggle {isSimulatedInvalid ? 'Valid State' : 'Invalid Feedback State'}
            </button>
          </div>

          {/* Form Action Buttons */}
          <div className="flex items-center gap-2.5 pt-1">
            <Link
              to="/groups"
              className="px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold transition-all shadow-2xs cursor-pointer"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={isSimulatedInvalid}
              className={`px-4.5 py-2 rounded-xl text-white text-xs font-bold shadow-xs transition-all cursor-pointer ${
                isSimulatedInvalid
                  ? 'bg-slate-300 text-slate-500 cursor-not-allowed shadow-none'
                  : 'bg-[#4338CA] hover:bg-[#3730A3] active:bg-[#2F278A]'
              }`}
            >
              Save Expense
            </button>
          </div>
        </form>

        {/* RIGHT COLUMN: Live Split Total & Attach Receipt (~40%) */}
        <div className="lg:col-span-5 space-y-4">
          {/* Card 1: Live split total */}
          <div className="bg-[#EDE9FE]/50 rounded-2xl border border-[#DDD6FE] p-4 sm:p-5 space-y-3">
            <div>
              <span className="text-xs font-bold text-slate-700 block">
                Live split total
              </span>
              <div className="text-2xl sm:text-3xl font-black text-slate-900 mt-0.5 tracking-tight">
                {addExpenseMockData.liveSplit.totalFormatted}
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                {addExpenseMockData.liveSplit.summarySub}
              </p>
            </div>

            <div className="space-y-2 pt-2 border-t border-indigo-100">
              {addExpenseMockData.liveSplit.shares.map((share) => (
                <div
                  key={share.label}
                  className="flex items-center justify-between text-xs font-bold"
                >
                  <span className="text-slate-700">{share.label}</span>
                  <span className="text-slate-900">{share.amountFormatted}</span>
                </div>
              ))}
            </div>

            <p className="text-[11px] text-slate-400 pt-0.5 leading-relaxed">
              {addExpenseMockData.liveSplit.footnote}
            </p>
          </div>

          {/* Card 2: Attach a receipt */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-4 sm:p-5 space-y-2.5">
            <span className="text-xs sm:text-sm font-bold text-slate-900 block">
              Attach a receipt
            </span>

            <Link
              to="/receipt/upload"
              className="w-full py-2.5 px-3.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-800 text-xs font-bold transition-all shadow-2xs flex items-center justify-center gap-2 cursor-pointer"
            >
              <Upload className="w-4 h-4 text-slate-600" />
              <span>Upload Receipt</span>
            </Link>

            <p className="text-[11px] text-slate-400 text-center">
              Optional · JPG, PNG, WEBP or PDF
            </p>
          </div>
        </div>
      </div>

      {/* Complete Five-Method State Gallery Modal (Figma Images 1, 2, 3) */}
      {showGalleryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 my-8 space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-xl font-black text-slate-900">
                  Five-Method State Gallery
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Reference allocation previews and immediate invalid feedback states
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowGalleryModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Gallery Tabs */}
            <div className="space-y-6">
              {/* Gallery Item 1: Equal split */}
              <div className="p-4 rounded-2xl border border-slate-200 space-y-3 bg-slate-50/50">
                <span className="text-xs font-bold text-slate-900 uppercase tracking-wider block">
                  1. Equal split
                </span>
                <div className="space-y-2">
                  {['Chinthani', 'Kayoothini', 'Ashan'].map((n) => (
                    <div
                      key={n}
                      className="p-3 rounded-xl border border-slate-200 bg-white flex items-center justify-between text-xs font-bold"
                    >
                      <span className="text-slate-700">{n}</span>
                      <div className="flex items-center gap-1.5 text-slate-900">
                        <span>LKR 3,000.00</span>
                        <Pencil className="w-3 h-3 text-slate-400" />
                      </div>
                    </div>
                  ))}
                  <div className="p-3 rounded-xl bg-[#E6F9F0] text-[#0A854C] text-xs font-bold flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>✓ Your split equals LKR 9,000.00</span>
                  </div>
                </div>
              </div>

              {/* Gallery Item 2: Items split */}
              <div className="p-4 rounded-2xl border border-slate-200 space-y-3 bg-slate-50/50">
                <span className="text-xs font-bold text-slate-900 uppercase tracking-wider block">
                  2. Items split
                </span>
                <div className="space-y-2">
                  {addExpenseMockData.itemsParticipants.map((p) => (
                    <div
                      key={p.name}
                      className="p-3 rounded-xl border border-slate-200 bg-white flex items-center justify-between text-xs font-bold"
                    >
                      <div>
                        <span className="text-slate-400 text-[10px] block">{p.name}</span>
                        <span className="text-slate-900">{p.itemSummary}</span>
                      </div>
                      <Pencil className="w-3 h-3 text-slate-400" />
                    </div>
                  ))}
                  <div className="p-3 rounded-xl bg-[#E6F9F0] text-[#0A854C] text-xs font-bold flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>✓ Your split equals LKR 9,000.00</span>
                  </div>
                </div>
              </div>

              {/* Gallery Item 3: Exact Amount split */}
              <div className="p-4 rounded-2xl border border-slate-200 space-y-3 bg-slate-50/50">
                <span className="text-xs font-bold text-slate-900 uppercase tracking-wider block">
                  3. Exact Amount split
                </span>
                <div className="space-y-2">
                  {addExpenseMockData.exactParticipants.map((p) => (
                    <div
                      key={p.name}
                      className="p-3 rounded-xl border border-slate-200 bg-white flex items-center justify-between text-xs font-bold"
                    >
                      <span className="text-slate-700">{p.name}</span>
                      <div className="flex items-center gap-1.5 text-slate-900">
                        <span>{p.amountFormatted}</span>
                        <Pencil className="w-3 h-3 text-slate-400" />
                      </div>
                    </div>
                  ))}
                  <div className="p-3 rounded-xl bg-[#E6F9F0] text-[#0A854C] text-xs font-bold flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>✓ Your split equals LKR 9,000.00</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setShowGalleryModal(false)}
                className="px-5 py-2.5 rounded-xl bg-[#4338CA] text-white text-xs font-bold shadow-xs"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
